import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { AuditAction, UserStatus } from '@prisma/client';
import * as bcrypt from 'bcryptjs';
import { AuditRepository } from '../../common/repositories/audit.repository';
import { parseUserId } from '../../common/utils/id.util';
import { requireOrganizationId } from '../../common/utils/tenant.util';
import { JwtPayload } from '../auth/interfaces/jwt-payload.interface';
import { UsersRepository } from '../auth/repositories/users.repository';
import { OrganizationsRepository } from '../organizations/repositories/organizations.repository';
import { RolesRepository } from '../rbac/repositories/roles.repository';
import { InviteMemberDto } from './dto/invite-member.dto';
import { UpdateMemberDto } from './dto/update-member.dto';

@Injectable()
export class MembersService {
  constructor(
    private readonly organizationsRepository: OrganizationsRepository,
    private readonly usersRepository: UsersRepository,
    private readonly rolesRepository: RolesRepository,
    private readonly auditRepository: AuditRepository,
  ) {}

  async list(user: JwtPayload) {
    const organizationId = requireOrganizationId(user);
    const members =
      await this.organizationsRepository.findMembersByOrganization(
        organizationId,
      );
    return members.map((m) => ({
      id: m.id,
      userId: m.userId,
      email: m.user.email,
      status: m.user.status,
      roleId: m.roleId,
      roleName: m.role.name,
      joinedAt: m.createdAt,
    }));
  }

  async invite(user: JwtPayload, dto: InviteMemberDto) {
    const organizationId = requireOrganizationId(user);
    const role = await this.rolesRepository.findById(dto.roleId, organizationId);
    if (!role) {
      throw new NotFoundException('Role not found in this organization');
    }

    let targetUser = await this.usersRepository.findByEmail(
      dto.email.toLowerCase(),
    );

    if (!targetUser) {
      const tempPassword = await bcrypt.hash(
        `Temp-${Math.random().toString(36).slice(2)}!`,
        12,
      );
      targetUser = await this.usersRepository.create({
        email: dto.email.toLowerCase(),
        passwordHash: tempPassword,
        status: UserStatus.PENDING_VERIFICATION,
        createdBy: parseUserId(user.sub),
      });
    }

    const existing =
      await this.organizationsRepository.findMemberByUserAndOrg(
        targetUser.id,
        organizationId,
      );
    if (existing) {
      throw new ConflictException('User is already a member of this organization');
    }

    const member = await this.organizationsRepository.createMember({
      user: { connect: { id: targetUser.id } },
      organization: { connect: { id: organizationId } },
      role: { connect: { id: dto.roleId } },
      createdBy: parseUserId(user.sub),
    });

    await this.auditRepository.log({
      userId: parseUserId(user.sub),
      action: AuditAction.CREATE,
      entity: 'organization_member',
      entityId: member.id,
      newData: { email: targetUser.email, roleId: dto.roleId, organizationId },
    });

    return {
      id: member.id,
      userId: targetUser.id,
      email: targetUser.email,
      roleId: dto.roleId,
      roleName: role.name,
    };
  }

  async updateRole(
    user: JwtPayload,
    memberId: number,
    dto: UpdateMemberDto,
  ) {
    const organizationId = requireOrganizationId(user);
    const member = await this.organizationsRepository.findMemberById(
      memberId,
      organizationId,
    );
    if (!member) {
      throw new NotFoundException('Member not found');
    }

    if (member.userId === parseUserId(user.sub)) {
      throw new BadRequestException('Cannot change your own role');
    }

    const role = await this.rolesRepository.findById(dto.roleId, organizationId);
    if (!role) {
      throw new NotFoundException('Role not found');
    }

    const updated = await this.organizationsRepository.updateMember(memberId, {
      role: { connect: { id: dto.roleId } },
      updatedBy: parseUserId(user.sub),
    });

    return {
      id: updated.id,
      userId: member.userId,
      email: member.user.email,
      roleId: dto.roleId,
      roleName: role.name,
    };
  }

  async remove(user: JwtPayload, memberId: number) {
    const organizationId = requireOrganizationId(user);
    const member = await this.organizationsRepository.findMemberById(
      memberId,
      organizationId,
    );
    if (!member) {
      throw new NotFoundException('Member not found');
    }

    if (member.userId === parseUserId(user.sub)) {
      throw new BadRequestException('Cannot remove yourself from the organization');
    }

    await this.organizationsRepository.softDeleteMember(
      memberId,
      parseUserId(user.sub),
    );

    await this.auditRepository.log({
      userId: parseUserId(user.sub),
      action: AuditAction.DELETE,
      entity: 'organization_member',
      entityId: memberId,
    });

    return { message: 'Member removed' };
  }
}
