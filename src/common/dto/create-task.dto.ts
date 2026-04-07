/**
 * Create Task DTO (Data Transfer Object)
 * Used for request payload validation when creating a new task
 */
export class CreateTaskDto {
  /** Title of the task */
  title: string;

  /** Detailed description of the task */
  description: string;
}
