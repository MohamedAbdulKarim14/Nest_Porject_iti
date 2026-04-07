import { IsString, IsNotEmpty, MinLength, MaxLength } from 'class-validator';

/**
 * Create Task DTO (Data Transfer Object)
 * Used for request payload validation when creating a new task
 * Includes validation rules using class-validator decorators
 */
export class CreateTaskDto {
  /**
   * Title of the task
   * Must be a non-empty string between 3 and 255 characters
   */
  @IsString({ message: 'Title must be a string' })
  @IsNotEmpty({ message: 'Title is required' })
  @MinLength(3, { message: 'Title must be at least 3 characters long' })
  @MaxLength(255, { message: 'Title cannot exceed 255 characters' })
  title: string;

  /**
   * Detailed description of the task
   * Must be a non-empty string between 10 and 1000 characters
   */
  @IsString({ message: 'Description must be a string' })
  @IsNotEmpty({ message: 'Description is required' })
  @MinLength(10, { message: 'Description must be at least 10 characters long' })
  @MaxLength(1000, { message: 'Description cannot exceed 1000 characters' })
  description: string;
}
