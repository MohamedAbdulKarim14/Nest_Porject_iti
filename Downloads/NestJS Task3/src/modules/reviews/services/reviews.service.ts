import {
  Injectable,
  ConflictException,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Review } from './entities/review.entity';
import { CreateReviewDto, UpdateReviewDto } from './dto/create-review.dto';
import { User, UserRole } from '@modules/users/entities/user.entity';

/**
 * ReviewsService - Business logic for review management
 *
 * Key Features:
 * - Prevents duplicate reviews from same user for same product
 * - Enforces proper access control (owner or admin can delete)
 * - Retrieves reviews per product
 */
@Injectable()
export class ReviewsService {
  constructor(
    @InjectRepository(Review)
    private readonly reviewRepository: Repository<Review>,
  ) {}

  /**
   * Create a new review
   *
   * Business Rule: User cannot review the same product twice
   * @param createReviewDto - Review data
   * @param userId - ID of the user creating the review
   * @returns Created review
   * @throws ConflictException if user already reviewed this product
   * @throws BadRequestException if rating is invalid
   */
  async create(createReviewDto: CreateReviewDto, userId: string): Promise<Review> {
    // Validate rating values
    if (createReviewDto.rating < 1 || createReviewDto.rating > 5) {
      throw new BadRequestException('Rating must be between 1 and 5');
    }

    // Check if user already reviewed this product
    const existingReview = await this.reviewRepository.findOne({
      where: {
        userId,
        productId: createReviewDto.productId,
      },
    });

    if (existingReview) {
      throw new ConflictException(
        'You have already reviewed this product. Please update or delete your existing review.',
      );
    }

    // Create and save review
    const review = this.reviewRepository.create({
      ...createReviewDto,
      userId,
    });

    return this.reviewRepository.save(review);
  }

  /**
   * Get all reviews for a specific product
   * Public endpoint - no authentication required
   *
   * @param productId - ID of the product
   * @returns Array of reviews for the product
   */
  async getReviewsByProduct(productId: string): Promise<Review[]> {
    return this.reviewRepository.find({
      where: { productId },
      order: { createdAt: 'DESC' },
      relations: ['user', 'product'],
    });
  }

  /**
   * Get a single review by ID
   * @param id - Review ID
   * @returns Review detail
   * @throws NotFoundException if review not found
   */
  async getReviewById(id: string): Promise<Review> {
    const review = await this.reviewRepository.findOne({
      where: { id },
      relations: ['user', 'product'],
    });

    if (!review) {
      throw new NotFoundException(`Review with ID ${id} not found`);
    }

    return review;
  }

  /**
   * Update a review (owner only)
   * @param id - Review ID
   * @param updateReviewDto - Data to update
   * @param userId - ID of user making the request
   * @returns Updated review
   * @throws NotFoundException if review not found
   * @throws ForbiddenException if user is not the review owner
   */
  async update(
    id: string,
    updateReviewDto: UpdateReviewDto,
    userId: string,
  ): Promise<Review> {
    const review = await this.getReviewById(id);

    // Check ownership
    if (review.userId !== userId) {
      throw new ForbiddenException(
        'You can only update your own reviews',
      );
    }

    // Update fields
    if (updateReviewDto.rating !== undefined) {
      review.rating = updateReviewDto.rating;
    }
    if (updateReviewDto.comment !== undefined) {
      review.comment = updateReviewDto.comment;
    }

    return this.reviewRepository.save(review);
  }

  /**
   * Delete a review
   * Business Rule: Only review owner or admin can delete
   *
   * @param id - Review ID
   * @param userId - ID of user making the request
   * @param userRole - Role of user making the request
   * @throws NotFoundException if review not found
   * @throws ForbiddenException if user lacks permission
   */
  async delete(
    id: string,
    userId: string,
    userRole: UserRole,
  ): Promise<{ message: string }> {
    const review = await this.getReviewById(id);

    // Check authorization: owner or admin
    if (review.userId !== userId && userRole !== UserRole.ADMIN) {
      throw new ForbiddenException(
        'You can only delete your own reviews, or you must be an admin',
      );
    }

    await this.reviewRepository.delete(id);
    return { message: 'Review deleted successfully' };
  }

  /**
   * Get all reviews by a user
   * @param userId - ID of the user
   * @returns Array of user's reviews
   */
  async getReviewsByUser(userId: string): Promise<Review[]> {
    return this.reviewRepository.find({
      where: { userId },
      order: { createdAt: 'DESC' },
      relations: ['product'],
    });
  }
}
