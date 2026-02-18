import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger } from '@nestjs/common';

// Entry point of the Nest application.
async function bootstrap() {
  const logger = new Logger('Bootstrap');

  // Create app instance using the root module.
  const app = await NestFactory.create(AppModule);

  // Allow requests from a frontend running on a different origin/port.
  app.enableCors();

  // Start HTTP server (default: http://localhost:3000).
  const port = process.env.PORT ?? 3000;
  await app.listen(port);
  logger.log(`Backend listening on http://localhost:${port}`);
}

// Run the app.
bootstrap();
