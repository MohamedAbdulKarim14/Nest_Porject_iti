import { Module } from '@nestjs/common';
import { TasksController } from './tasks.controller';
import { TasksService } from './tasks.service';
import { StatusModule } from '../status/status.module';

/**
 * TasksModule
 * Encapsulates all task-related functionality
 * Demonstrates module isolation and dependency injection
 */
@Module({
  // Import required modules
  imports: [StatusModule],

  // Register the controller that handles HTTP requests
  controllers: [TasksController],

  // Register service providers
  providers: [TasksService],

  // Export TasksService so other modules can import and use it
  exports: [TasksService],
})
export class TasksModule {}
