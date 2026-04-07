import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { TaskStatus } from '../common/enums/task-status.enum';

/**
 * Task Entity
 * Represents a task in the database using TypeORM
 * Uses UUID for primary key and includes timestamps
 */
@Entity('tasks')
export class Task {
  /**
   * Unique identifier for the task
   * Generated as UUID version 4
   */
  @PrimaryGeneratedColumn('uuid')
  id: string;

  /**
   * Title of the task
   */
  @Column({ type: 'varchar', length: 255 })
  title: string;

  /**
   * Detailed description of the task
   */
  @Column({ type: 'text' })
  description: string;

  /**
   * Current status of the task
   * Enum values: OPEN, IN_PROGRESS, DONE
   */
  @Column({
    type: 'enum',
    enum: TaskStatus,
    default: TaskStatus.OPEN,
  })
  status: TaskStatus;

  /**
   * Timestamp of task creation
   * Automatically set when entity is created
   */
  @CreateDateColumn({ type: 'timestamp with time zone' })
  createdAt: Date;

  /**
   * Timestamp of last update
   * Automatically updated on every change
   */
  @UpdateDateColumn({ type: 'timestamp with time zone' })
  updatedAt: Date;
}
