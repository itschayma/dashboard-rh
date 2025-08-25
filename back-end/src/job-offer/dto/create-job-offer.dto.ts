import { Type } from 'class-transformer';
import { IsDate, IsEmail, IsString, IsNumber } from 'class-validator';
import { Types } from 'mongoose';

export class CreateJobOfferDto {
  @IsString()
  readonly title: string;

  @IsString()
  readonly location: string;

  @IsString()
  readonly company: string;

  @IsNumber()
  readonly salary: number;

  @IsString()
  readonly description: string;

  @Type(() => Date)
  @IsDate()
  readonly createdAt: Date;

  @IsString()
  readonly createdBy: string;

  readonly userId: Types.ObjectId;
}

