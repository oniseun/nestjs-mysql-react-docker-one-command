import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const config = app.get(ConfigService);

  app.enableCors({
    origin: config.get<string>('CORS_ORIGIN', 'http://localhost:5173'),
  });
  app.useGlobalPipes(
    new ValidationPipe({ whitelist: true, transform: true }),
  );

  const swagger = new DocumentBuilder()
    .setTitle('Notes API')
    .setDescription('NestJS and MySQL notes API')
    .setVersion('1.0')
    .build();
  SwaggerModule.setup('api', app, SwaggerModule.createDocument(app, swagger));

  const port = Number(config.get<string>('PORT', '3000'));
  // Listen on every interface so the port is reachable from outside the container.
  await app.listen(port, '0.0.0.0');
  console.log(`Notes API running on http://localhost:${port}`);
  console.log(`Swagger docs on http://localhost:${port}/api`);
}
await bootstrap();
