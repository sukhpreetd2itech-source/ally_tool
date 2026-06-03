import { Injectable } from '@nestjs/common';
import { OrganizationsRepository } from '../organizations/repositories/organizations.repository';

@Injectable()
export class RbacService {
  constructor(
    private readonly organizationsRepository: OrganizationsRepository,
  ) {}

  async loadPermissionsForMember(
    userId: number,
    organizationId: number,
  ): Promise<string[]> {
    const membership = await this.organizationsRepository.findMembership(
      userId,
      organizationId,
    );

    if (!membership?.role?.permissions) {
      return [];
    }

    return membership.role.permissions.map((rp) => rp.permission.key);
  }

  async getUserOrganizations(userId: number) {
    const memberships =
      await this.organizationsRepository.findMembershipsForUser(userId);

    return memberships.map((m) => ({
      id: m.organization.id,
      name: m.organization.name,
      roleId: m.roleId,
      roleName: m.role.name,
    }));
  }
}
