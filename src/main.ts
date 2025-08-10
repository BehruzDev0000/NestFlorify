import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const PORT = Number(process.env.PORT);
  const app = await NestFactory.create(AppModule);
  
  app.setGlobalPrefix('api/v1');
  
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true
  }));

  const config = new DocumentBuilder()
    .setTitle('API Documentation')
    .setDescription('The API description')
    .setVersion('1.0')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

await app.listen(PORT, () => {
    console.log('🚀 Server running on port:', PORT);
    console.log(`📚 Swagger documentation: http://localhost:${PORT}/api/docs`);
    console.log(`🌐 API Base URL: http://localhost:${PORT}/api/v1`);
    console.log('✅ Application successfully started!');
    console.log('🎉 Ready to handle requests!');
  });
}

bootstrap();