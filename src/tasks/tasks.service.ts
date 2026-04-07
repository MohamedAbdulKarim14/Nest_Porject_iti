import { Injectable, NotFoundException } from '@nestjs/common';
import { randomBytes } from 'crypto';
import { Task } from '../common/interfaces/task.interface';
import { TaskStatus } from '../common/enums/task-status.enum';
import { CreateTaskDto } from '../common/dto/create-task.dto';

/**
 * TasksService
 * Handles all business logic for task management operations
 * Uses an in-memory array to store tasks (for demo purposes)
 */
@Injectable()
export class TasksService {
  // In-memory storage for tasks
  private tasks: Task[] = [];

  // Counter for generating unique sequential IDs
  private idCounter = 0;

  /**
   * Retrieve all tasks
   * @returns Array of all tasks in the system
   */
  findAll(): Task[] {
    return this.tasks;
  }

  /**
   * Retrieve a single task by ID
   * @param id - The unique identifier of the task
   * @returns The task object if found
   * @throws NotFoundException if task does not exist
   */
  findOne(id: string): Task {
    const task = this.tasks.find((t) => t.id === id);
    if (!task) {
      throw new NotFoundException(`Task with ID "${id}" not found`);
    }
    return task;
  }

  /**
   * Create a new task
   * @param createTaskDto - Data transfer object containing task details
   * @returns The newly created task with generated ID
   */
  create(createTaskDto: CreateTaskDto): Task {
    // Generate a unique ID using timestamp and counter
    const id = `task_${Date.now()}_${++this.idCounter}`;

    // Create new task with OPEN status by default
    const newTask: Task = {
      id,
      title: createTaskDto.title,
      description: createTaskDto.description,
      status: TaskStatus.OPEN,
    };

    // Add task to in-memory storage
    this.tasks.push(newTask);
    return newTask;
  }

  /**
   * Update the status of an existing task
   * @param id - The unique identifier of the task
   * @param status - The new status for the task
   * @returns The updated task object
   * @throws NotFoundException if task does not exist
   */
  updateStatus(id: string, status: TaskStatus): Task {
    const task = this.findOne(id);
    task.status = status;
    return task;
  }

  /**
   * Delete a task by ID
   * @param id - The unique identifier of the task to delete
   * @returns The deleted task object
   * @throws NotFoundException if task does not exist
   */
  remove(id: string): Task {
    const taskIndex = this.tasks.findIndex((t) => t.id === id);
    if (taskIndex === -1) {
      throw new NotFoundException(`Task with ID "${id}" not found`);
    }

    // Remove task from array and return it
    const [deletedTask] = this.tasks.splice(taskIndex, 1);
    return deletedTask;
  }
}
