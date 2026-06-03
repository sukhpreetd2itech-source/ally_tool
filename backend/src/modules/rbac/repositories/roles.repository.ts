import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../../common/database/prisma.service';
import { auditDeleteFields } from '../../../common/repositories/base.repository';

@Injectable()
export class RolesRepository {
  constructor(private readonly prisma: PrismaService) {}

  findByOrganization(organizationId: number) {
    return this.prisma.role.findMany({
      where: { organizationId, deletedAt: null },
      include: {
        permissions: { include: { permission: true } },
        _count: { select: { members: true } },
      },
      orderBy: { name: 'asc' },
    });
  }

  findById(id: number, organizationId: number) {
    return this.prisma.role.findFirst({
      where: { id, organizationId, deletedAt: null },
      include: {
        permissions: { include: { permission: true } },
      },
    });
  }

  findByName(organizationId: number, name: string) {
    return this.prisma.role.findFirst({
      where: { organizationId, name, deletedAt: null },
    });
  }

  create(data: Prisma.RoleCreateInput) {
    return this.prisma.role.create({ data });
  }

  update(id: number, data: Prisma.RoleUpdateInput) {
    return this.prisma.role.update({ where: { id }, data });
  }

  softDelete(id: number, deletedBy?: number) {
    return this.prisma.role.update({
      where: { id },
      data: auditDeleteFields(deletedBy),
    });
  }

  setPermissions(roleId: number, permissionIds: number[]) {
    return this.prisma.$transaction(async (tx) => {
      await tx.rolePermission.deleteMany({ where: { roleId } });
      if (permissionIds.length > 0) {
        await tx.rolePermission.createMany({
          data: permissionIds.map((permissionId) => ({
            roleId,
            permissionId,
          })),
        });
      }
      return tx.role.findUnique({
        where: { id: roleId },
        include: { permissions: { include: { permission: true } } },
      });
    });
  }

  listAllPermissions() {
    return this.prisma.permission.findMany({ orderBy: { key: 'asc' } });
  }
}
