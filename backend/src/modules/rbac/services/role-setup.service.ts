import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../common/database/prisma.service';
import {
  MEMBER_PERMISSIONS,
  OWNER_PERMISSIONS,
} from '../../../constants/permissions';
import { ROLE_NAMES } from '../../../constants/auth';

@Injectable()
export class RoleSetupService {
  constructor(private readonly prisma: PrismaService) {}

  async createDefaultRoles(organizationId: number, createdBy?: number) {
    const allPermissions = await this.prisma.permission.findMany();

    const permissionMap = new Map(allPermissions.map((p) => [p.key, p.id]));

    const ownerRole = await this.prisma.role.create({
      data: {
        organizationId,
        name: ROLE_NAMES.OWNER,
        isSystem: true,
        createdBy,
      },
    });

    const memberRole = await this.prisma.role.create({
      data: {
        organizationId,
        name: ROLE_NAMES.MEMBER,
        isSystem: true,
        createdBy,
      },
    });

    await this.assignPermissions(ownerRole.id, OWNER_PERMISSIONS, permissionMap);
    await this.assignPermissions(
      memberRole.id,
      MEMBER_PERMISSIONS,
      permissionMap,
    );

    return { ownerRole, memberRole };
  }

  private async assignPermissions(
    roleId: number,
    keys: string[],
    permissionMap: Map<string, number>,
  ) {
    const data = keys
      .filter((key) => permissionMap.has(key))
      .map((key) => ({
        roleId,
        permissionId: permissionMap.get(key)!,
      }));

    if (data.length > 0) {
      await this.prisma.rolePermission.createMany({ data });
    }
  }
}
