import { ApiProperty } from '@nestjs/swagger';
import { IsString, MinLength } from 'class-validator';

export class UpdateRoleDto {
  @ApiProperty({ example: 'Senior Editor' })
  @IsString()
  @MinLength(2)
  name: string;
}
