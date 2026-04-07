import { TaskStatus } from '../enums/task-status.enum';

/**
 * Task Interface
 * Represents the structure of a task object in the system
 */
export interface Task {
  /** Unique identifier for the task */
  id: string;

  /** Title of the task */
  title: string;

  /** Detailed description of the task */
  description: string;

  /** Current status of the task */
  status: TaskStatus;
}
