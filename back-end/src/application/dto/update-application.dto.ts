import { IsEnum, IsOptional } from 'class-validator';

export class UpdateApplicationDto {
  @IsOptional()
  @IsEnum(['pending', 'accepted', 'refused'])
  status?: 'pending' | 'accepted' | 'refused';

  @IsOptional()
  cv?: string;
}
