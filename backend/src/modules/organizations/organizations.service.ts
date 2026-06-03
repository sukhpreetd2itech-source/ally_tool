import { Injectable, NotFoundException } from '@nestjs/common';
import { AuditAction } from '@prisma/client';
import { AuditRepository } from '../../common/repositories/audit.repository';
import { parseUserId } from '../../common/utils/id.util';
import { requireOrganizationId } from '../../common/utils/tenant.util';
import { API_MESSAGES } from '../../constants/api-messages';
import { JwtPayload } from '../auth/interfaces/jwt-payload.interface';
import { RoleSetupService } from '../rbac/services/role-setup.service';
import { RbacService } from '../rbac/rbac.service';
import { CreateOrganizationDto } from './dto/create-organization.dto';
import { UpdateOrganizationDto } from './dto/update-organization.dto';
import { OrganizationsRepository } from './repositories/organizations.repository';

@Injectable()
export class OrganizationsService {
  constructor(
    private readonly organizationsRepository: OrganizationsRepository,
    private readonly roleSetupService: RoleSetupService,
    private readonly rbacService: RbacService,
    private readonly auditRepository: AuditRepository,
  ) {}

  listForUser(userSub: string) {
    return this.rbacService.getUserOrganizations(parseUserId(userSub));
  }

  async getCurrent(user: JwtPayload) {
    const organizationId = requireOrganizationId(user);
    const org = await this.organizationsRepository.findById(organizationId);
    if (!org) {
      throw new NotFoundException(API_MESSAGES.ORG_NOT_FOUND);
    }
    const membership = await this.organizationsRepository.findMembership(
      parseUserId(user.sub),
      organizationId,
    );
    return {
      ...org,
      roleId: membership?.roleId,
      roleName: membership?.role.name,
      permissions: user.permissions,
    };
  }

  async create(user: JwtPayload, dto: CreateOrganizationDto) {
    const organization = await this.organizationsRepository.create({
      name: dto.name,
      createdBy: parseUserId(user.sub),
    });

    const userId = parseUserId(user.sub);
    const { ownerRole } = await this.roleSetupService.createDefaultRoles(
      organization.id,
      userId,
    );

    await this.organizationsRepository.createMember({
      user: { connect: { id: userId } },
      organization: { connect: { id: organization.id } },
      role: { connect: { id: ownerRole.id } },
      createdBy: userId,
    });

    await this.auditRepository.log({
      userId,
      action: AuditAction.CREATE,
      entity: 'organization',
      entityId: organization.id,
      newData: { name: organization.name },
    });

    return organization;
  }

  async updateCurrent(user: JwtPayload, dto: UpdateOrganizationDto) {
    const organizationId = requireOrganizationId(user);
    const org = await this.organizationsRepository.findById(organizationId);
    if (!org) {
      throw new NotFoundException(API_MESSAGES.ORG_NOT_FOUND);
    }

    const updated = await this.organizationsRepository.update(organizationId, {
      name: dto.name,
      updatedBy: parseUserId(user.sub),
    });

    await this.auditRepository.log({
      userId: parseUserId(user.sub),
      action: AuditAction.UPDATE,
      entity: 'organization',
      entityId: organizationId,
      oldData: { name: org.name },
      newData: { name: updated.name },
    });

    return updated;
  }
}
