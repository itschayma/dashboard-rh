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
import { SignupDto } from './dto/signUp.dto';
import { AuthDto } from './dto/auth.dto';
import * as crypto from 'crypto';
import { IUser } from 'src/user/interface/user.interface';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  private verificationCodes = new Map<string, string>();
constructor(
    @InjectModel('User') private readonly userModel: Model<IUser>,
    private readonly usersService: UserService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly mailerService: MailerService,
  ) {}

 
  async sendVerificationCode(email: string) {
    const exists = await this.usersService.findByUserEmail(email);
    if (exists) throw new BadRequestException('Email already in use');

   
    const code = Math.floor(100000 + Math.random() * 900000).toString();

    this.verificationCodes.set(email, code);
try{
    await this.mailerService.sendMail({
      to: email,
      subject: 'Votre code de vérification Rh Dashboard',
      html: `<h3>Votre code de vérification est : <strong>${code}</strong></h3>
             <p>Ce code expirera dans 10 minutes.</p>`,
    });}
catch(err){
    console.error('Failed to send email:', err);
  throw new BadRequestException('Impossible d’envoyer le code.');
}
    return { message: 'Code envoyé avec succès à votre email.' };
  }



async registerWithCode(data: SignupDto & { email: string; code: string }) {
  const { email, code, password, firstName, lastName, role } = data;


  const exists = await this.usersService.findByUserEmail(email);
  if (exists) throw new BadRequestException('Email already in use');


  const storedCode = this.verificationCodes.get(email);
  if (!storedCode) throw new BadRequestException('Code invalide ou expiré');
  if (storedCode !== code.trim()) throw new BadRequestException('Code invalide');


  const hashedPassword = await argon2.hash(password);

  const user = await this.usersService.create({
    email: email.trim(),
    password: hashedPassword,
    firstName,
    lastName,
    role,
  });

 
  this.verificationCodes.delete(email);

  return { message: 'Utilisateur créé avec succès', user };
}

 
  async signIn(data: AuthDto) {
    const { email, password, role } = data;
    const user = await this.usersService.findByUserEmail(email);
      console.log("User found:", user);
    if (!user) throw new BadRequestException('User does not exist');
    if (!user.role || user.role.toLowerCase() !== role.toLowerCase())
      throw new BadRequestException('Role mismatch');

    const passwordMatches = await argon2.verify(user.password, password);
  
  console.log("Password matches:", passwordMatches);
  console.log("Role matches:", user.role?.toLowerCase() === role.toLowerCase());

    if (!passwordMatches) throw new BadRequestException('Password is incorrect');

    const tokens = await this.getTokens(user._id!.toString(), user.email);
    await this.updateRefreshToken(user._id!.toString(), tokens.refreshToken);

    return {
      data: {
        _id: user._id,
        email: user.email,
        role: user.role,
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        verify: user.verify,
      },
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
    };
  }

 
  private hashData(data: string) {
    return argon2.hash(data);
  }

  private async getTokens(userId: string, username: string) {
    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync(
        { sub: userId, username },
        { secret: this.configService.get<string>('JWT_ACCESS_SECRET'), expiresIn: '15m' },
      ),
      this.jwtService.signAsync(
        { sub: userId, username },
        { secret: this.configService.get<string>('JWT_REFRESH_SECRET'), expiresIn: '7d' },
      ),
    ]);
    return { accessToken, refreshToken };
  }

  private async updateRefreshToken(userId: string, refreshToken: string) {
    const hashedRefreshToken = await this.hashData(refreshToken);
    await this.usersService.update(userId, { refreshToken: hashedRefreshToken });
  }


async refreshTokens(userId: string, refreshToken: string) {
  const user = await this.usersService.findOne(userId);
  if (!user || !user.refreshToken) throw new ForbiddenException('Access Denied');

  const refreshTokenMatches = await argon2.verify(user.refreshToken, refreshToken);
  if (!refreshTokenMatches) throw new ForbiddenException('Access Denied');

  const tokens = await this.getTokens(user._id!.toString(), user.email);
  await this.updateRefreshToken(user._id!.toString(), tokens.refreshToken);

  return tokens;
}

async forgetPassword(email: string) {
  const user = await this.usersService.findByUserEmail(email);
  if (!user) throw new NotFoundException('User not found');

  const token = await this.jwtService.sign(
    { id: user._id },
    { secret: this.configService.get<string>('JWT_ACCESS_SECRET'), expiresIn: '5m' },
  );

  await this.usersService.update(user._id, { resetToken: token });

  await this.mailerService.sendMail({
    to: user.email,
    subject: 'Password Reset',
    html: `<h1>Update your password</h1>
           <a href="http://localhost:5173/reset/${token}">Click here</a>`,
  });

  return { success: true, message: 'You can change your password', data: user };
}

async resetPassword(token: string, newPassword: string) {
  try {
    const decoded = await this.jwtService.verify(token, {
      secret: this.configService.get<string>('JWT_ACCESS_SECRET'),
    }) as { id: string };

    const user = await this.usersService.findOne(decoded.id);
    if (!user) throw new NotFoundException('User not found');

    const hashedPassword = await argon2.hash(newPassword);
    await this.usersService.update(user._id, { password: hashedPassword, refreshToken: null });

    return { success: true, message: 'Password updated successfully', data: user };
  } catch (err) {
    return { success: false, message: 'Invalid token: ' + err.message, data: null };
  }
}

async logout(userId: string) {
  return this.usersService.update(userId, { refreshToken: null });
}


}