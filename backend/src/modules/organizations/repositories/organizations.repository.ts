import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../../common/database/prisma.service';
import { auditDeleteFields } from '../../../common/repositories/base.repository';

@Injectable()
export class OrganizationsRepository {
  constructor(private readonly prisma: PrismaService) {}

  create(data: Prisma.OrganizationCreateInput) {
    return this.prisma.organization.create({ data });
  }

  findById(id: number) {
    return this.prisma.organization.findFirst({
      where: { id, deletedAt: null },
    });
  }

  update(id: number, data: Prisma.OrganizationUpdateInput) {
    return this.prisma.organization.update({ where: { id }, data });
  }

  softDelete(id: number, deletedBy?: number) {
    return this.prisma.organization.update({
      where: { id },
      data: auditDeleteFields(deletedBy),
    });
  }

  findMembershipsForUser(userId: number) {
    return this.prisma.organizationMember.findMany({
      where: { userId, deletedAt: null },
      include: {
        organization: true,
        role: true,
      },
    });
  }

  findMembership(userId: number, organizationId: number) {
    return this.prisma.organizationMember.findFirst({
      where: { userId, organizationId, deletedAt: null },
      include: {
        organization: true,
        role: { include: { permissions: { include: { permission: true } } } },
      },
    });
  }

  findMembersByOrganization(organizationId: number) {
    return this.prisma.organizationMember.findMany({
      where: { organizationId, deletedAt: null },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            status: true,
            emailVerifiedAt: true,
            createdAt: true,
          },
        },
        role: true,
      },
      orderBy: { createdAt: 'asc' },
    });
  }

  findMemberById(memberId: number, organizationId: number) {
    return this.prisma.organizationMember.findFirst({
      where: { id: memberId, organizationId, deletedAt: null },
      include: { user: true, role: true },
    });
  }

  findMemberByUserAndOrg(userId: number, organizationId: number) {
    return this.prisma.organizationMember.findFirst({
      where: { userId, organizationId, deletedAt: null },
    });
  }

  createMember(data: Prisma.OrganizationMemberCreateInput) {
    return this.prisma.organizationMember.create({ data });
  }

  updateMember(id: number, data: Prisma.OrganizationMemberUpdateInput) {
    return this.prisma.organizationMember.update({ where: { id }, data });
  }

  softDeleteMember(id: number, deletedBy?: number) {
    return this.prisma.organizationMember.update({
      where: { id },
      data: auditDeleteFields(deletedBy),
    });
  }
}
