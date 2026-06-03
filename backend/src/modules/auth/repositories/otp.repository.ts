import { Injectable } from '@nestjs/common';
import { OtpPurpose } from '@prisma/client';
import { PrismaService } from '../../../common/database/prisma.service';

@Injectable()
export class OtpRepository {
  constructor(private readonly prisma: PrismaService) {}

  async invalidateExisting(userId: number, purpose: OtpPurpose) {
    await this.prisma.otpCode.updateMany({
      where: { userId, purpose, consumedAt: null },
      data: { consumedAt: new Date() },
    });
  }

  create(params: {
    userId: number;
    purpose: OtpPurpose;
    codeHash: string;
    expiresAt: Date;
  }) {
    return this.prisma.otpCode.create({ data: params });
  }

  findValid(userId: number, purpose: OtpPurpose, codeHash: string) {
    return this.prisma.otpCode.findFirst({
      where: {
        userId,
        purpose,
        codeHash,
        consumedAt: null,
        expiresAt: { gt: new Date() },
      },
    });
  }

  consume(id: number) {
    return this.prisma.otpCode.update({
      where: { id },
      data: { consumedAt: new Date() },
    });
  }
}
