import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import mongoose, { Model } from 'mongoose';
import { CreateApplicationDto } from './dto/create-application.dto';
import { UpdateApplicationDto } from './dto/update-application.dto';
import { IApplication } from './interface/Application.interface';
import { ICondidate } from 'src/condidate/interface/condidate.interface';

@Injectable()
export class ApplicationService {
  constructor(
    @InjectModel('Application') private readonly applicationModel: Model<IApplication>,
    @InjectModel('user') private readonly condidateModel: Model<ICondidate>,
  ) {}

  async create(createDto: CreateApplicationDto): Promise<IApplication> {
const newApplication = new this.applicationModel({
  appliedAt: createDto.appliedAt || new Date(),
  condidateId: createDto.condidateId,
  jobOfferId: createDto.jobOfferId,
  cv: createDto.cv,
  status: createDto.status || 'pending',
  email: createDto.email, 
  phone: createDto.phone, 
});

    const savedApplication = await newApplication.save();

    const condidateData = await this.condidateModel.findById(createDto.condidateId);
    if (!condidateData) throw new NotFoundException('Condidate not found');

    if (!condidateData.ApplicationId) condidateData.ApplicationId = [];
    condidateData.ApplicationId.push(savedApplication._id as mongoose.Types.ObjectId);
    await condidateData.save();

    return savedApplication;
  }

  async findAll(): Promise<IApplication[]> {
    const applications = await this.applicationModel
      .find()
      .populate({ path: 'jobOfferId', model: 'JobOffer', select: 'title' }) 
      .populate({ path: 'condidateId', model: 'user', select: 'firstName lastName email phone' })
      .exec();

    if (!applications || applications.length === 0) throw new NotFoundException('No application data found');
    return applications;
  }

  async findOne(id: string): Promise<IApplication> {
    const application = await this.applicationModel.findById(id).exec();
    if (!application) throw new NotFoundException('Application not found');
    return application;
  }

  async update(id: string, updateDto: UpdateApplicationDto): Promise<IApplication> {
    const updated = await this.applicationModel.findByIdAndUpdate(id, updateDto, { new: true }).exec();
    if (!updated) throw new NotFoundException('Application not found');
    return updated;
  }

  async updateStatus(id: string, status: 'accepted' | 'refused'): Promise<IApplication> {
    const application = await this.applicationModel.findById(id).exec();
    if (!application) throw new NotFoundException('Application not found');

    application.status = status;
    await application.save();
    return application;
  }

  async remove(id: string): Promise<{ message: string }> {
    const deleted = await this.applicationModel.findByIdAndDelete(id).exec();
    if (!deleted) throw new NotFoundException('Application not found');
    return { message: 'Application deleted successfully' };
  }
}


