import { Module } from '@nestjs/common';
import { OrganizationsRepository } from '../organizations/repositories/organizations.repository';
import { RbacService } from './rbac.service';

@Module({
  providers: [RbacService, OrganizationsRepository],
  exports: [RbacService, OrganizationsRepository],
})
export class RbacModule {}
