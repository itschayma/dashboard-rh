import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { MailerModule } from '@nestjs-modules/mailer';
import { join } from 'path';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { RhModule } from './rh/rh.module';
import { JobOfferModule } from './job-offer/job-offer.module';
import { CondidateModule } from './condidate/condidate.module';
import { ApplicationModule } from './application/application.module';
import { AuthModule } from './auth--no-spec/auth--no-spec.module';
import { ConfigModule, ConfigService } from '@nestjs/config'; 

import { MulterModule } from '@nestjs/platform-express';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost:27017', {
      dbName: 'Dashboard-Rh',
    }),

   
    ConfigModule.forRoot({ isGlobal: true }),

    MulterModule.register({
      dest: './uploads',
    }),

    MailerModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => ({
        transport: {
          host: 'smtp.gmail.com',
          port: 587,
          secure: false,
          auth: {
            user: configService.get<string>('EMAIL_USER'),
            pass: configService.get<string>('EMAIL_PASS'),
          },
        },
        defaults: {
          from: `"RH" <${configService.get<string>('EMAIL_USER')}>`,
        },
        template: {
          dir: join(__dirname, 'templates'),
          options: {
            strict: true,
          },
        },
      }),
    }),
    UserModule,
    RhModule,
    JobOfferModule,
    CondidateModule,
    ApplicationModule,
    AuthModule,
   
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

