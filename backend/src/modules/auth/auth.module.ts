import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { AuditRepository } from '../../common/repositories/audit.repository';
import { MailService } from '../../common/services/mail.service';
import { OrganizationsRepository } from '../organizations/repositories/organizations.repository';
import { RbacModule } from '../rbac/rbac.module';
import { RoleSetupService } from '../rbac/services/role-setup.service';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { OtpRepository } from './repositories/otp.repository';
import { RefreshTokenRepository } from './repositories/refresh-token.repository';
import { UsersRepository } from './repositories/users.repository';
import { JwtStrategy } from './strategies/jwt.strategy';

@Module({
  imports: [
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: config.getOrThrow<string>('JWT_ACCESS_SECRET'),
        signOptions: {
          expiresIn: config.get('JWT_ACCESS_EXPIRY', '15m'),
        },
      }),
    }),
    RbacModule,
  ],
  controllers: [AuthController],
  providers: [
    AuthService,
    UsersRepository,
    OtpRepository,
    RefreshTokenRepository,
    OrganizationsRepository,
    RoleSetupService,
    AuditRepository,
    MailService,
    JwtStrategy,
  ],
  exports: [AuthService, JwtModule],
})
export class AuthModule {}
