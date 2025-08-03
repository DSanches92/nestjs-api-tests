import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import {
  FastifyAdapter,
  type NestFastifyApplication,
} from '@nestjs/platform-fastify';
import fastifyHelmet from '@fastify/helmet';
import fastifyCsrfProtection from '@fastify/csrf-protection';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { apiReference } from '@scalar/nestjs-api-reference';
import { CatModule } from './modules/cat/cat.module';
import { DogModule } from './modules/dog/dog.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create<NestFastifyApplication>(
    AppModule,
    new FastifyAdapter(),
  );

  app.enableCors();
  await app.register(fastifyHelmet);
  await app.register(fastifyCsrfProtection);

  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

  // Cats
  const config = new DocumentBuilder()
    .setTitle('POC API Testes - Swagger and Others')
    .setDescription(
      'API de testes de Swagger, comportamento do Lint, verificação do Husk Git Hook, etc...',
    )
    .setVersion('1.0.0')
    .build();

  const documento = SwaggerModule.createDocument(app, config, {
    include: [CatModule],
  });
  SwaggerModule.setup('api-cats', app, documento, {
    jsonDocumentUrl: '/openapi-cats.json',
    swaggerUiEnabled: false,
  });
  app.use(
    '/api/cats',
    apiReference({ url: '/openapi-cats.json', withFastify: true }),
  );

  // Dogs
  const configDogs = new DocumentBuilder()
    .setTitle('POC API Testes - Swagger and Others')
    .setDescription(
      'API de testes de Swagger, comportamento do Lint, verificação do Husk Git Hook, etc...',
    )
    .setVersion('1.0.0')
    .build();

  const documentoDogs = SwaggerModule.createDocument(app, configDogs, {
    include: [DogModule],
  });
  SwaggerModule.setup('api-dogs', app, documentoDogs, {
    jsonDocumentUrl: '/openapi-dogs.json',
    swaggerUiEnabled: false,
  });
  app.use(
    '/api/dogs',
    apiReference({
      url: '/openapi-dogs.json',
      withFastify: true,
      documentDownloadType: 'none',
      hiddenClients: true,
      hideClientButton: true,
      hideTestRequestButton: true,
    }),
  );

  await app.listen(3000, '0.0.0.0');
}

void bootstrap();
