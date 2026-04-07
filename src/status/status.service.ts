import { Injectable } from '@nestjs/common';
import { TaskStatus } from '../common/enums/task-status.enum';

/**
 * StatusService
 * Handles business logic related to task status operations
 * Demonstrates service composition and module exports
 */
@Injectable()
export class StatusService {
  /**
   * Get all available task statuses
   * @returns Array of all task status enum values
   */
  getAvailableStatuses(): TaskStatus[] {
    return Object.values(TaskStatus);
  }

  /**
   * Validate if a given status is valid
   * @param status - Status string to validate
   * @returns True if status is valid, false otherwise
   */
  isValidStatus(status: string): boolean {
    return Object.values(TaskStatus).includes(status as TaskStatus);
  }

  /**
   * Get the next valid status based on workflow rules
   * Demonstrates business logic for status transitions
   * @param currentStatus - Current task status
   * @returns Next recommended status
   */
  getNextStatus(currentStatus: TaskStatus): TaskStatus | null {
    const transitions: Record<TaskStatus, TaskStatus | null> = {
      [TaskStatus.OPEN]: TaskStatus.IN_PROGRESS,
      [TaskStatus.IN_PROGRESS]: TaskStatus.DONE,
      [TaskStatus.DONE]: null, // No transition from DONE
    };

    return transitions[currentStatus] || null;
  }
}
