# 🚀 NestJS Reviews & Coupons API

A production-ready NestJS application implementing two complete modules: **Reviews** and **Coupons**, following clean architecture and best practices.

## ✨ Features

### 🌟 Reviews Module
- ✅ Customers can create, read, update, and delete reviews
- ✅ Prevent duplicate reviews (one review per user per product)
- ✅ Rating validation (1-5 stars)
- ✅ Public review listing by product
- ✅ Owner-only update/delete (admin override)
- ✅ Full text search support (comments)

### 🎫 Coupons Module
- ✅ Admin-only coupon management
- ✅ Unique coupon codes
- ✅ Discount percentage validation (1-90%)
- ✅ Automatic expiration checking
- ✅ Prevent activation of expired coupons
- ✅ Active/inactive toggle
- ✅ Coupon validation helper methods

### 🔐 Security
- ✅ JWT-based authentication
- ✅ Role-based access control (RBAC)
- ✅ Request validation with class-validator
- ✅ Input sanitization
- ✅ Error handling with meaningful messages

### 📊 Database
- ✅ TypeORM with PostgreSQL
- ✅ Auto-increment migration support
- ✅ Proper relationships (One-to-Many, Many-to-One)
- ✅ Cascading deletes
- ✅ Timestamps (createdAt, updatedAt)

---

## 📋 Prerequisites

- **Node.js**: >= 16.x
- **npm**: >= 8.x
- **PostgreSQL**: >= 12.x
- **Postman** (for testing API) - Optional

---

## 🛠️ Installation

### 1. Clone/Setup Project
```bash
cd NestJS Task3
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment
```bash
# Copy example to .env
cp .env.example .env

# Edit .env with your database credentials
# DB_HOST=localhost
# DB_PORT=5432
# DB_USERNAME=postgres
# DB_PASSWORD=postgres
# DB_NAME=nestjs_db
```

### 4. Create Database
```bash
# Using psql
psql -U postgres -c "CREATE DATABASE nestjs_db;"

# Or using your preferred PostgreSQL client
```

### 5. Start Application
```bash
# Development with hot-reload
npm run start:dev

# Production build
npm run build
npm run start:prod
```

### ✅ Success!
```
✅ Application is running on: http://localhost:3000/api/v1
```

---

## 🧪 Testing

### Generate Sample Data
```sql
-- Insert users
INSERT INTO users (id, email, username, password, role, "createdAt", "updatedAt") 
VALUES 
  ('550e8400-e29b-41d4-a716-446655440001', 'customer@example.com', 'john_doe', 'hashed_password', 'customer', NOW(), NOW()),
  ('550e8400-e29b-41d4-a716-446655440002', 'admin@example.com', 'admin_user', 'hashed_password', 'admin', NOW(), NOW());

-- Insert products
INSERT INTO products (id, name, description, price, stock, "createdAt", "updatedAt")
VALUES
  ('660e8400-e29b-41d4-a716-446655440001', 'Laptop', 'High-performance laptop', 999.99, 100, NOW(), NOW()),
  ('660e8400-e29b-41d4-a716-446655440002', 'Mouse', 'Wireless mouse', 29.99, 500, NOW(), NOW());
```

### Test API Endpoints
See [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for all endpoints and example requests.

---

## 📁 Project Structure

```
NestJS Task3/
├── src/
│   ├── modules/
│   │   ├── reviews/
│   │   │   ├── controllers/
│   │   │   │   └── reviews.controller.ts       # REST endpoints
│   │   │   ├── services/
│   │   │   │   └── reviews.service.ts          # Business logic
│   │   │   ├── entities/
│   │   │   │   └── review.entity.ts            # TypeORM entity
│   │   │   ├── dto/
│   │   │   │   └── create-review.dto.ts        # DTO with validation
│   │   │   └── reviews.module.ts               # Module configuration
│   │   │
│   │   ├── coupons/
│   │   │   ├── controllers/
│   │   │   │   └── coupons.controller.ts
│   │   │   ├── services/
│   │   │   │   └── coupons.service.ts
│   │   │   ├── entities/
│   │   │   │   └── coupon.entity.ts
│   │   │   ├── dto/
│   │   │   │   └── create-coupon.dto.ts
│   │   │   └── coupons.module.ts
│   │   │
│   │   ├── users/
│   │   │   └── entities/
│   │   │       └── user.entity.ts              # User entity
│   │   │
│   │   └── products/
│   │       └── entities/
│   │           └── product.entity.ts           # Product entity
│   │
│   ├── common/
│   │   ├── guards/
│   │   │   ├── jwt-auth.guard.ts               # JWT authentication
│   │   │   └── roles.guard.ts                  # Role-based authorization
│   │   └── decorators/
│   │       ├── get-user.decorator.ts           # @GetUser() extracts JWT user
│   │       └── roles.decorator.ts              # @Roles() decorator
│   │
│   ├── auth/
│   │   └── jwt.strategy.ts                     # Passport JWT strategy
│   │
│   ├── database/
│   │   └── data-source.ts                      # TypeORM connection
│   │
│   ├── app.module.ts                           # Root application module
│   └── main.ts                                 # Application entry point
│
├── package.json
├── tsconfig.json
├── .env.example
├── .env                                        # Local environment (not in git)
├── .gitignore
├── API_DOCUMENTATION.md                        # Full API docs
└── README.md                                   # This file
```

---

## 📖 Architecture Overview

### Clean Architecture Principles
- **Separation of Concerns**: Controllers, Services, Entities are separate
- **Dependency Injection**: Using NestJS built-in DI container
- **DTOs**: Request/response validation layer
- **Guards & Decorators**: Reusable authentication/authorization logic
- **Repository Pattern**: Data access through TypeORM

### Data Flow

```
HTTP Request
    ↓
