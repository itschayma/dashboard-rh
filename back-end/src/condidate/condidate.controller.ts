import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Res,
  HttpStatus,
  Put,
  UseInterceptors,
  UploadedFile
} from '@nestjs/common';
import { CondidateService } from './condidate.service';
import { CreateCondidateDto } from './dto/create-condidate.dto';
import { UpdateCondidateDto } from './dto/update-condidate.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { extname } from 'path';
import { diskStorage } from 'multer';

@Controller('condidate')
export class CondidateController {
  constructor(private readonly condidateService: CondidateService) {}

  // Create condidate with single CV
  @Post()
  @UseInterceptors(
    FileInterceptor('cv', {
      storage: diskStorage({
        destination: './uploads/cv',
        filename: (req, file, cb) => {
          cb(null, `${new Date().getTime()}${extname(file.originalname)}`);
        }
      }),
      fileFilter: (req, file, cb) => {
        if (!file.originalname.match(/\.(pdf|doc|docx)$/)) {
          return cb(new Error('Only PDF, DOC, DOCX files are allowed'), false);
        }
        cb(null, true);
      }
    })
  )
  async create(
    @Body() createCondidateDto: CreateCondidateDto,
    @Res() response,
    @UploadedFile() file
  ) {
    try {
      createCondidateDto.cv = file?.filename || null;
      const condidate = await this.condidateService.create(createCondidateDto);
      return response
        .status(HttpStatus.CREATED)
        .json({ message: 'Condidate created', condidate });
    } catch (error) {
      return response
        .status(HttpStatus.BAD_REQUEST)
        .json({ message: 'Failed to create: ' + error, statusCode: 400 });
    }
  }

  @Get()
  async findAll(@Res() response) {
    try {
      const condidates = await this.condidateService.findAll();
      return response
        .status(HttpStatus.OK)
        .json({ message: 'Condidates found', condidates });
    } catch (error) {
      return response
        .status(HttpStatus.BAD_REQUEST)
        .json({ message: 'Failed to find: ' + error, statusCode: 400 });
    }
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @Res() response) {
    try {
      const condidate = await this.condidateService.findOne(id);
      return response
        .status(HttpStatus.OK)
        .json({ message: 'Condidate found', condidate });
    } catch (error) {
      return response
        .status(HttpStatus.BAD_REQUEST)
        .json({ message: 'Failed to find: ' + error, statusCode: 400 });
    }
  }

  @Put(':id')
  @UseInterceptors(
    FileInterceptor('cv', {
      storage: diskStorage({
        destination: './uploads/cv',
        filename: (req, file, cb) => {
          cb(null, `${new Date().getTime()}${extname(file.originalname)}`);
        }
      }),
      fileFilter: (req, file, cb) => {
        if (!file.originalname.match(/\.(pdf|doc|docx)$/)) {
          return cb(new Error('Only PDF, DOC, DOCX files are allowed'), false);
        }
        cb(null, true);
      }
    })
  )
  async update(
    @Param('id') id: string,
    @Body() updateCondidateDto: UpdateCondidateDto,
    @Res() response,
    @UploadedFile() file
  ) {
    try {
      if (file) {
        updateCondidateDto.cv = file.filename;
      }
      const updated = await this.condidateService.update(id, updateCondidateDto);
      return response
        .status(HttpStatus.OK)
        .json({ message: 'Condidate updated', updated });
    } catch (error) {
      return response
        .status(HttpStatus.BAD_REQUEST)
        .json({ message: 'Failed to update: ' + error, statusCode: 400 });
    }
  }

  @Delete(':id')
  async remove(@Param('id') id: string, @Res() response) {
    try {
      const deleted = await this.condidateService.remove(id);
      return response
        .status(HttpStatus.OK)
        .json({ message: 'Condidate deleted', deleted });
    } catch (error) {
      return response
        .status(HttpStatus.BAD_REQUEST)
        .json({ message: 'Failed to delete: ' + error, statusCode: 400 });
    }
  }
}


