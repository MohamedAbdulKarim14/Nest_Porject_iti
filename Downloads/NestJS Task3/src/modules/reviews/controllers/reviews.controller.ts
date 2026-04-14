import {
  Controller,
  Post,
  Get,
  Delete,
  Patch,
  Body,
  Param,
  UseGuards,
  HttpCode,
  HttpStatus,
  ValidationPipe,
} from '@nestjs/common';
import { ReviewsService } from '../services/reviews.service';
import { CreateReviewDto, UpdateReviewDto } from '../dto/create-review.dto';
import { JwtAuthGuard } from '@common/guards/jwt-auth.guard';
import { RolesGuard } from '@common/guards/roles.guard';
import { GetUser } from '@common/decorators/get-user.decorator';
import { Roles } from '@common/decorators/roles.decorator';
import { User, UserRole } from '@modules/users/entities/user.entity';

/**
 * ReviewsController - Handles all review-related HTTP requests
 *
 * Endpoints:
 * - POST /reviews - Create review (customer)
 * - GET /reviews/product/:productId - Get reviews for product (public)
 * - GET /reviews/:id - Get single review (public)
 * - PATCH /reviews/:id - Update review (owner only)
 * - DELETE /reviews/:id - Delete review (owner or admin)
 * - GET /reviews/user/:userId - Get user's reviews (public)
 */
@Controller('reviews')
export class ReviewsController {
  constructor(private readonly reviewsService: ReviewsService) {}

  /**
   * POST /reviews
   * Create a new review
   * Access: Customers only (JWT required)
   *
   * @param createReviewDto - Review data (rating, comment, productId)
   * @param user - Current user (from JWT token)
   * @returns Created review
   */
  @Post()
  @UseGuards(JwtAuthGuard)
  @HttpCode(HttpStatus.CREATED)
  async createReview(
    @Body(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
    createReviewDto: CreateReviewDto,
    @GetUser() user: User,
  ) {
    return this.reviewsService.create(createReviewDto, user.id);
  }

  /**
   * GET /reviews/product/:productId
   * Get all reviews for a specific product
   * Access: Public
   *
   * @param productId - UUID of the product
   * @returns Array of reviews sorted by newest first
   */
  @Get('product/:productId')
  @HttpCode(HttpStatus.OK)
  async getReviewsByProduct(@Param('productId') productId: string) {
    return this.reviewsService.getReviewsByProduct(productId);
  }

  /**
   * GET /reviews/:id
   * Get a single review by ID
   * Access: Public
   *
   * @param id - Review ID
   * @returns Review details
   */
  @Get(':id')
  @HttpCode(HttpStatus.OK)
  async getReviewById(@Param('id') id: string) {
    return this.reviewsService.getReviewById(id);
  }

  /**
   * GET /reviews/user/:userId
   * Get all reviews by a specific user
   * Access: Public
   *
   * @param userId - UUID of the user
   * @returns Array of user's reviews
   */
  @Get('/user/:userId')
  @HttpCode(HttpStatus.OK)
  async getReviewsByUser(@Param('userId') userId: string) {
    return this.reviewsService.getReviewsByUser(userId);
  }

  /**
   * PATCH /reviews/:id
   * Update a review (owner only)
   * Access: Authenticated users (owner of review)
   *
   * @param id - Review ID
   * @param updateReviewDto - Fields to update
   * @param user - Current user (from JWT token)
   * @returns Updated review
   */
  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @HttpCode(HttpStatus.OK)
  async updateReview(
    @Param('id') id: string,
    @Body(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
    updateReviewDto: UpdateReviewDto,
    @GetUser() user: User,
  ) {
    return this.reviewsService.update(id, updateReviewDto, user.id);
  }

  /**
   * DELETE /reviews/:id
   * Delete a review
   * Access: Review owner or admin
   *
   * Business Rules:
   * - Review owner can always delete their own review
   * - Admin can delete any review
   *
   * @param id - Review ID
   * @param user - Current user (from JWT token)
   * @returns Success message
   */
  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @HttpCode(HttpStatus.OK)
  async deleteReview(
    @Param('id') id: string,
    @GetUser() user: User,
  ) {
    return this.reviewsService.delete(id, user.id, user.role);
  }
}
