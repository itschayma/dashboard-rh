import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as argon2 from 'argon2';
import { MailerService } from '@nestjs-modules/mailer';
import { UserService } from '../user/user.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UserService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly mailerService: MailerService,
  ) {}

async signIn(data: { email: string; password: string }) {
  const user = await this.usersService.findByUserEmail(data.email);
  if (!user) throw new BadRequestException('User does not exist');
  console.log('Stored password hash:', user.password);

  const passwordMatches = await argon2.verify(user.password, data.password);
  if (!passwordMatches) throw new BadRequestException('Password is incorrect');

  const tokens = await this.getTokens(user._id.toString(), user.email);
  await this.updateRefreshToken(user._id.toString(), tokens.refreshToken);

  return { tokens, user };
}

  async logout(userId: string) {
    return this.usersService.update(userId, { refreshToken: null });
  }

  private hashData(data: string) {
    return argon2.hash(data);
  }

  async updateRefreshToken(userId: string, refreshToken: string) {
    const hashedRefreshToken = await this.hashData(refreshToken);
    await this.usersService.update(userId, {
      refreshToken: hashedRefreshToken,
    });
  }

  async getTokens(userId: string, username: string) {
    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync(
        { sub: userId, username },
        {
          secret: this.configService.get<string>('JWT_ACCESS_SECRET'),
          expiresIn: '15m',
        },
      ),
      this.jwtService.signAsync(
        { sub: userId, username },
        {
          secret: this.configService.get<string>('JWT_REFRESH_SECRET'),
          expiresIn: '7d',
        },
      ),
    ]);
    return { accessToken, refreshToken };
  }

  async refreshTokens(userId: string, refreshToken: string) {
    const user = await this.usersService.findOne(userId);
    if (!user || !user.refreshToken)
      throw new ForbiddenException('Access Denied');

    const refreshTokenMatches = await argon2.verify(
      user.refreshToken,
      refreshToken,
    );
    if (!refreshTokenMatches) throw new ForbiddenException('Access Denied');

    const tokens = await this.getTokens(user._id.toString(), user.email);
    await this.updateRefreshToken(user._id.toString(), tokens.refreshToken);

    return tokens;
  }

  async forgetPassword(email: string) {
    const user = await this.usersService.findByUserEmail(email);
    if (!user) throw new NotFoundException('User not found');

    const token = await this.jwtService.sign(
      { id: user._id },
      {
        secret: this.configService.get<string>('JWT_ACCESS_SECRET'),
        expiresIn: '5m',
      },
    );
await this.usersService.update(user._id, { resetToken: token });



    const mailOptions = {
      to: user.email,
      subject: 'Password Reset',
      template: './forgot-password', // path to template if used
      context: { token },
      html: `<h1>Update your password</h1><a href="http://localhost:3000/reset/${token}">Click here</a>`,
    };

    await this.mailerService.sendMail(mailOptions);

    return {
      success: true,
      message: 'You can change your password',
      data: user,
    };
  }

  async resetPassword(token: string, newPassword: string) {
    try {
      const decoded = await this.jwtService.verify(token, {
        secret: this.configService.get<string>('JWT_ACCESS_SECRET'),
      }) as { id: string };

      const user = await this.usersService.findOne(decoded.id);
      if (!user) throw new NotFoundException('User not found');

      const hashedPassword = await argon2.hash(newPassword);
      await this.usersService.update(user._id, {
        password: hashedPassword,
        refreshToken: null,
      });

      return {
        success: true,
        message: 'Password updated successfully',
        data: user,
      };
    } catch (err) {
      return {
        success: false,
        message: 'Invalid token: ' + err.message,
        data: null,
      };
    }
  }
}
