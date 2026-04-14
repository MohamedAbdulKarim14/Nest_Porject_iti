import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Unique,
} from 'typeorm';

/**
 * Coupon Entity - Represents discount coupons in the system
 *
 * Constraints:
 * - Code must be unique
 * - discountPercent must be between 1 and 90
 * - expiresAt can be in past (handled by isActive flag for deactivation)
 */
@Entity('coupons')
@Unique(['code'])
export class Coupon {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 50, unique: true })
  code: string; // e.g., "SUMMER20", "WELCOME10"

  @Column({ type: 'int' })
  discountPercent: number; // 1–90

  @Column({ type: 'timestamp' })
  expiresAt: Date;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
