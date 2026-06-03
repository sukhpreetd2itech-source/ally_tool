import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Put,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Permissions } from '../../common/decorators/permissions.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { PERMISSION_KEYS } from '../../constants/permissions';
import type { JwtPayload } from '../auth/interfaces/jwt-payload.interface';
import { CreateRoleDto } from './dto/create-role.dto';
import { SetRolePermissionsDto } from './dto/set-role-permissions.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { RolesService } from './roles.service';

@ApiTags('admin / roles')
@ApiBearerAuth()
@Controller('admin/roles')
export class AdminRolesController {
  constructor(private readonly rolesService: RolesService) {}

  @Get()
  @Permissions(PERMISSION_KEYS.ROLE_MANAGE)
  @ApiOperation({ summary: 'List roles in current organization' })
  list(@CurrentUser() user: JwtPayload) {
    return this.rolesService.list(user);
  }

  @Get(':roleId')
  @Permissions(PERMISSION_KEYS.ROLE_MANAGE)
  getOne(
    @CurrentUser() user: JwtPayload,
    @Param('roleId', ParseIntPipe) roleId: number,
  ) {
    return this.rolesService.getOne(user, roleId);
  }

  @Post()
  @Permissions(PERMISSION_KEYS.ROLE_MANAGE)
  create(@CurrentUser() user: JwtPayload, @Body() dto: CreateRoleDto) {
    return this.rolesService.create(user, dto);
  }

  @Patch(':roleId')
  @Permissions(PERMISSION_KEYS.ROLE_MANAGE)
  update(
    @CurrentUser() user: JwtPayload,
    @Param('roleId', ParseIntPipe) roleId: number,
    @Body() dto: UpdateRoleDto,
  ) {
    return this.rolesService.update(user, roleId, dto);
  }

  @Put(':roleId/permissions')
  @Permissions(PERMISSION_KEYS.ROLE_MANAGE)
  setPermissions(
    @CurrentUser() user: JwtPayload,
    @Param('roleId', ParseIntPipe) roleId: number,
    @Body() dto: SetRolePermissionsDto,
  ) {
    return this.rolesService.setPermissions(user, roleId, dto);
  }

  @Delete(':roleId')
  @Permissions(PERMISSION_KEYS.ROLE_MANAGE)
  remove(
    @CurrentUser() user: JwtPayload,
    @Param('roleId', ParseIntPipe) roleId: number,
  ) {
    return this.rolesService.remove(user, roleId);
  }
}
