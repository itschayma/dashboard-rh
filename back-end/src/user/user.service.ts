import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { MailerService } from '@nestjs-modules/mailer';
import * as crypto from 'crypto';
import { join } from 'path';
import { Response } from 'express';

import { IUser } from './interface/user.interface';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UserService {
  constructor(
    @InjectModel('User') private readonly userModel: Model<IUser>,
    private readonly mailerService: MailerService,
  ) {}

  
  async generateCode(): Promise<string> {
    return crypto.randomBytes(20).toString('hex'); 
  }

  async create(createUserDto: CreateUserDto): Promise<IUser> {
    const verificationCode = await this.generateCode();
    const createdUser = new this.userModel({
      ...createUserDto,
      verificationCode,
      verify: false, 
    });

    const mailOptions = {
      from: '"no-reply@rh.com"',
      to: createUserDto.email,
      subject: 'Verify your account',
      html: `
        <p>Bonjour ${createUserDto.firstName || ''},</p>
        <p>Merci de vous être inscrit. Cliquez sur le lien ci-dessous pour vérifier votre compte :</p>
        <a href="http://localhost:3000/verify/${verificationCode}">Vérifier mon compte</a>
        <p>Si vous n'avez pas créé de compte, veuillez ignorer ce message.</p>
      `,
    };

    await this.mailerService.sendMail(mailOptions);
    return await createdUser.save();
  }

  async findByUserEmail(email: string): Promise<IUser | null> {
    return this.userModel.findOne({ email }).exec();
  }

  async findByVerificationCode(code: string): Promise<IUser | null> {
    return this.userModel.findOne({ verificationCode: code }).exec();
  }

  async findAll(): Promise<IUser[]> {
    const users = await this.userModel.find().exec();
    if (!users || users.length === 0) throw new NotFoundException('No users found');
    return users;
  }

  async findOne(id: string): Promise<IUser> {
    const user = await this.userModel.findById(id).exec();
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async update(id: string, updateUserDto: UpdateUserDto): Promise<IUser> {
    const updated = await this.userModel.findByIdAndUpdate(id, updateUserDto, { new: true }).exec();
    if (!updated) throw new NotFoundException('User not found');
    return updated;
  }

  async remove(id: string): Promise<{ message: string }> {
    const deleted = await this.userModel.findByIdAndDelete(id).exec();
    if (!deleted) throw new NotFoundException('User not found');
    return { message: 'User deleted successfully' };
  }

  async verifyAccount(code: string): Promise<IUser> {
    const user = await this.userModel.findOne({ verificationCode: code });
    if (!user) throw new NotFoundException('Invalid verification code');

    user.verify = true;
    user.verificationCode= null;
    await user.save();

    return user;
  }
}



