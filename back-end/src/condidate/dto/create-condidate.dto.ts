import { IsString, IsOptional, IsArray, IsNumber, IsMongoId } from 'class-validator';
import { Type } from 'class-transformer';
import { Types } from 'mongoose';

export class CreateCondidateDto {
  @IsString()
  firstName: string;

    @IsString()
 lastName: string;
  @IsNumber()
  phone: string;

  @IsOptional()
  @IsString()
  cv?: string;

  @IsString()
  readonly role: string;

  @IsOptional()
  @IsArray()
  @IsMongoId({ each: true }) 
  readonly applicationId?: Types.ObjectId[];
}

