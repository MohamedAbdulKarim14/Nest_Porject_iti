import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Review } from './entities/review.entity';
import { ReviewsController } from './controllers/reviews.controller';
import { ReviewsService } from './services/reviews.service';

/**
 * ReviewsModule
 *
 * Responsible for:
 * - Creating, reading, updating, and deleting reviews
 * - Managing review relationships with users and products
 * - Enforcing business rules (no duplicate reviews, access control)
 *
 * Exports:
 * - ReviewsService (for use in other modules)
 */
@Module({
  imports: [TypeOrmModule.forFeature([Review])],
  controllers: [ReviewsController],
  providers: [ReviewsService],
  exports: [ReviewsService],
})
export class ReviewsModule {}
