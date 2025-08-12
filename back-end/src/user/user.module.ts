import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { UserSchema } from './entities/user.entity';
import { RhSchema } from 'src/rh/entities/rh.entity';
import { CondidateSchema } from 'src/condidate/entities/condidate.entity';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: 'User',
        schema: UserSchema,
        discriminators: [
          { name: 'rh', schema: RhSchema },
          { name: 'condidate', schema: CondidateSchema },
        ],
      },
    ]),
  ],
  controllers: [UserController],
  providers: [UserService],
  exports: [UserService, MongooseModule],
})
export class UserModule {}

