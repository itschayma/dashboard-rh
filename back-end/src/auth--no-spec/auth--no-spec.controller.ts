import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import { AuthService } from './auth--no-spec.service';
import { SignupDto } from './dto/signUp.dto';
import { AuthDto } from './dto/auth.dto';
import { Request } from 'express';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}


  @Post('send-code')
  async sendCode(@Body('email') email: string) {
    return this.authService.sendVerificationCode(email);
  }

  @Post('register')
  async register(@Body() data: SignupDto & { email: string; code: string }) {
    return this.authService.registerWithCode(data);
  }

  @Post('login')
  async login(@Body() data: AuthDto) {
     console.log("Login request body:", data);
    return this.authService.signIn(data);
  }


  @Post('refresh')
  async refresh(@Body() body: { userId: string; refreshToken: string }) {
    const { userId, refreshToken } = body;
    return this.authService.refreshTokens(userId, refreshToken);
  }

  @Post('forgot-password')
  async forgotPassword(@Body('email') email: string) {
    return this.authService.forgetPassword(email);
  }

  @Post('reset-password')
  async resetPassword(
    @Body('token') token: string,
    @Body('newPassword') newPassword: string,
  ) {
    return this.authService.resetPassword(token, newPassword);
  }

  @Post('logout')
  async logout(@Body('userId') userId: string) {
    return this.authService.logout(userId);
  }
}


