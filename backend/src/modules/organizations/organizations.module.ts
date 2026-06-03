import { Module } from '@nestjs/common';
import { AuditRepository } from '../../common/repositories/audit.repository';
import { RoleSetupService } from '../rbac/services/role-setup.service';
import { RbacModule } from '../rbac/rbac.module';
import { OrganizationsController } from './organizations.controller';
import { OrganizationsRepository } from './repositories/organizations.repository';
import { OrganizationsService } from './organizations.service';

@Module({
  imports: [RbacModule],
  controllers: [OrganizationsController],
  providers: [
    OrganizationsService,
    OrganizationsRepository,
    RoleSetupService,
    AuditRepository,
  ],
  exports: [OrganizationsRepository, OrganizationsService],
})
export class OrganizationsModule {}
