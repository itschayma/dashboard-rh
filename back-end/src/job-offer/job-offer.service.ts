import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateJobOfferDto } from './dto/create-job-offer.dto';
import { UpdateJobOfferDto } from './dto/update-job-offer.dto';
import { IJobOffer } from './interface/JobOffer.interface';

@Injectable()
export class JobOfferService {
  constructor(
    @InjectModel('JobOffer') private readonly jobOfferModel: Model<IJobOffer>,
  ) {}

  async create(createJobOfferDto: CreateJobOfferDto): Promise<IJobOffer> {
    const createdJobOffer = new this.jobOfferModel({
      ...createJobOfferDto,
      createdAt: new Date(),
    });
    return await createdJobOffer.save();
  }

  async findAll(): Promise<IJobOffer[]> {
    const jobOffers = await this.jobOfferModel.find().exec();
    if (!jobOffers || jobOffers.length === 0) {
      throw new NotFoundException('No job offers found');
    }
    return jobOffers;
  }

async search(filters: any): Promise<IJobOffer[]> {
  const query: any = {};
  if (filters.q) {
    query.title = { $regex: filters.q, $options: 'i' };
  }
  if (filters.location) {
    query.location = { $regex: filters.location, $options: 'i' };
  }
  return this.jobOfferModel.find(query).exec();
}

  async findOne(id: string): Promise<IJobOffer> {
    const jobOffer = await this.jobOfferModel.findById(id).exec();
    if (!jobOffer) throw new NotFoundException('Job offer not found');
    return jobOffer;
  }

  async update(id: string, updateDto: UpdateJobOfferDto): Promise<IJobOffer> {
    const updated = await this.jobOfferModel.findByIdAndUpdate(id, updateDto, { new: true }).exec();
    if (!updated) throw new NotFoundException('Job offer not found');
    return updated;
  }

  async remove(id: string): Promise<{ message: string }> {
    const deleted = await this.jobOfferModel.findByIdAndDelete(id).exec();
    if (!deleted) throw new NotFoundException('Job offer not found');
    return { message: 'Job offer deleted successfully' };
  }
}


