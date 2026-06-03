import {
  BadRequestException,
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { AuditAction, OtpPurpose, UserStatus } from '@prisma/client';
import * as bcrypt from 'bcryptjs';
import { Response } from 'express';
import { AuditRepository } from '../../common/repositories/audit.repository';
import { MailService } from '../../common/services/mail.service';
import {
  generateOtp,
  generateSecureToken,
  hashToken,
} from '../../common/utils/crypto.util';
import { parseUserId } from '../../common/utils/id.util';
import { API_MESSAGES } from '../../constants/api-messages';
import { AUTH_CONSTANTS } from '../../constants/auth';
import { RoleSetupService } from '../rbac/services/role-setup.service';
import { RbacService } from '../rbac/rbac.service';
import { OrganizationsRepository } from '../organizations/repositories/organizations.repository';
import { ForgotPasswordDto } from './dto/forgot-password.dto';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { ResendOtpDto } from './dto/resend-otp.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';
import { SwitchOrganizationDto } from './dto/switch-organization.dto';
import { VerifyOtpDto } from './dto/verify-otp.dto';
import { JwtPayload } from './interfaces/jwt-payload.interface';
import { OtpRepository } from './repositories/otp.repository';
import { RefreshTokenRepository } from './repositories/refresh-token.repository';
import { UsersRepository } from './repositories/users.repository';

@Injectable()
export class AuthService {
  private readonly otpExpiryMinutes: number;
  private readonly otpLength: number;

  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly otpRepository: OtpRepository,
    private readonly refreshTokenRepository: RefreshTokenRepository,
    private readonly organizationsRepository: OrganizationsRepository,
    private readonly rbacService: RbacService,
    private readonly roleSetupService: RoleSetupService,
    private readonly auditRepository: AuditRepository,
    private readonly mailService: MailService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {
    this.otpExpiryMinutes = parseInt(
      this.configService.get('OTP_EXPIRY_MINUTES', '10'),
      10,
    );
    this.otpLength = parseInt(this.configService.get('OTP_LENGTH', '6'), 10);
  }

  async register(dto: RegisterDto) {
    const existing = await this.usersRepository.findByEmail(dto.email);
    if (existing) {
      throw new ConflictException(API_MESSAGES.EMAIL_EXISTS);
    }

    const passwordHash = await bcrypt.hash(dto.password, 12);
    const user = await this.usersRepository.create({
      email: dto.email.toLowerCase(),
      passwordHash,
      status: UserStatus.PENDING_VERIFICATION,
    });

    const orgName = dto.name ? `${dto.name}'s Workspace` : 'My Workspace';

    const organization = await this.organizationsRepository.create({
      name: orgName,
      createdBy: user.id,
    });

    const { ownerRole } = await this.roleSetupService.createDefaultRoles(
      organization.id,
      user.id,
    );

    await this.organizationsRepository.createMember({
      user: { connect: { id: user.id } },
      organization: { connect: { id: organization.id } },
      role: { connect: { id: ownerRole.id } },
      createdBy: user.id,
    });

    await this.createAndSendOtp(user.id, user.email, OtpPurpose.EMAIL_VERIFY);

    await this.auditRepository.log({
      userId: user.id,
      action: AuditAction.CREATE,
      entity: 'user',
      entityId: user.id,
      newData: { email: user.email },
    });

    return {
      message: API_MESSAGES.REGISTER_SUCCESS,
      email: user.email,
    };
  }

  async login(dto: LoginDto, res: Response) {
    const user = await this.usersRepository.findByEmail(dto.email.toLowerCase());
    if (!user) {
      throw new UnauthorizedException(API_MESSAGES.INVALID_CREDENTIALS);
    }

    if (user.status === UserStatus.LOCKED) {
      throw new UnauthorizedException(API_MESSAGES.ACCOUNT_LOCKED);
    }

    const valid = await bcrypt.compare(dto.password, user.passwordHash);
    if (!valid) {
      throw new UnauthorizedException(API_MESSAGES.INVALID_CREDENTIALS);
    }

    if (!user.emailVerifiedAt) {
      throw new UnauthorizedException(API_MESSAGES.EMAIL_NOT_VERIFIED);
    }

    if (user.twoFactorEnabled) {
      await this.createAndSendOtp(user.id, user.email, OtpPurpose.TWO_FACTOR);
      return {
        requiresOtp: true,
        purpose: OtpPurpose.TWO_FACTOR,
        email: user.email,
      };
    }

    return this.completeLogin(user.id, user.email, res);
  }

  async verifyOtp(dto: VerifyOtpDto, res: Response) {
    const user = await this.usersRepository.findByEmail(dto.email.toLowerCase());
    if (!user) {
      throw new BadRequestException(API_MESSAGES.INVALID_OTP);
    }

    const codeHash = hashToken(dto.code);
    const otp = await this.otpRepository.findValid(
      user.id,
      dto.purpose,
      codeHash,
    );

    if (!otp) {
      throw new BadRequestException(API_MESSAGES.INVALID_OTP);
    }

    await this.otpRepository.consume(otp.id);

    if (dto.purpose === OtpPurpose.EMAIL_VERIFY) {
      await this.usersRepository.markEmailVerified(user.id);
      await this.auditRepository.log({
        userId: user.id,
        action: AuditAction.SECURITY,
        entity: 'user',
        entityId: user.id,
        newData: { emailVerified: true },
      });
      return this.completeLogin(user.id, user.email, res);
    }

    if (dto.purpose === OtpPurpose.TWO_FACTOR) {
      return this.completeLogin(user.id, user.email, res);
    }

    if (dto.purpose === OtpPurpose.PASSWORD_RESET) {
      return {
        message: API_MESSAGES.OTP_VERIFIED,
        canResetPassword: true,
        email: user.email,
      };
    }

    return { message: API_MESSAGES.OTP_VERIFIED };
  }

  async resendOtp(dto: ResendOtpDto) {
    const user = await this.usersRepository.findByEmail(dto.email.toLowerCase());
    if (!user) {
      return { message: API_MESSAGES.OTP_SENT };
    }

    await this.createAndSendOtp(user.id, user.email, dto.purpose);
    return { message: API_MESSAGES.OTP_SENT };
  }

  async forgotPassword(dto: ForgotPasswordDto) {
    const user = await this.usersRepository.findByEmail(dto.email.toLowerCase());
    if (user) {
      await this.createAndSendOtp(
        user.id,
        user.email,
        OtpPurpose.PASSWORD_RESET,
      );
    }
    return { message: API_MESSAGES.OTP_SENT };
  }

  async resetPassword(dto: ResetPasswordDto) {
    const user = await this.usersRepository.findByEmail(dto.email.toLowerCase());
    if (!user) {
      throw new BadRequestException(API_MESSAGES.INVALID_OTP);
    }

    const codeHash = hashToken(dto.code);
    const otp = await this.otpRepository.findValid(
      user.id,
      OtpPurpose.PASSWORD_RESET,
      codeHash,
    );

    if (!otp) {
      throw new BadRequestException(API_MESSAGES.INVALID_OTP);
    }

    await this.otpRepository.consume(otp.id);
    const passwordHash = await bcrypt.hash(dto.password, 12);
    await this.usersRepository.updatePassword(user.id, passwordHash);
    await this.refreshTokenRepository.revokeAllForUser(user.id);

    await this.auditRepository.log({
      userId: user.id,
      action: AuditAction.SECURITY,
      entity: 'user',
      entityId: user.id,
      newData: { passwordReset: true },
    });

    return { message: API_MESSAGES.PASSWORD_RESET_SUCCESS };
  }

  async refresh(refreshToken: string, res: Response) {
    const tokenHash = hashToken(refreshToken);
    const stored = await this.refreshTokenRepository.findValid(tokenHash);

    if (!stored || stored.user.deletedAt) {
      throw new UnauthorizedException(API_MESSAGES.INVALID_REFRESH_TOKEN);
    }

    await this.refreshTokenRepository.revoke(stored.id);

    const organizations = await this.rbacService.getUserOrganizations(
      stored.userId,
    );

    const defaultOrgId = organizations[0]?.id;
    const permissions = defaultOrgId
      ? await this.rbacService.loadPermissionsForMember(
          stored.userId,
          defaultOrgId,
        )
      : [];

    return this.issueTokens(
      stored.userId,
      stored.user.email,
      defaultOrgId,
      permissions,
      res,
    );
  }

  async logout(refreshToken: string | undefined, res: Response) {
    if (refreshToken) {
      const tokenHash = hashToken(refreshToken);
      const stored = await this.refreshTokenRepository.findValid(tokenHash);
      if (stored) {
        await this.refreshTokenRepository.revoke(stored.id);
      }
    }

    this.clearRefreshCookie(res);
    return { message: API_MESSAGES.LOGOUT_SUCCESS };
  }

  async switchOrganization(
    userSub: string,
    email: string,
    dto: SwitchOrganizationDto,
    res: Response,
  ) {
    const userId = parseUserId(userSub);
    const membership = await this.organizationsRepository.findMembership(
      userId,
      dto.organizationId,
    );

    if (!membership) {
      throw new UnauthorizedException(API_MESSAGES.NOT_A_MEMBER);
    }

    const permissions = await this.rbacService.loadPermissionsForMember(
      userId,
      dto.organizationId,
    );

    return this.issueTokens(
      userId,
      email,
      dto.organizationId,
      permissions,
      res,
    );
  }

  async getMe(user: JwtPayload) {
    const userId = parseUserId(user.sub);
    const dbUser = await this.usersRepository.findById(userId);
    if (!dbUser) {
      throw new UnauthorizedException(API_MESSAGES.USER_NOT_FOUND);
    }

    const organizations = await this.rbacService.getUserOrganizations(userId);
    const currentOrganization = user.currentOrganizationId
      ? organizations.find((o) => o.id === user.currentOrganizationId) ?? null
      : null;

    return {
      id: dbUser.id,
      email: dbUser.email,
      status: dbUser.status,
      twoFactorEnabled: dbUser.twoFactorEnabled,
      emailVerifiedAt: dbUser.emailVerifiedAt,
      currentOrganization,
      organizations,
      permissions: user.permissions,
    };
  }

  private async completeLogin(userId: number, email: string, res: Response) {
    const organizations = await this.rbacService.getUserOrganizations(userId);

    await this.auditRepository.log({
      userId,
      action: AuditAction.LOGIN,
      entity: 'user',
      entityId: userId,
    });

    if (organizations.length === 0) {
      return this.issueTokens(userId, email, undefined, [], res, {
        requiresOrganizationSelection: false,
      });
    }

    if (organizations.length === 1) {
      const orgId = organizations[0].id;
      const permissions = await this.rbacService.loadPermissionsForMember(
        userId,
        orgId,
      );
      return this.issueTokens(userId, email, orgId, permissions, res, {
        requiresOrganizationSelection: false,
        organizations,
      });
    }

    return this.issueTokens(userId, email, undefined, [], res, {
      requiresOrganizationSelection: true,
      organizations,
    });
  }

  private async issueTokens(
    userId: number,
    email: string,
    organizationId: number | undefined,
    permissions: string[],
    res: Response,
    extra: Record<string, unknown> = {},
  ) {
    const accessToken = this.jwtService.sign(
      {
        sub: String(userId),
        email,
        currentOrganizationId: organizationId,
        permissions,
      } satisfies JwtPayload,
      {
        secret: this.configService.getOrThrow('JWT_ACCESS_SECRET'),
        expiresIn: this.configService.get('JWT_ACCESS_EXPIRY', '15m'),
      },
    );

    const refreshToken = generateSecureToken();
    const refreshExpiry = this.configService.get('JWT_REFRESH_EXPIRY', '7d');
    const expiresAt = this.parseExpiry(refreshExpiry);

    await this.refreshTokenRepository.create(
      userId,
      hashToken(refreshToken),
      expiresAt,
    );

    this.setRefreshCookie(res, refreshToken);

    return {
      accessToken,
      message: API_MESSAGES.LOGIN_SUCCESS,
      currentOrganizationId: organizationId,
      permissions,
      ...extra,
    };
  }

  private async createAndSendOtp(
    userId: number,
    email: string,
    purpose: OtpPurpose,
  ) {
    await this.otpRepository.invalidateExisting(userId, purpose);
    const code = generateOtp(this.otpLength);
    const expiresAt = new Date();
    expiresAt.setMinutes(expiresAt.getMinutes() + this.otpExpiryMinutes);

    await this.otpRepository.create({
      userId,
      purpose,
      codeHash: hashToken(code),
      expiresAt,
    });

    await this.mailService.sendOtp(email, code, purpose);
  }

  private setRefreshCookie(res: Response, token: string) {
    const secure = this.configService.get('COOKIE_SECURE') === 'true';
    const sameSite = this.configService.get('COOKIE_SAME_SITE', 'lax') as
      | 'lax'
      | 'strict'
      | 'none';

    res.cookie(AUTH_CONSTANTS.REFRESH_COOKIE_NAME, token, {
      httpOnly: true,
      secure,
      sameSite,
      path: '/',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
  }

  private clearRefreshCookie(res: Response) {
    res.clearCookie(AUTH_CONSTANTS.REFRESH_COOKIE_NAME, {
      path: '/',
    });
  }

  private parseExpiry(expiry: string): Date {
    const match = expiry.match(/^(\d+)([dmh])$/);
    const date = new Date();
    if (!match) {
      date.setDate(date.getDate() + 7);
      return date;
    }
    const value = parseInt(match[1], 10);
    const unit = match[2];
    if (unit === 'd') date.setDate(date.getDate() + value);
    else if (unit === 'h') date.setHours(date.getHours() + value);
    else if (unit === 'm') date.setMinutes(date.getMinutes() + value);
    return date;
  }
}
