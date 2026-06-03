import { ApiProperty } from '@nestjs/swagger';
import { IsString, MinLength } from 'class-validator';

export class UpdateOrganizationDto {
  @ApiProperty({ example: 'Acme Corp Updated' })
  @IsString()
  @MinLength(2)
  name: string;
}
