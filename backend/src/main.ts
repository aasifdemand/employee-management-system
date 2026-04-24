import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger } from '@nestjs/common';
import { GlobalExceptionFilter } from './exceptions/global-exception.filter';

async function bootstrap() {
  const logger = new Logger("bootstrap")


  const app = await NestFactory.create(AppModule);

  app.useGlobalFilters(new GlobalExceptionFilter());

  app.enableCors({
    origin: '*',
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    credentials: true,
  })

  const prefix = 'api/v1'


  app.setGlobalPrefix(prefix)


  await app.listen(process.env.PORT ?? 3000);

  logger.log(`Server is listening to the connections at http://localhost:${process.env.PORT}/${prefix}❤️`)
}
void bootstrap();