Controller (receives & validates)
    ↓
Guard (authentication & authorization)
    ↓
Decorator (@GetUser extracts user)
    ↓
Service (business logic)
    ↓
TypeORM Repository (database access)
    ↓
Database (PostgreSQL)
    ↓
Response (JSON)
```

---

## 🔑 Key Features & Business Logic

### Reviews Module

#### Unique User-Product Review Constraint
```typescript
@Unique(['userId', 'productId'])
export class Review { ... }
```
- **What**: One user can only review a product once
- **Why**: Prevents duplicate/spam reviews
- **Implementation**: Database constraint + Service validation

#### Access Control for Review Deletion
```typescript
// Only review owner can delete
if (review.userId !== userId && userRole !== UserRole.ADMIN) {
  throw new ForbiddenException('You can only delete your own reviews');
}
```

#### Rating Validation
```typescript
@IsInt()
@Min(1)
@Max(5)
rating: number;
```
- **Enforcement**: At DTO level + service level
- **Database**: INT constraint

### Coupons Module

#### Discount Percentage Validation
```typescript
if (discountPercent < 1 || discountPercent > 90) {
  throw new BadRequestException('Discount must be 1-90%');
}
```

#### Expiration Logic
```typescript
// Cannot activate expired coupon
if (coupon.expiresAt <= now && activating) {
  throw new BadRequestException(
    'Cannot activate an expired coupon'
  );
}
```

#### Unique Code Constraint
```typescript
@Column({ type: 'varchar', length: 50, unique: true })
code: string;
```
- **Case Handling**: Normalized to uppercase in service
- **Prevention**: Before insert validation

---

## 🛡️ Security Features

### Authentication
- **JWT Strategy**: Uses `passport-jwt`
- **Token Extraction**: Bearer token from Authorization header
- **Payload Structure**:
  ```json
  {
    "sub": "user-id",
    "email": "user@example.com",
    "username": "john_doe",
    "role": "customer"
  }
  ```

### Authorization
- **Role-Based Access Control**: Customer vs Admin roles
- **Endpoint Protection**:
  ```typescript
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  public async adminEndpoint() { ... }
  ```

### Input Validation
- **Global ValidationPipe**: Whitelist & forbid unknown properties
- **DTO Validators**: Using `class-validator`
- **Custom Validation**: Business logic in services

---

## 📊 Database Schema

### Users Table
| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PRIMARY KEY |
| email | VARCHAR(255) | UNIQUE |
| username | VARCHAR(255) | - |
| password | VARCHAR(500) | - |
| role | ENUM | customer \| admin |
| createdAt | TIMESTAMP | DEFAULT NOW() |
| updatedAt | TIMESTAMP | DEFAULT NOW() |

### Products Table
| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PRIMARY KEY |
| name | VARCHAR(255) | UNIQUE |
| description | TEXT | - |
| price | DECIMAL(10,2) | - |
| stock | INT | - |
| createdAt | TIMESTAMP | - |
| updatedAt | TIMESTAMP | - |

### Reviews Table
| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PRIMARY KEY |
| rating | INT | 1-5 |
| comment | TEXT | - |
| userId | UUID | FK → users(id) |
| productId | UUID | FK → products(id) |
| createdAt | TIMESTAMP | - |
| updatedAt | TIMESTAMP | - |
| **UNIQUE** | - | (userId, productId) |

### Coupons Table
| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PRIMARY KEY |
| code | VARCHAR(50) | UNIQUE |
| discountPercent | INT | 1-90 |
| expiresAt | TIMESTAMP | - |
| isActive | BOOLEAN | DEFAULT true |
| createdAt | TIMESTAMP | - |
| updatedAt | TIMESTAMP | - |

---

## 🚀 API Endpoints

### Reviews Endpoints

| Method | Endpoint | Auth | Role | Description |
|--------|----------|------|------|-------------|
| POST | `/reviews` | ✅ | customer | Create review |
| GET | `/reviews/product/:productId` | ❌ | - | Get product reviews |
| GET | `/reviews/:id` | ❌ | - | Get single review |
| GET | `/reviews/user/:userId` | ❌ | - | Get user reviews |
| PATCH | `/reviews/:id` | ✅ | owner | Update review |
| DELETE | `/reviews/:id` | ✅ | owner/admin | Delete review |

### Coupons Endpoints

| Method | Endpoint | Auth | Role | Description |
|--------|----------|------|------|-------------|
| POST | `/coupons` | ✅ | admin | Create coupon |
| GET | `/coupons` | ✅ | admin | List all coupons |
| GET | `/coupons/:id` | ✅ | admin | Get coupon |
| GET | `/coupons/code/:code` | ✅ | admin | Get by code |
| PATCH | `/coupons/:id` | ✅ | admin | Update coupon |
| PATCH | `/coupons/:id/activate` | ✅ | admin | Activate/deactivate |
| DELETE | `/coupons/:id` | ✅ | admin | Delete coupon |

---

## 🧩 Using DTOs

### Review DTOs
```typescript
// Creating a review
const createReviewDto: CreateReviewDto = {
  rating: 5,
  comment: "Great product!",
  productId: "product-uuid"
};

