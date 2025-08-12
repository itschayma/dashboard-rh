import {
  Body,
  Controller,
  Post,
  Req,
  UnauthorizedException,
} from '@nestjs/common';
import { AuthService } from './auth--no-spec.service';
import { AuthDto } from './dto/auth.dto';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';
import { ForgotPasswordDto } from './forget.password.dto';
import { ApiBody } from '@nestjs/swagger';
import { ResetPasswordDto } from './reset.password.dto';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly jwtService: JwtService,
  ) {}

  @Post('signin')
  signin(@Body() data: AuthDto) {
    return this.authService.signIn(data);
  }

  @Post('logout')
  logout(@Req() req: Request) {
    const authHeader = req.headers['authorization'];
    if (!authHeader) throw new UnauthorizedException();

    const token = authHeader.replace('Bearer ', '');
    const decoded = this.jwtService.decode(token) as { sub?: string };
    if (!decoded?.sub) throw new UnauthorizedException();

    return this.authService.logout(decoded.sub);
  }

  @Post('refresh')
  refreshTokens(@Req() req: any) {
    // RefreshTokenGuard should set req.user
    const userId = req.user['sub'];
    const refreshToken = req.user['refreshToken'];
    return this.authService.refreshTokens(userId, refreshToken);
  }

  @Post('forget-password')
    @ApiBody({ type: ForgotPasswordDto })
  forgetPassword(@Body() data: { email: string }) {
    return this.authService.forgetPassword(data.email);
  }

@Post('reset-password')
@ApiBody({ type: ResetPasswordDto })
resetPassword(@Body() data: ResetPasswordDto) {
  return this.authService.resetPassword(data.token, data.newPassword);
}

}

