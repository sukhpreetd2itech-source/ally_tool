import { Module } from '@nestjs/common';
import { UsersRepository } from '../auth/repositories/users.repository';
import { OrganizationsRepository } from '../organizations/repositories/organizations.repository';
import { OrganizationsService } from '../organizations/organizations.service';
import { RoleSetupService } from '../rbac/services/role-setup.service';
import { RbacService } from '../rbac/rbac.service';
import { RolesRepository } from '../rbac/repositories/roles.repository';
import { AuditRepository } from '../../common/repositories/audit.repository';
import { AdminMembersController } from './admin-members.controller';
import { AdminPermissionsController } from './admin-permissions.controller';
import { AdminRolesController } from './admin-roles.controller';
import { MembersService } from './members.service';
import { RolesService } from './roles.service';

@Module({
  controllers: [
    AdminRolesController,
    AdminMembersController,
    AdminPermissionsController,
  ],
  providers: [
    RolesService,
    MembersService,
    RolesRepository,
    OrganizationsRepository,
    OrganizationsService,
    UsersRepository,
    RoleSetupService,
    RbacService,
    AuditRepository,
  ],
})
export class AdminModule {}
