import { IsString, IsInt, Min, Max, IsOptional } from 'class-validator';

/**
 * CreateReviewDto - DTO for creating a new review
 * Validates:
 * - rating: must be between 1 and 5
 * - comment: optional, string if provided
 * - productId: UUID of the product
 */
export class CreateReviewDto {
  @IsInt()
  @Min(1, { message: 'Rating must be at least 1' })
  @Max(5, { message: 'Rating cannot exceed 5' })
  rating: number;

  @IsOptional()
  @IsString()
  comment?: string;

  @IsString()
  productId: string;
}

/**
 * UpdateReviewDto - DTO for updating a review
 * Allows partial updates
 */
export class UpdateReviewDto {
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(5)
  rating?: number;

  @IsOptional()
  @IsString()
  comment?: string;
}

/**
 * ReviewResponseDto - DTO for review responses
 * Used for serializing review data in responses
 */
export class ReviewResponseDto {
  id: string;
  rating: number;
  comment: string;
  userId: string;
  productId: string;
  createdAt: Date;
  updatedAt: Date;
}
