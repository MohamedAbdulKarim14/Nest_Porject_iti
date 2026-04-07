import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  ParseUUIDPipe,
} from '@nestjs/common';
import { TasksService } from './tasks.service';
import { Task } from './entities/task.entity';
import { CreateTaskDto } from '../common/dto/create-task.dto';
import { UpdateTaskStatusDto } from '../common/dto/update-task-status.dto';

/**
 * TasksController
 * Handles HTTP requests and routes them to the TasksService
 * Base route: /tasks
 * All methods are async and properly handle TaskEntity with database operations
 */
@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  /**
   * GET /tasks
   * Retrieve all tasks from the database
   * @returns Promise<Task[]> - Array of all tasks
   */
  @Get()
  async findAll(): Promise<Task[]> {
    return this.tasksService.findAll();
  }

  /**
   * GET /tasks/:id
   * Retrieve a specific task by UUID
   * Uses ParseUUIDPipe to validate UUID format
   * @param id - Task ID from URL parameter (must be valid UUID)
   * @returns Promise<Task> - Task object if found
   * @throws BadRequestException if ID is not a valid UUID
   * @throws NotFoundException if task does not exist
   */
  @Get(':id')
  async findOne(
    @Param('id', new ParseUUIDPipe()) id: string,
  ): Promise<Task> {
    return this.tasksService.findOne(id);
  }

  /**
   * POST /tasks
   * Create a new task in the database
   * Request body is validated using CreateTaskDto
   * @param createTaskDto - Request body containing task details
   * @returns Promise<Task> - Newly created task object with UUID and timestamps
   * @throws BadRequestException if validation fails (missing fields, invalid format)
   */
  @Post()
  async create(@Body() createTaskDto: CreateTaskDto): Promise<Task> {
    return this.tasksService.create(createTaskDto);
  }

  /**
   * PATCH /tasks/:id/status
   * Update the status of a specific task
   * Uses ParseUUIDPipe to validate UUID format
   * @param id - Task ID from URL parameter (must be valid UUID)
   * @param updateTaskStatusDto - Request body containing new status
   * @returns Promise<Task> - Updated task object
   * @throws BadRequestException if ID is not a valid UUID or validation fails
   * @throws NotFoundException if task does not exist
   */
  @Patch(':id/status')
  async updateStatus(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() updateTaskStatusDto: UpdateTaskStatusDto,
  ): Promise<Task> {
    return this.tasksService.updateStatus(id, updateTaskStatusDto);
  }

  /**
   * DELETE /tasks/:id
   * Delete a specific task from the database
   * Uses ParseUUIDPipe to validate UUID format
   * @param id - Task ID from URL parameter (must be valid UUID)
   * @returns Promise<Task> - Deleted task object
   * @throws BadRequestException if ID is not a valid UUID
   * @throws NotFoundException if task does not exist
   */
  @Delete(':id')
  async remove(
    @Param('id', new ParseUUIDPipe()) id: string,
  ): Promise<Task> {
    return this.tasksService.remove(id);
  }
}
