# 🚀 Quick Reference Guide

## ⚡ Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Configure .env
cp .env.example .env
# Edit .env with your database credentials

# 3. Create database
psql -U postgres -c "CREATE DATABASE nestjs_db;"

# 4. Start server
npm run start:dev

# 5. Access API
http://localhost:3000/api/v1
```

---

## 📁 Key Files

| File | Purpose |
|------|---------|
| `src/app.module.ts` | Root module, configuration |
| `src/modules/reviews/` | Review module (create, read, update, delete) |
| `src/modules/coupons/` | Coupon module (admin only) |
| `src/common/guards/` | JWT & Role-based guards |
| `src/auth/jwt.strategy.ts` | JWT authentication strategy |
| `.env` | Environment variables (DO NOT COMMIT) |
| `package.json` | Dependencies & scripts |
| `API_DOCUMENTATION.md` | Full API reference |

---

## 🔗 Core Endpoints

### Reviews (Public/Authenticated)

| Endpoint | Method | Auth | Description |
|----------|--------|------|-------------|
| `/reviews` | POST | ✅ | Create review |
| `/reviews` | GET | ❌ | List reviews |
| `/reviews/:id` | GET | ❌ | Get review |
| `/reviews/product/:productId` | GET | ❌ | Get by product |
| `/reviews/user/:userId` | GET | ❌ | Get by user |
| `/reviews/:id` | PATCH | ✅ | Update review |
| `/reviews/:id` | DELETE | ✅ | Delete review |

### Coupons (Admin Only)

| Endpoint | Method | Auth | Description |
|----------|--------|------|-------------|
| `/coupons` | POST | ✅ | Create coupon |
| `/coupons` | GET | ✅ | List all |
| `/coupons/:id` | GET | ✅ | Get by ID |
| `/coupons/code/:code` | GET | ✅ | Get by code |
| `/coupons/:id` | PATCH | ✅ | Update |
| `/coupons/:id/activate` | PATCH | ✅ | Activate/Deactivate |
| `/coupons/:id` | DELETE | ✅ | Delete |

---

## 🔐 Authentication

### Request Format
```
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

### JWT Payload Example
```json
{
  "sub": "user-id-uuid",
  "email": "user@example.com",
  "username": "john_doe",
  "role": "customer"  // or "admin"
}
```

