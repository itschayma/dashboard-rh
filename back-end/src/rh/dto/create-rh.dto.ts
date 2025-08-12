
import { Prop } from '@nestjs/mongoose';
import { IsEmail, isNotEmpty, isString, IsString } from 'class-validator';

export class CreateRhDto {
  @IsEmail()
  readonly email: string;

  @IsString()
  readonly password: string;
  
  @IsString()
  readonly role: string;
  @Prop()
  code : string
}
