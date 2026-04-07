import { IsEnum, IsNotEmpty } from 'class-validator';
import { TaskStatus } from '../enums/task-status.enum';

/**
 * Update Task Status DTO (Data Transfer Object)
 * Used for request payload validation when updating task status
 * Includes validation rules using class-validator decorators
 */
export class UpdateTaskStatusDto {
  /**
   * New status for the task
   * Must be one of the TaskStatus enum values: OPEN, IN_PROGRESS, DONE
   */
  @IsEnum(TaskStatus, {
    message: `Status must be one of: ${Object.values(TaskStatus).join(', ')}`,
  })
  @IsNotEmpty({ message: 'Status is required' })
  status: TaskStatus;
}
