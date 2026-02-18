import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';

// Root module: wires controllers and providers together.
@Module({
  imports: [],
  // Controllers receive HTTP requests and return responses.
  controllers: [AppController],
  // Providers (services) contain business logic and can be injected.
  providers: [AppService],
})
export class AppModule {}
