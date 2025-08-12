import { IsString, IsOptional, IsArray } from 'class-validator';
import { Type } from 'class-transformer';
import { Types } from 'mongoose';

export class CreateCondidateDto {
  @IsOptional()
  @IsString()
   cv?: string;

  @IsString()
  readonly role: string;

  @IsOptional()
  @IsArray()
  @Type(() => String) 
  readonly ApplicationId?: Types.ObjectId[];
}

