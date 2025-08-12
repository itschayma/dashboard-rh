import { Type } from 'class-transformer';
import { IsDate, isDate, IsEmail, IsString } from 'class-validator';
import { Types } from 'mongoose';

export class CreateJobOfferDto {
 @IsString()
  readonly title: string;

  @IsString()
  readonly description: string;
   @Type(() => Date)
  @IsDate()
  readonly createdAt: Date;
  
  @IsString()
  readonly createdBy : string
   userId:Types.ObjectId
}
