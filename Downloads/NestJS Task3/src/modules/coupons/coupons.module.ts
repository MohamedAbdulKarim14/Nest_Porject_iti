import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Coupon } from './entities/coupon.entity';
import { CouponsController } from './controllers/coupons.controller';
import { CouponsService } from './services/coupons.service';

/**
 * CouponsModule
 *
 * Responsible for:
 * - Creating and managing discount coupons
 * - Validating coupon codes and discount percentages
 * - Enforcing business rules (expiration, activation, uniqueness)
 * - Providing coupon validation for checkout process
 *
 * Exports:
 * - CouponsService (for use in orders, checkout, etc.)
 */
@Module({
  imports: [TypeOrmModule.forFeature([Coupon])],
  controllers: [CouponsController],
  providers: [CouponsService],
  exports: [CouponsService],
})
export class CouponsModule {}
