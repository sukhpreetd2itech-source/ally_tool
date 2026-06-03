import { Body, Controller, Get, Patch, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Permissions } from '../../common/decorators/permissions.decorator';
import { PERMISSION_KEYS } from '../../constants/permissions';
import type { JwtPayload } from '../auth/interfaces/jwt-payload.interface';
import { CreateOrganizationDto } from './dto/create-organization.dto';
import { UpdateOrganizationDto } from './dto/update-organization.dto';
import { OrganizationsService } from './organizations.service';

@ApiTags('organizations')
@ApiBearerAuth()
@Controller('organizations')
export class OrganizationsController {
  constructor(private readonly organizationsService: OrganizationsService) {}

  @Get()
  @ApiOperation({ summary: 'List organizations for current user (by user id)' })
  list(@CurrentUser() user: JwtPayload) {
    return this.organizationsService.listForUser(user.sub);
  }

  @Get('current')
  @Permissions(PERMISSION_KEYS.ORG_READ)
  @ApiOperation({ summary: 'Get current organization (by organization id)' })
  getCurrent(@CurrentUser() user: JwtPayload) {
    return this.organizationsService.getCurrent(user);
  }

  @Post()
  @Permissions(PERMISSION_KEYS.ORG_CREATE)
  @ApiOperation({ summary: 'Create a new organization' })
  create(
    @CurrentUser() user: JwtPayload,
    @Body() dto: CreateOrganizationDto,
  ) {
    return this.organizationsService.create(user, dto);
  }

  @Patch('current')
  @Permissions(PERMISSION_KEYS.ORG_UPDATE)
  @ApiOperation({ summary: 'Update current organization' })
  updateCurrent(
    @CurrentUser() user: JwtPayload,
    @Body() dto: UpdateOrganizationDto,
  ) {
    return this.organizationsService.updateCurrent(user, dto);
  }
}
