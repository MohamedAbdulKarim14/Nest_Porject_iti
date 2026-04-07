import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { TasksService } from './tasks.service';
import { Task } from '../common/interfaces/task.interface';
import { TaskStatus } from '../common/enums/task-status.enum';
import { CreateTaskDto } from '../common/dto/create-task.dto';
import { UpdateTaskStatusDto } from '../common/dto/update-task-status.dto';

/**
 * TasksController
 * Handles HTTP requests and routes them to the TasksService
 * Base route: /tasks
 */
@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  /**
   * GET /tasks
   * Retrieve all tasks
   * @returns Array of all tasks
   */
  @Get()
  findAll(): Task[] {
    return this.tasksService.findAll();
  }

  /**
   * GET /tasks/:id
   * Retrieve a specific task by ID
   * @param id - Task ID from URL parameter
   * @returns Task object if found
   */
  @Get(':id')
  findOne(@Param('id') id: string): Task {
    return this.tasksService.findOne(id);
  }

  /**
   * POST /tasks
   * Create a new task
   * @param createTaskDto - Request body containing task details
   * @returns Newly created task object
   */
  @Post()
  create(@Body() createTaskDto: CreateTaskDto): Task {
    return this.tasksService.create(createTaskDto);
  }

  /**
   * PATCH /tasks/:id/status
   * Update the status of a specific task
   * @param id - Task ID from URL parameter
   * @param updateTaskStatusDto - Request body containing new status
   * @returns Updated task object
   */
  @Patch(':id/status')
  updateStatus(
    @Param('id') id: string,
    @Body() updateTaskStatusDto: UpdateTaskStatusDto,
  ): Task {
    return this.tasksService.updateStatus(id, updateTaskStatusDto.status);
  }

  /**
   * DELETE /tasks/:id
   * Delete a specific task
   * @param id - Task ID from URL parameter
   * @returns Deleted task object
   */
  @Delete(':id')
  remove(@Param('id') id: string): Task {
    return this.tasksService.remove(id);
  }
}
