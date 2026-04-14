import {
  Injectable,
  ConflictException,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Coupon } from './entities/coupon.entity';
import {
  CreateCouponDto,
  UpdateCouponDto,
  ActivateCouponDto,
} from './dto/create-coupon.dto';

/**
 * CouponsService - Business logic for coupon management
 *
 * Key Features:
 * - Validates coupon codes are unique and properly formatted
 * - Enforces discount percentage limits (1-90%)
 * - Prevents activation of expired coupons
 * - Manages coupon lifecycle (active/inactive)
 *
 * Business Rules:
 * - Coupon code must be unique
 * - discountPercent must be between 1 and 90
 * - Expired coupon cannot be activated
 */
@Injectable()
export class CouponsService {
  constructor(
    @InjectRepository(Coupon)
    private readonly couponRepository: Repository<Coupon>,
  ) {}

  /**
   * Create a new coupon
   *
   * @param createCouponDto - Coupon data
   * @returns Created coupon
   * @throws ConflictException if coupon code already exists
   * @throws BadRequestException if discount is invalid
   */
  async create(createCouponDto: CreateCouponDto): Promise<Coupon> {
    // Validate discount percentage
    if (
      createCouponDto.discountPercent < 1 ||
      createCouponDto.discountPercent > 90
    ) {
      throw new BadRequestException(
        'Discount percent must be between 1 and 90',
      );
    }

    // Validate expiration date is in the future
    const now = new Date();
    if (createCouponDto.expiresAt <= now) {
      throw new BadRequestException(
        'Expiration date must be in the future',
      );
    }

    // Check if code already exists (case-insensitive)
    const normalizedCode = createCouponDto.code.toUpperCase();
    const existingCoupon = await this.couponRepository.findOne({
      where: { code: normalizedCode },
    });

    if (existingCoupon) {
      throw new ConflictException(
        `Coupon with code "${normalizedCode}" already exists`,
      );
    }

    // Create and save coupon
    const coupon = this.couponRepository.create({
      ...createCouponDto,
      code: normalizedCode,
      isActive: true,
    });

    return this.couponRepository.save(coupon);
  }

  /**
   * Get all coupons (admin only)
   *
   * @return Array of all coupons with latest updated first
   */
  async findAll(): Promise<Coupon[]> {
    return this.couponRepository.find({
      order: { updatedAt: 'DESC' },
    });
  }

  /**
   * Get a single coupon by ID
   *
   * @param id - Coupon ID
   * @return Coupon details
   * @throws NotFoundException if coupon not found
   */
  async findById(id: string): Promise<Coupon> {
    const coupon = await this.couponRepository.findOne({
      where: { id },
    });

    if (!coupon) {
      throw new NotFoundException(`Coupon with ID ${id} not found`);
    }

    return coupon;
  }

  /**
   * Get coupon by code
   * Useful for validating coupons during checkout
   *
   * @param code - Coupon code (case-insensitive)
   * @return Coupon details or null if not found
   */
  async findByCode(code: string): Promise<Coupon | null> {
    const normalizedCode = code.toUpperCase();
    return this.couponRepository.findOne({
      where: { code: normalizedCode },
    });
  }

  /**
   * Update a coupon
   *
   * Business Rules:
   * - Cannot activate an expired coupon
   * - discountPercent must stay between 1-90
   *
   * @param id - Coupon ID
   * @param updateCouponDto - Data to update
   * @return Updated coupon
   * @throws NotFoundException if coupon not found
   * @throws BadRequestException if validation fails
   */
  async update(id: string, updateCouponDto: UpdateCouponDto): Promise<Coupon> {
    const coupon = await this.findById(id);

    // Validate discount percentage if provided
    if (updateCouponDto.discountPercent !== undefined) {
      if (
        updateCouponDto.discountPercent < 1 ||
        updateCouponDto.discountPercent > 90
      ) {
        throw new BadRequestException(
          'Discount percent must be between 1 and 90',
        );
      }
      coupon.discountPercent = updateCouponDto.discountPercent;
    }

    // Validate expiration date if provided
    if (updateCouponDto.expiresAt !== undefined) {
      const now = new Date();
      if (updateCouponDto.expiresAt <= now) {
        throw new BadRequestException(
          'Expiration date must be in the future',
        );
      }
      coupon.expiresAt = updateCouponDto.expiresAt;
    }

    // Validate activation logic
    if (updateCouponDto.isActive !== undefined) {
      // Check if trying to activate an expired coupon
      if (updateCouponDto.isActive === true) {
        const now = new Date();
        if (coupon.expiresAt <= now) {
          throw new BadRequestException(
            'Cannot activate an expired coupon. Please update the expiration date first.',
          );
        }
      }
      coupon.isActive = updateCouponDto.isActive;
    }

    return this.couponRepository.save(coupon);
  }

  /**
   * Activate a coupon
   * Wrapper method for easier activation endpoint
   *
   * @param id - Coupon ID
   * @param activateDto - isActive boolean
   * @return Updated coupon
   */
  async activate(id: string, activateDto: ActivateCouponDto): Promise<Coupon> {
    return this.update(id, { isActive: activateDto.isActive });
  }

  /**
   * Delete a coupon (soft delete pattern recommended for production)
   * Currently implements hard delete
   *
   * @param id - Coupon ID
   * @return Success message
   * @throws NotFoundException if coupon not found
   */
  async delete(id: string): Promise<{ message: string }> {
    const coupon = await this.findById(id);
    await this.couponRepository.delete(id);
    return { message: `Coupon "${coupon.code}" deleted successfully` };
  }

  /**
   * Check if a coupon is valid and active
   * Useful for validation during checkout
   *
   * @param code - Coupon code
   * @return Boolean indicating validity
   */
  async isValidCoupon(code: string): Promise<boolean> {
    const coupon = await this.findByCode(code);

    if (!coupon) {
      return false;
    }

    // Check if active
    if (!coupon.isActive) {
      return false;
    }

    // Check if expired
    const now = new Date();
    if (coupon.expiresAt <= now) {
      return false;
    }

    return true;
  }

  /**
   * Get coupon discount value
   * Useful for calculating discount amount
   *
   * @param code - Coupon code
   * @param originalPrice - Original price before discount
   * @return Discount amount (null if coupon invalid)
   */
  async getDiscountAmount(
    code: string,
    originalPrice: number,
  ): Promise<number | null> {
    const isValid = await this.isValidCoupon(code);

    if (!isValid) {
      return null;
    }

    const coupon = await this.findByCode(code);
    return (originalPrice * coupon.discountPercent) / 100;
  }
}
