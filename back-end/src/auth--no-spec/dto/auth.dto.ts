import { IsEmail, IsNotEmpty, IsString, IsIn } from 'class-validator';

export class AuthDto {
  @IsEmail()
  email: string;

  @IsNotEmpty()
  password: string;

  @IsNotEmpty()
  @IsString()
  @IsIn(['condidate', 'rh'])
  role: string;
}
