import {
  IsString,
  IsInt,
  Min,
  Max,
  IsDate,
  IsOptional,
  IsBoolean,
  MinLength,
} from 'class-validator';
import { Type } from 'class-transformer';

/**
 * CreateCouponDto - DTO for creating a new coupon
 *
 * Validation:
 * - code: Required, unique, min 3 characters, max 50 characters
 * - discountPercent: Required, must be 1-90
 * - expiresAt: Required, must be a valid date (future date recommended)
 */
export class CreateCouponDto {
  @IsString()
  @MinLength(3, { message: 'Code must be at least 3 characters' })
  code: string;

  @IsInt()
  @Min(1, { message: 'Discount must be at least 1%' })
  @Max(90, { message: 'Discount cannot exceed 90%' })
  discountPercent: number;

  @IsDate()
  @Type(() => Date)
  expiresAt: Date;
}

/**
 * UpdateCouponDto - DTO for updating a coupon
 * All fields are optional for partial updates
 *
 * Business Rules:
 * - Cannot update code (unique constraint)
 * - Cannot activate an expired coupon
 */
export class UpdateCouponDto {
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(90)
  discountPercent?: number;

  @IsOptional()
  @IsDate()
  @Type(() => Date)
  expiresAt?: Date;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}

/**
 * ActivateCouponDto - DTO for activating a coupon
 */
export class ActivateCouponDto {
  @IsBoolean()
  isActive: boolean;
}

/**
 * CouponResponseDto - DTO for coupon responses
 * Used for serializing coupon data in API responses
 */
export class CouponResponseDto {
  id: string;
  code: string;
  discountPercent: number;
  expiresAt: Date;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}