// Updating
const updateReviewDto: UpdateReviewDto = {
  rating: 4,
  comment: "Updated review"
};
```

### Coupon DTOs
```typescript
// Creating a coupon
const createCouponDto: CreateCouponDto = {
  code: "SUMMER20",
  discountPercent: 20,
  expiresAt: new Date("2024-08-31")
};

// Updating
const updateCouponDto: UpdateCouponDto = {
  discountPercent: 25
};

// Activating
const activateDto: ActivateCouponDto = {
  isActive: true
};
```

---

## 🔧 Development Commands

```bash
# Start development server with hot-reload
npm run start:dev

# Build for production
npm run build

# Start production build
npm run start:prod

# Run tests
npm run test

# Run tests with coverage
npm run test:cov

# Lint code
npm run lint

# Format code
npm run format

# Generate TypeORM migration
npm run migration:generate -- -n MigrationName

# Run migrations
npm run migration:run

# Revert last migration
npm run migration:revert
```

---

## 🐛 Error Handling

### Common Errors & Resolution

#### 409 Conflict - Duplicate Review
```json
{
  "statusCode": 409,
  "message": "You have already reviewed this product..."
}
```
**Solution**: Delete existing review or update it

#### 400 Bad Request - Invalid Rating
```json
{
  "statusCode": 400,
  "message": "Rating must be between 1 and 5"
}
```
**Solution**: Provide rating value between 1 and 5

#### 403 Forbidden - Insufficient Permissions
```json
{
  "statusCode": 403,
  "message": "Access denied. Required roles: admin..."
}
```
**Solution**: Use admin account or own resource

#### 404 Not Found
```json
{
  "statusCode": 404,
  "message": "Review with ID ... not found"
}
```
**Solution**: Verify the ID is correct

---

## 📚 Additional Resources

- [NestJS Documentation](https://docs.nestjs.com)
- [TypeORM Documentation](https://typeorm.io)
- [Passport.js Authentication](https://www.passportjs.org/docs/authenticate/)
- [class-validator](https://github.com/typestack/class-validator)
- [API Documentation](./API_DOCUMENTATION.md)

---

## 📝 Best Practices Implemented

✅ **Clean Code**
- Single responsibility principle
- Clear naming conventions
- Comprehensive comments

✅ **Security**
- Input validation at multiple levels
- Role-based access control
- JWT authentication

✅ **Error Handling**
- Specific HTTP status codes
- Meaningful error messages
- Proper exception types

✅ **Database**
- Proper relationships
- Constraints at DB level
- Cascading operations

✅ **Testing-Ready**
- Dependency injection
- Modular structure
- Easily mockable services

---

## 📄 License

MIT

---

## 👤 Author

Your Name

---

## ❓ Support

For issues or questions:
1. Check [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)
2. Review error messages carefully
3. Verify database connection
4. Check environment variables in `.env`

---

**Happy Coding! 🚀**
