import { IsEmail, IsOptional, IsString, IsBoolean, IsIn, IsArray } from 'class-validator';
import { Type } from 'class-transformer';
import { Types } from 'mongoose';

export class CreateUserDto {
  @IsEmail()
  email: string;

  @IsString()
  password: string;

  @IsOptional()
  @IsString()
  firstName?: string;

  @IsOptional()
  @IsString()
  lastName?: string;

  @IsString()
  @IsIn(['condidate', 'rh'], { message: 'Role must be either condidate or rh' })
  role: 'condidate' | 'rh';  

  @IsOptional()
  @IsBoolean()
  verify?: boolean;

  @IsOptional()
  @IsString()
  verificationCode?: string ;

  @IsOptional()
  @IsString()
  code?: string;

  @IsOptional()
  @IsArray()
  @Type(() => String)
  readonly jobOfferId?: Types.ObjectId[];

  @IsOptional()
  @IsString()
  refreshToken?: string | null;

  @IsOptional()
  @IsString()
  resetToken?: string | null;
}
