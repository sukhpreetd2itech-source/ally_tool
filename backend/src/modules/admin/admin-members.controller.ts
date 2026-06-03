import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Permissions } from '../../common/decorators/permissions.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { PERMISSION_KEYS } from '../../constants/permissions';
import type { JwtPayload } from '../auth/interfaces/jwt-payload.interface';
import { InviteMemberDto } from './dto/invite-member.dto';
import { UpdateMemberDto } from './dto/update-member.dto';
import { MembersService } from './members.service';

@ApiTags('admin / members')
@ApiBearerAuth()
@Controller('admin/members')
export class AdminMembersController {
  constructor(private readonly membersService: MembersService) {}

  @Get()
  @Permissions(PERMISSION_KEYS.USER_READ)
  @ApiOperation({ summary: 'List members in current organization' })
  list(@CurrentUser() user: JwtPayload) {
    return this.membersService.list(user);
  }

  @Post('invite')
  @Permissions(PERMISSION_KEYS.USER_INVITE)
  invite(@CurrentUser() user: JwtPayload, @Body() dto: InviteMemberDto) {
    return this.membersService.invite(user, dto);
  }

  @Patch(':memberId')
  @Permissions(PERMISSION_KEYS.USER_INVITE)
  updateRole(
    @CurrentUser() user: JwtPayload,
    @Param('memberId', ParseIntPipe) memberId: number,
    @Body() dto: UpdateMemberDto,
  ) {
    return this.membersService.updateRole(user, memberId, dto);
  }

  @Delete(':memberId')
  @Permissions(PERMISSION_KEYS.USER_REMOVE)
  remove(
    @CurrentUser() user: JwtPayload,
    @Param('memberId', ParseIntPipe) memberId: number,
  ) {
    return this.membersService.remove(user, memberId);
  }
}
