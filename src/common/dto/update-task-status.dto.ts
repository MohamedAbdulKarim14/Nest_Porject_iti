import { TaskStatus } from '../enums/task-status.enum';

/**
 * Update Task Status DTO (Data Transfer Object)
 * Used for request payload validation when updating task status
 */
export class UpdateTaskStatusDto {
  /** New status for the task */
  status: TaskStatus;
}
