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
    return crypto.randomBytes(3).toString('hex').toUpperCase(); 
  }

  async create(createUserDto: CreateUserDto): Promise<IUser> {
    const code = await this.generateCode();
    const createdUser = new this.userModel({
      ...createUserDto,
      code,
      verify: false, // Ajout explicite
    });

    const mailOptions = {
      from: '"youremail@gmail.com"',
      to: createUserDto.email,
      subject: 'Email Verification',
      html: `
        <p>Bonjour,</p>
        <p>Merci de vous être inscrit. Voici votre code de vérification :</p>
        <p>
          <strong>
            <a href="http://localhost:3000/user/verify/${code}">${code}</a>
          </strong>
        </p>
        <p>Si vous n'avez pas créé de compte, veuillez ignorer ce message.</p>
      `,
    };

    await this.mailerService.sendMail(mailOptions);
    return await createdUser.save();
  }

  async findAll(): Promise<IUser[]> {
    const users = await this.userModel.find().exec();
    if (!users || users.length === 0) {
      throw new NotFoundException('No users found');
    }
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

  async verificationCode(code: string, res: Response): Promise<void> {
    try {
      const existingUser = await this.userModel.findOne({ code });
      if (!existingUser) {
        return res.sendFile(join(__dirname, '../../../../templates/error.html'));
      }

      await this.userModel.updateOne(
        { _id: existingUser._id },
        { $unset: { code: '' }, $set: { verify: true } },
      );

      return res.sendFile(join(__dirname, '../../../../templates/success.html'));
    } catch (error) {
      return res.sendFile(join(__dirname, '../../../../templates/error.html'));
    }
  }
  async findByUserEmail (email : string):Promise<IUser|null>{
    return this.userModel.findOne({email}).exec()
  }
  async findById(id: string): Promise<IUser> {
  const user = await this.userModel.findById(id).exec();
  if (!user) throw new NotFoundException('User not found');
  return user;
}

}


