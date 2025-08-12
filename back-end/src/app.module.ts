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
import { AuthModule} from './auth--no-spec/auth--no-spec.module';
import { ConfigModule } from '@nestjs/config'; 

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost:27017', {
      dbName: 'Dashboard-Rh',
    }),

    MailerModule.forRoot({
      transport: {
        host: 'sandbox.smtp.mailtrap.io',
        port: 2525,
        auth: {
          user: 'd043e6f51a8a6b',
          pass: 'da8022445a25de',
        },
      },
      defaults: {
        from: '"No Reply" <no-reply@example.com>',
      },
      template: {
        dir: join(__dirname, 'templates'),
       
        options: {
          strict: true,
        },
      },
    }),

    UserModule,
    RhModule,
    JobOfferModule,
    CondidateModule,
    ApplicationModule,
    AuthModule,
    ConfigModule.forRoot({isGlobal:true})
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
