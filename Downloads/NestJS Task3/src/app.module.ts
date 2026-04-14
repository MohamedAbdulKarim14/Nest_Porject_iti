import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { APP_FILTER } from '@nestjs/core';
import { ReviewsModule } from '@modules/reviews/reviews.module';
import { CouponsModule } from '@modules/coupons/coupons.module';
import { User } from '@modules/users/entities/user.entity';
import { Product } from '@modules/products/entities/product.entity';
import { Review } from '@modules/reviews/entities/review.entity';
import { Coupon } from '@modules/coupons/entities/coupon.entity';
import { JwtStrategy } from './auth/jwt.strategy';
import { GlobalExceptionFilter } from '@common/filters/global-exception.filter';

/**
 * AppModule - Root module for the NestJS application
 *
 * Configuration:
 * - Database: PostgreSQL via TypeORM
 * - Authentication: JWT with Passport
 * - Modules: Reviews, Coupons, Users
 */
@Module({
  imports: [
    // Load environment variables
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    // TypeORM Database Configuration
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get('DB_HOST') || 'localhost',
        port: configService.get('DB_PORT') || 5432,
        username: configService.get('DB_USERNAME') || 'postgres',
        password: configService.get('DB_PASSWORD') || 'postgres',
        database: configService.get('DB_NAME') || 'nestjs_db',
        entities: [User, Product, Review, Coupon],
        synchronize: configService.get('NODE_ENV') !== 'production',
        logging: false,
      }),
    }),

    // Passport for authentication
    PassportModule.register({ defaultStrategy: 'jwt' }),

    // JWT Configuration
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        secret: configService.get('JWT_SECRET') || 'your-secret-key',
        signOptions: {
          expiresIn: configService.get('JWT_EXPIRATION') || '24h',
        },
      }),
    }),

    // Feature Modules
    ReviewsModule,
    CouponsModule,
  ],
  providers: [
    JwtStrategy,
    {
      provide: APP_FILTER,
      useClass: GlobalExceptionFilter,
    },
  ],
})
export class AppModule {}
