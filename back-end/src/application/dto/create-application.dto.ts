import { IsDate } from 'class-validator';
import { Type } from 'class-transformer';
import { Types } from 'mongoose';

export class CreateApplicationDto {
  @Type(() => Date) 
  @IsDate()         
  readonly appliedAt: Date;
  condidateId:Types.ObjectId
}
