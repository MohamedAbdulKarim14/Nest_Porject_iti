import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TasksModule } from './tasks/tasks.module';
import { StatusModule } from './status/status.module';

/**
 * AppModule
 * Root module of the application
 * Demonstrates proper module organization and imports
 */
@Module({
  // Import feature modules
  imports: [TasksModule, StatusModule],

  // Register the main controller
  controllers: [AppController],

  // Register global providers
  providers: [AppService],
})
export class AppModule {}
