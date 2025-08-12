import { Module } from '@nestjs/common';
import { JobOfferService } from './job-offer.service';
import { JobOfferController } from './job-offer.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { JobOfferSchema } from './entities/job-offer.entity';
import { UserModule } from 'src/user/user.module';

@Module({
   imports: [
    MongooseModule.forFeature([{ name: 'JobOffer', schema: JobOfferSchema }])
  ],
  controllers: [JobOfferController],
  providers: [JobOfferService],
})
export class JobOfferModule {}
