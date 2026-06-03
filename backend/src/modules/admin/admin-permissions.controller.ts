import { Controller, Get } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Permissions } from '../../common/decorators/permissions.decorator';
import { PERMISSION_KEYS } from '../../constants/permissions';
import { RolesService } from './roles.service';

@ApiTags('admin / permissions')
@ApiBearerAuth()
@Controller('admin/permissions')
export class AdminPermissionsController {
  constructor(private readonly rolesService: RolesService) {}

  @Get()
  @Permissions(PERMISSION_KEYS.ROLE_MANAGE)
  @ApiOperation({ summary: 'List permission catalog' })
  list() {
    return this.rolesService.listPermissions();
  }
}
