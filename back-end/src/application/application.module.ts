import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ApplicationService } from './application.service';
import { ApplicationController } from './application.controller';
import { ApplicationSchema } from './entities/application.entity';
import { CondidateModule } from 'src/condidate/condidate.module';
import { JobOfferSchema } from 'src/job-offer/entities/job-offer.entity';
import { UserSchema } from 'src/user/entities/user.entity';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: 'Application', schema: ApplicationSchema },
      { name: 'jobOffer', schema: JobOfferSchema }, 
      { name: 'user', schema: UserSchema },  
    ]),
    CondidateModule,
  ],
  controllers: [ApplicationController],
  providers: [ApplicationService],
})
export class ApplicationModule {}
