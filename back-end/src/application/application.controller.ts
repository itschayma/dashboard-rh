import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, UploadedFile, BadRequestException } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApplicationService } from './application.service';
import { CreateApplicationDto } from './dto/create-application.dto';
import { UpdateApplicationDto } from './dto/update-application.dto';

@Controller('application')
export class ApplicationController {
  constructor(private readonly applicationService: ApplicationService) {}

@Post()
@UseInterceptors(FileInterceptor('cv'))
async create(
  @UploadedFile() cv: Express.Multer.File,
  @Body() createApplicationDto: CreateApplicationDto
) {
  if (!createApplicationDto.condidateId || !createApplicationDto.jobOfferId) {
    throw new BadRequestException("Candidate and Job Offer ID are required");
  }

  if (cv) createApplicationDto.cv = cv.filename;

  const application = await this.applicationService.create(createApplicationDto);
  return { success: true, data: application };
}


  @Get()
  findAll() {
    return this.applicationService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.applicationService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateApplicationDto: UpdateApplicationDto) {
    return this.applicationService.update(id, updateApplicationDto);
  }

  @Patch(':id/status')
  updateStatus(@Param('id') id: string, @Body('status') status: 'accepted' | 'refused') {
    return this.applicationService.updateStatus(id, status);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.applicationService.remove(id);
  }
}





