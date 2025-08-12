import { Module } from '@nestjs/common';
import { CondidateService } from './condidate.service'; 
import { CondidateController } from './condidate.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { UserSchema } from 'src/user/entities/user.entity';  
import { MulterModule } from '@nestjs/platform-express';

@Module({
  imports: [
    MulterModule.register({ dest: "./files" }),
    MongooseModule.forFeature([{ name: 'user', schema: UserSchema }]),  
  ],
  controllers: [CondidateController],
  providers: [CondidateService],
  exports: [MongooseModule], 
})
export class CondidateModule {}
