import { Module } from '@nestjs/common';
import { RhService } from './rh.service';
import { RhController } from './rh.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { UserSchema } from 'src/user/entities/user.entity';

@Module({
    imports:[
      MongooseModule.forFeature([{name : 'user' , schema : UserSchema}])],
  controllers: [RhController],
  providers: [RhService],
})
export class RhModule {}