### Test Token (jwt.io)
1. Go to [jwt.io](https://jwt.io)
2. Create payload with your user data
3. Use `JWT_SECRET` from `.env` as key
4. Copy token and use in Authorization header

---

## 📊 Data Models

### User (Roles)
```typescript
{
  id: string (UUID)
  email: string
  username: string
  role: "customer" | "admin"
  createdAt: Date
  updatedAt: Date
}
```

### Review
```typescript
{
  id: string (UUID)
  rating: number (1-5) ⭐
  comment: string
  userId: string (FK)
  productId: string (FK)
  createdAt: Date
  updatedAt: Date
}
```

### Coupon
```typescript
{
  id: string (UUID)
  code: string (unique, e.g., "SUMMER20")
  discountPercent: number (1-90)%
  expiresAt: Date
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}
```

### Product
```typescript
{
  id: string (UUID)
  name: string
  description: string
  price: number
  stock: number
  createdAt: Date
  updatedAt: Date
}
```

---

## 🧪 Example Requests

### Create Review
```bash
curl -X POST http://localhost:3000/api/v1/reviews \
  -H "Authorization: Bearer your_token" \
  -H "Content-Type: application/json" \
  -d '{
    "rating": 5,
    "comment": "Excellent!",
    "productId": "550e8400-e29b-41d4-a716-446655440000"
  }'
```

### Get Reviews by Product
```bash
curl http://localhost:3000/api/v1/reviews/product/550e8400-e29b-41d4-a716-446655440000
```

### Create Coupon (Admin)
```bash
curl -X POST http://localhost:3000/api/v1/coupons \
  -H "Authorization: Bearer admin_token" \
  -H "Content-Type: application/json" \
  -d '{
    "code": "SUMMER20",
    "discountPercent": 20,
    "expiresAt": "2024-08-31T23:59:59Z"
  }'
```

### Delete Review
```bash
curl -X DELETE http://localhost:3000/api/v1/reviews/review_id \
  -H "Authorization: Bearer your_token"
```

---

## 📏 Validation Rules

### Review
- **rating**: Integer 1-5 (required)
- **comment**: String (optional)
- **productId**: UUID (required)
- **Constraint**: One review per user per product

### Coupon
- **code**: String, unique, 3-50 chars (required)
- **discountPercent**: Integer 1-90 (required)
- **expiresAt**: Future date (required)
- **Constraint**: Cannot activate expired coupon

---

## 🛠️ Development Commands

```bash
# Start dev server (hot reload)
npm run start:dev

# Build for production
npm run build

# Run production server
npm run start:prod

# Test
npm run test

# Linting
npm run lint

# Format code
npm run format

# Database migrations
npm run migration:generate -- -n MigrationName
npm run migration:run
npm run migration:revert
```

---

## 🔍 Common Errors

| Error | Cause | Solution |
|-------|-------|----------|
| 401 Unauthorized | Missing/invalid JWT token | Add valid token in Authorization header |
| 403 Forbidden | Insufficient permissions | Use admin token or verify user rights |
| 409 Conflict | Duplicate review/coupon code | Delete existing or use different code |
| 400 Bad Request | Invalid input data | Check validation rules |
| 404 Not Found | Resource not found | Verify ID/UUID is correct |
| 500 Internal Error | Server error | Check server logs |

---

## 🗄️ Database Commands

```bash
# Connect to database
psql -U postgres -d nestjs_db

# In psql shell:
\dt                    # List all tables
\d reviews             # Describe table structure
SELECT COUNT(*) FROM reviews;  # Count rows
SELECT * FROM reviews LIMIT 10;  # View data
```

---

## 🚀 Deployment Checklist

- [ ] Set `NODE_ENV=production` in `.env`
- [ ] Use strong `JWT_SECRET`
- [ ] Set longer `JWT_EXPIRATION`
- [ ] Use production PostgreSQL instance
- [ ] Enable CORS properly
- [ ] Setup logging service
- [ ] Use environment-specific config
- [ ] Run tests
- [ ] Build: `npm run build`
- [ ] Run production: `npm run start:prod`

---

## 📦 Project Structure

```
src/
├── modules/           # Feature modules
│   ├── reviews/      # Review CRUD
│   ├── coupons/      # Coupon management
│   ├── users/        # User entities
│   └── products/     # Product entities
├── common/           # Shared utilities
│   ├── guards/       # Auth guards
│   ├── decorators/   # Custom decorators
│   └── filters/      # Exception filters
├── auth/             # Authentication
├── database/         # DB configuration
├── app.module.ts     # Root module
└── main.ts           # Entry point
```

---

## 🔑 Import Path Aliases

```typescript
// Instead of:
import { JwtAuthGuard } from '../../../common/guards/jwt-auth.guard';

// Use:
import { JwtAuthGuard } from '@common/guards/jwt-auth.guard';

// Available aliases:
@modules/*   → src/modules/
@common/*    → src/common/
@config/*    → src/config/
@utils/*     → src/utils/
@database/*  → src/database/
```

---

## 📚 Resources

- 📖 [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) - Full endpoints
- 📖 [README.md](./README.md) - Project overview
- 📖 [SETUP_GUIDE.md](./SETUP_GUIDE.md) - Setup instructions
- 🔗 [NestJS Docs](https://docs.nestjs.com)
- 🔗 [TypeORM Docs](https://typeorm.io)
- 🔗 [Postman Collection](./postman-collection.json)

---

## 💡 Tips & Tricks

1. **Hot Reload**: Running `npm run start:dev` automatically reloads on file changes
2. **Postman**: Import `postman-collection.json` for quick API testing
3. **DTOs**: Always create DTOs for validation and documentation
4. **Guards**: Use `@UseGuards()` for authentication/authorization
5. **Decorators**: Create reusable custom decorators like `@GetUser()`
6. **Services**: Keep business logic in services, not controllers
7. **Error Handling**: Use specific HTTP exceptions for better error responses
8. **Logging**: Use NestJS Logger for debugging
9. **Testing**: Write unit tests for services and e2e tests for controllers
10. **Database**: Use migrations for schema changes

---

**Last Updated**: 2024-01-15  
**Version**: 1.0.0  
**Status**: Production Ready ✅
