import { IsDate, IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { Type } from 'class-transformer';
import { Types } from 'mongoose';

export class CreateApplicationDto {
  @Type(() => Date)
  @IsDate()
  readonly appliedAt: Date;

  @IsNotEmpty()
  readonly condidateId: Types.ObjectId;
  @IsNotEmpty()
  readonly jobOfferId: Types.ObjectId;

  @IsOptional()
  @IsEnum(['pending', 'accepted', 'refused'])
  status?: 'pending' | 'accepted' | 'refused';
    @IsOptional()
  @IsString()
  email?: string; 

  @IsOptional()
  @IsString()
  phone?: string; 

  @IsOptional()
  cv?: string;
}
