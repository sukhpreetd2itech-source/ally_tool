import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { AuditAction } from '@prisma/client';
import { AuditRepository } from '../../common/repositories/audit.repository';
import { parseUserId } from '../../common/utils/id.util';
import { requireOrganizationId } from '../../common/utils/tenant.util';
import { API_MESSAGES } from '../../constants/api-messages';
import { ROLE_NAMES } from '../../constants/auth';
import { JwtPayload } from '../auth/interfaces/jwt-payload.interface';
import { RolesRepository } from '../rbac/repositories/roles.repository';
import { CreateRoleDto } from './dto/create-role.dto';
import { SetRolePermissionsDto } from './dto/set-role-permissions.dto';
import { UpdateRoleDto } from './dto/update-role.dto';

@Injectable()
export class RolesService {
  constructor(
    private readonly rolesRepository: RolesRepository,
    private readonly auditRepository: AuditRepository,
  ) {}

  list(user: JwtPayload) {
    const organizationId = requireOrganizationId(user);
    return this.rolesRepository.findByOrganization(organizationId);
  }

  listPermissions() {
    return this.rolesRepository.listAllPermissions();
  }

  async getOne(user: JwtPayload, roleId: number) {
    const organizationId = requireOrganizationId(user);
    const role = await this.rolesRepository.findById(roleId, organizationId);
    if (!role) {
      throw new NotFoundException('Role not found');
    }
    return role;
  }

  async create(user: JwtPayload, dto: CreateRoleDto) {
    const organizationId = requireOrganizationId(user);
    const existing = await this.rolesRepository.findByName(
      organizationId,
      dto.name,
    );
    if (existing) {
      throw new ConflictException('Role name already exists in this organization');
    }

    const role = await this.rolesRepository.create({
      name: dto.name,
      isSystem: false,
      organization: { connect: { id: organizationId } },
      createdBy: parseUserId(user.sub),
    });

    if (dto.permissionIds?.length) {
      await this.rolesRepository.setPermissions(role.id, dto.permissionIds);
    }

    await this.auditRepository.log({
      userId: parseUserId(user.sub),
      action: AuditAction.CREATE,
      entity: 'role',
      entityId: role.id,
      newData: { name: role.name, organizationId },
    });

    return this.rolesRepository.findById(role.id, organizationId);
  }

  async update(user: JwtPayload, roleId: number, dto: UpdateRoleDto) {
    const organizationId = requireOrganizationId(user);
    const role = await this.rolesRepository.findById(roleId, organizationId);
    if (!role) {
      throw new NotFoundException('Role not found');
    }
    if (role.isSystem && dto.name && dto.name !== role.name) {
      throw new ForbiddenException('Cannot rename system roles');
    }

    if (dto.name && dto.name !== role.name) {
      const existing = await this.rolesRepository.findByName(
        organizationId,
        dto.name,
      );
      if (existing && existing.id !== roleId) {
        throw new ConflictException('Role name already exists');
      }
    }

    await this.rolesRepository.update(roleId, {
      name: dto.name,
      updatedBy: parseUserId(user.sub),
    });

    return this.rolesRepository.findById(roleId, organizationId);
  }

  async setPermissions(
    user: JwtPayload,
    roleId: number,
    dto: SetRolePermissionsDto,
  ) {
    const organizationId = requireOrganizationId(user);
    const role = await this.rolesRepository.findById(roleId, organizationId);
    if (!role) {
      throw new NotFoundException('Role not found');
    }
    if (role.isSystem && role.name === ROLE_NAMES.OWNER) {
      throw new ForbiddenException('Cannot modify Owner role permissions');
    }

    return this.rolesRepository.setPermissions(roleId, dto.permissionIds);
  }

  async remove(user: JwtPayload, roleId: number) {
    const organizationId = requireOrganizationId(user);
    const role = await this.rolesRepository.findById(roleId, organizationId);
    if (!role) {
      throw new NotFoundException('Role not found');
    }
    if (role.isSystem) {
      throw new ForbiddenException('Cannot delete system roles');
    }
    const roles = await this.rolesRepository.findByOrganization(organizationId);
    const target = roles.find((r) => r.id === roleId);
    if (target && target._count.members > 0) {
      throw new BadRequestException(
        'Role is assigned to members. Reassign them first.',
      );
    }

    await this.rolesRepository.softDelete(roleId, parseUserId(user.sub));
    return { message: 'Role deleted' };
  }
}
