import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateCondidateDto } from './dto/create-condidate.dto'; 
import { UpdateCondidateDto } from './dto/update-condidate.dto';
import { ICondidate } from './interface/condidate.interface';

@Injectable()
export class CondidateService {
  constructor(
    @InjectModel('user') private readonly userModel: Model<ICondidate>,
  ) {}

  async create(createCondidatDto: CreateCondidateDto): Promise<ICondidate> {
    const createdCondidat = new this.userModel({
      ...createCondidatDto,
      role: 'condidat',
    });
    return await createdCondidat.save();
  }

  async findAll(): Promise<ICondidate[]> {
    const condidats = await this.userModel.find({ role: 'condidat' }).exec();
    if (!condidats || condidats.length === 0) {
      throw new NotFoundException('No Condidat data found');
    }
    return condidats;
  }

  async findOne(id: string): Promise<ICondidate> {
    const condidat = await this.userModel.findOne({ _id: id, role: 'condidat' }).exec();
    if (!condidat) throw new NotFoundException('Condidat not found');
    return condidat;
  }

  async update(id: string, updateCondidatDto: UpdateCondidateDto): Promise<ICondidate> {
    const updated = await this.userModel.findOneAndUpdate(
      { _id: id, role: 'condidat' },
      updateCondidatDto,
      { new: true },
    ).exec();

    if (!updated) throw new NotFoundException('Condidat not found or not a condidat');
    return updated;
  }

  async remove(id: string): Promise<{ message: string }> {
    const deleted = await this.userModel.findOneAndDelete({ _id: id, role: 'condidat' }).exec();
    if (!deleted) throw new NotFoundException('Condidat not found or not a condidat');
    return { message: 'Condidat deleted successfully' };
  }
}

