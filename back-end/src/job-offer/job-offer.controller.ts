import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { JobOfferService } from './job-offer.service';
import { CreateJobOfferDto } from './dto/create-job-offer.dto';
import { UpdateJobOfferDto } from './dto/update-job-offer.dto';
import { IJobOffer } from './interface/JobOffer.interface';

@Controller('job-offer')
export class JobOfferController {
  constructor(private readonly jobOfferService: JobOfferService) {}

  @Post()
  create(@Body() createJobOfferDto: CreateJobOfferDto) {
    return this.jobOfferService.create(createJobOfferDto);
  }

 @Get()
  async findAll(): Promise<IJobOffer[]> {
    return this.jobOfferService.findAll();
  }

 
@Get('search')
async search(@Query('q') q?: string) {
  return this.jobOfferService.search({ q });
}


  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.jobOfferService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateJobOfferDto: UpdateJobOfferDto) {
    return this.jobOfferService.update(id, updateJobOfferDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.jobOfferService.remove(id);
  }
}


