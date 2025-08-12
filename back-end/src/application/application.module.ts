import { Module } from '@nestjs/common';
import { ApplicationService } from './application.service';
import { ApplicationController } from './application.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { ApplicationSchema } from './entities/application.entity';
import { CondidateModule } from 'src/condidate/condidate.module';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: 'Application', schema: ApplicationSchema }]),  
    CondidateModule,  
  ],
  controllers: [ApplicationController],
  providers: [ApplicationService],
})
export class ApplicationModule {}
