import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateRhDto } from './dto/create-rh.dto';
import { UpdateRhDto } from './dto/update-rh.dto';
import { IRh } from './interface/Rh.interface';
import { MailerService } from '@nestjs-modules/mailer';
import * as crypto from "crypto";
import { Subject } from 'rxjs';

@Injectable()
export class RhService {
  constructor(
    @InjectModel('user') private readonly userModel: Model<IRh>, private mailerService:MailerService
  ) {}

  async create(createRhDto: CreateRhDto):Promise<IRh> {
  
    const createdRh = new this.userModel({
      ...createRhDto,
      role: 'rh', 
    });
    return await createdRh.save();
  }

  async findAll() {
    const rhs = await this.userModel.find({ role: 'rh' }).exec();
    if (!rhs || rhs.length === 0) {
      throw new NotFoundException('No RH data found');
    }
    return rhs;
  }

  async findOne(id: string) {
    const rh = await this.userModel.findOne({ _id: id, role: 'rh' }).exec();
    if (!rh) throw new NotFoundException('RH not found');
    return rh;
  }

  async update(id: string, updateRhDto: UpdateRhDto) {
    const updated = await this.userModel.findOneAndUpdate(
      { _id: id, role: 'rh' },
      updateRhDto,
      { new: true },
    ).exec();

    if (!updated) throw new NotFoundException('RH not found or not an RH');
    return updated;
  }

  async remove(id: string) {
    const deleted = await this.userModel.findOneAndDelete({ _id: id, role: 'rh' }).exec();
    if (!deleted) throw new NotFoundException('RH not found or not an RH');
    return { message: 'RH deleted successfully' };
  }
}

