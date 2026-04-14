import {
  Controller,
  Post,
  Get,
  Patch,
  Delete,
  Body,
  Param,
  UseGuards,
  HttpCode,
  HttpStatus,
  ValidationPipe,
} from '@nestjs/common';
import { CouponsService } from '../services/coupons.service';
import {
  CreateCouponDto,
  UpdateCouponDto,
  ActivateCouponDto,
} from '../dto/create-coupon.dto';
import { JwtAuthGuard } from '@common/guards/jwt-auth.guard';
import { RolesGuard } from '@common/guards/roles.guard';
import { Roles } from '@common/decorators/roles.decorator';
import { UserRole } from '@modules/users/entities/user.entity';

/**
 * CouponsController - Handles all coupon-related HTTP requests
 *
 * Access Control: All endpoints require JWT authentication + Admin role
 *
 * Endpoints:
 * - POST /coupons - Create coupon (admin)
 * - GET /coupons - List all coupons (admin)
 * - GET /coupons/:id - Get coupon detail (admin)
 * - GET /coupons/code/:code - Validate coupon (admin)
 * - PATCH /coupons/:id - Update coupon (admin)
 * - PATCH /coupons/:id/activate - Activate/deactivate coupon (admin)
 * - DELETE /coupons/:id - Delete coupon (admin)
 */
@Controller('coupons')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.ADMIN)
export class CouponsController {
  constructor(private readonly couponsService: CouponsService) {}

  /**
   * POST /coupons
   * Create a new coupon
   * Access: Admin only
   *
   * @param createCouponDto - Coupon data (code, discountPercent, expiresAt)
   * @returns Created coupon
   */
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(
    @Body(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
    createCouponDto: CreateCouponDto,
  ) {
    return this.couponsService.create(createCouponDto);
  }

  /**
   * GET /coupons
   * Get all coupons
   * Access: Admin only
   *
   * @returns Array of all coupons
   */
  @Get()
  @HttpCode(HttpStatus.OK)
  async findAll() {
    return this.couponsService.findAll();
  }

  /**
   * GET /coupons/:id
   * Get a specific coupon by ID
   * Access: Admin only
   *
   * @param id - Coupon ID
   * @returns Coupon details
   */
  @Get(':id')
  @HttpCode(HttpStatus.OK)
  async findById(@Param('id') id: string) {
    return this.couponsService.findById(id);
  }

  /**
   * GET /coupons/code/:code
   * Get coupon by code and validate it
   * Access: Admin only
   *
   * Useful for checking if a coupon exists and is valid
   *
   * @param code - Coupon code (e.g., "SUMMER20")
   * @returns Coupon details or error if not found
   */
  @Get('code/:code')
  @HttpCode(HttpStatus.OK)
  async findByCode(@Param('code') code: string) {
    const coupon = await this.couponsService.findByCode(code);
    if (!coupon) {
      throw new Error(`Coupon with code "${code}" not found`);
    }
    return coupon;
  }

  /**
   * PATCH /coupons/:id
   * Update a coupon
   * Access: Admin only
   *
   * Can update:
   * - discountPercent (1-90)
   * - expiresAt (future date)
   * - isActive (but cannot activate expired coupon)
   *
   * @param id - Coupon ID
   * @param updateCouponDto - Fields to update
   * @returns Updated coupon
   */
  @Patch(':id')
  @HttpCode(HttpStatus.OK)
  async update(
    @Param('id') id: string,
    @Body(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
    updateCouponDto: UpdateCouponDto,
  ) {
    return this.couponsService.update(id, updateCouponDto);
  }

  /**
   * PATCH /coupons/:id/activate
   * Activate or deactivate a coupon
   * Access: Admin only
   *
   * Business Rule:
   * - Cannot activate an expired coupon
   *
   * @param id - Coupon ID
   * @param activateDto - { isActive: boolean }
   * @returns Updated coupon
   */
  @Patch(':id/activate')
  @HttpCode(HttpStatus.OK)
  async activate(
    @Param('id') id: string,
    @Body(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
    activateDto: ActivateCouponDto,
  ) {
    return this.couponsService.activate(id, activateDto);
  }

  /**
   * DELETE /coupons/:id
   * Delete a coupon
   * Access: Admin only
   *
   * @param id - Coupon ID
   * @returns Success message
   */
  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  async delete(@Param('id') id: string) {
    return this.couponsService.delete(id);
  }
}
