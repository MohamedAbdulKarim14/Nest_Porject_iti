import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TasksController } from './tasks.controller';
import { TasksService } from './tasks.service';
import { Task } from './entities/task.entity';
import { StatusModule } from '../status/status.module';

/**
 * TasksModule
 * Encapsulates all task-related functionality
 * Demonstrates module isolation, entity registration, and dependency injection
 */
@Module({
  // Register Task entity with TypeORM for this module
  imports: [TypeOrmModule.forFeature([Task]), StatusModule],

  // Register the controller that handles HTTP requests
  controllers: [TasksController],

  // Register service providers
  providers: [TasksService],

  // Export TasksService so other modules can import and use it
  exports: [TasksService],
})
export class TasksModule {}
