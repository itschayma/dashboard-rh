import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import * as dotenv from 'dotenv';
import * as express from 'express'; 
import { join } from 'path';

async function bootstrap() {
  dotenv.config();

  const app = await NestFactory.create(AppModule);
  app.enableCors({
    origin: 'http://localhost:3000',
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });

  app.useGlobalPipes(new ValidationPipe());

  const config = new DocumentBuilder()
    .setTitle('JobGate API')
    .setDescription("Documentation de l'API Rh Dashboard")
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);

  const paths = document.paths;
  console.log('Liste des routes générées par Swagger:\n');
  for (const route in paths) {
    const methods = Object.keys(paths[route]);
    methods.forEach(method => {
      console.log(`${method.toUpperCase()}  ${route}`);
    });
  }

  SwaggerModule.setup('api', app, document);
   app.use('/uploads', express.static(join(__dirname, '..', 'uploads')));

  await app.listen(process.env.PORT ?? 4000);
}

bootstrap();


