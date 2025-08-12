import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe());
  const config = new DocumentBuilder()
    .setTitle('JobGate API')
    .setDescription('Documentation de l\'API JobGate') 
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
  await app.listen(process.env.PORT ?? 3000);
}

bootstrap();
