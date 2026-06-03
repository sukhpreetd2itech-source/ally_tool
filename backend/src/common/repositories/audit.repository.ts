import { Injectable } from '@nestjs/common';
import { AuditAction, Prisma } from '@prisma/client';
import { PrismaService } from '../database/prisma.service';

@Injectable()
export class AuditRepository {
  constructor(private readonly prisma: PrismaService) {}

  async log(params: {
    userId?: number;
    action: AuditAction;
    entity: string;
    entityId?: string | number;
    oldData?: Prisma.InputJsonValue;
    newData?: Prisma.InputJsonValue;
  }) {
    return this.prisma.auditLog.create({
      data: {
        userId: params.userId,
        action: params.action,
        entity: params.entity,
        entityId:
          params.entityId != null ? String(params.entityId) : undefined,
        oldData: params.oldData,
        newData: params.newData,
      },
    });
  }
}
