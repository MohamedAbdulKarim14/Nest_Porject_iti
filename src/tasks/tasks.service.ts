import {
  Injectable,
  NotFoundException,
  Logger,
  InternalServerErrorException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './entities/task.entity';
import { TaskStatus } from '../common/enums/task-status.enum';
import { CreateTaskDto } from '../common/dto/create-task.dto';
import { UpdateTaskStatusDto } from '../common/dto/update-task-status.dto';

/**
 * TasksService
 * Handles all business logic for task management operations
 * Uses TypeORM Repository pattern for database operations
 * All methods are async and use async/await
 */
@Injectable()
export class TasksService {
  private readonly logger = new Logger(TasksService.name);

  constructor(
    @InjectRepository(Task)
    private readonly taskRepository: Repository<Task>,
  ) {}

  /**
   * Retrieve all tasks from the database
   * @returns Promise<Task[]> - Array of all tasks
   */
  async findAll(): Promise<Task[]> {
    try {
      this.logger.debug('Fetching all tasks from database');
      const tasks = await this.taskRepository.find({
        order: { createdAt: 'DESC' },
      });
      this.logger.debug(`Found ${tasks.length} tasks`);
      return tasks;
    } catch (error) {
      this.logger.error('Failed to fetch all tasks', error);
      throw new InternalServerErrorException(
        'Failed to retrieve tasks from database',
      );
    }
  }

  /**
   * Retrieve a single task by ID
   * @param id - The UUID of the task
   * @returns Promise<Task> - The task object if found
   * @throws NotFoundException if task does not exist
   * @throws InternalServerErrorException if database error occurs
   */
  async findOne(id: string): Promise<Task> {
    try {
      this.logger.debug(`Fetching task with ID: ${id}`);

      const task = await this.taskRepository.findOne({
        where: { id },
      });

      if (!task) {
        this.logger.warn(`Task not found with ID: ${id}`);
        throw new NotFoundException(`Task with ID "${id}" not found`);
      }

      this.logger.debug(`Successfully found task: ${id}`);
      return task;
    } catch (error) {
      // Re-throw NotFoundException as-is
      if (error instanceof NotFoundException) {
        throw error;
      }

      this.logger.error(`Failed to find task with ID: ${id}`, error);
      throw new InternalServerErrorException('Failed to retrieve task');
    }
  }

  /**
   * Create a new task
   * @param createTaskDto - Data transfer object containing task details
   * @returns Promise<Task> - The newly created task
   * @throws InternalServerErrorException if database error occurs
   */
  async create(createTaskDto: CreateTaskDto): Promise<Task> {
    try {
      this.logger.debug(
        `Creating new task with title: ${createTaskDto.title}`,
      );

      // Create new task entity with default OPEN status
      const newTask = this.taskRepository.create({
        title: createTaskDto.title,
        description: createTaskDto.description,
        status: TaskStatus.OPEN,
      });

      // Save to database
      const savedTask = await this.taskRepository.save(newTask);

      this.logger.log(`Task created successfully with ID: ${savedTask.id}`);
      return savedTask;
    } catch (error) {
      this.logger.error('Failed to create task', error);
      throw new InternalServerErrorException('Failed to create task');
    }
  }

  /**
   * Update the status of an existing task
   * @param id - The UUID of the task
   * @param updateTaskStatusDto - DTO containing new status
   * @returns Promise<Task> - The updated task object
   * @throws NotFoundException if task does not exist
   * @throws InternalServerErrorException if database error occurs
   */
  async updateStatus(
    id: string,
    updateTaskStatusDto: UpdateTaskStatusDto,
  ): Promise<Task> {
    try {
      this.logger.debug(
        `Updating task ${id} status to: ${updateTaskStatusDto.status}`,
      );

      // Verify task exists
      const task = await this.findOne(id);

      // Update the status
      task.status = updateTaskStatusDto.status;

      // Save updated task to database
      const updatedTask = await this.taskRepository.save(task);

      this.logger.log(`Task ${id} status updated to: ${updatedTask.status}`);
      return updatedTask;
    } catch (error) {
      // Re-throw NotFoundException as-is
      if (error instanceof NotFoundException) {
        throw error;
      }

      this.logger.error(`Failed to update task status for ID: ${id}`, error);
      throw new InternalServerErrorException('Failed to update task status');
    }
  }

  /**
   * Delete a task by ID
   * @param id - The UUID of the task to delete
   * @returns Promise<Task> - The deleted task object
   * @throws NotFoundException if task does not exist
   * @throws InternalServerErrorException if database error occurs
   */
  async remove(id: string): Promise<Task> {
    try {
      this.logger.debug(`Deleting task with ID: ${id}`);

      // Verify task exists and get it before deletion
      const task = await this.findOne(id);

      // Delete from database
      await this.taskRepository.remove(task);

      this.logger.log(`Task ${id} deleted successfully`);
      return task;
    } catch (error) {
      // Re-throw NotFoundException as-is
      if (error instanceof NotFoundException) {
        throw error;
      }

      this.logger.error(`Failed to delete task with ID: ${id}`, error);
      throw new InternalServerErrorException('Failed to delete task');
    }
  }
}
