import { IsEmail, IsString, MinLength, IsIn } from 'class-validator';

export class SignupDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(6)
  password: string;

  @IsIn(['condidate', 'rh'])
  role: 'condidate' | 'rh' ;

  @IsString()
  firstName: string;

  @IsString()
  lastName: string;
}

