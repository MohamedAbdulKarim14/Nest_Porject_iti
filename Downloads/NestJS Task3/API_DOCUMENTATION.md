# 📚 API Documentation & Example Requests

## Base URL
```
http://localhost:3000/api/v1
```

---

## 🔐 Authentication

### JWT Token Generation
When logging in, you'll receive a JWT token. Include it in requests as:
```
Authorization: Bearer <your-jwt-token>
```

### Sample JWT Payload
```json
{
  "sub": "user-uuid",
  "email": "user@example.com",
  "username": "johndoe",
  "role": "customer"
}
```

Admin users have `"role": "admin"`

---

## ⭐ REVIEWS MODULE

### 1️⃣ Create Review
**POST** `/reviews`
- **Auth**: Required (JWT)
- **Role**: Customer/User
- **Description**: Create a review for a product

**Request Body:**
```json
{
  "rating": 5,
  "comment": "Great product! Highly recommended.",
  "productId": "550e8400-e29b-41d4-a716-446655440000"
}
```

**Response (201 Created):**
```json
{
  "id": "660e8400-e29b-41d4-a716-446655440001",
  "rating": 5,
  "comment": "Great product! Highly recommended.",
  "userId": "user-uuid",
  "productId": "550e8400-e29b-41d4-a716-446655440000",
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z"
}
```

**Error Responses:**
```json
// 409 Conflict - User already reviewed this product
{
  "statusCode": 409,
  "message": "You have already reviewed this product. Please update or delete your existing review.",
  "error": "Conflict"
}

// 400 Bad Request - Invalid rating
{
  "statusCode": 400,
  "message": "Rating must be between 1 and 5",
  "error": "Bad Request"
}
```

**Curl Example:**
```bash
curl -X POST http://localhost:3000/api/v1/reviews \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -d '{
    "rating": 5,
    "comment": "Excellent!",
    "productId": "550e8400-e29b-41d4-a716-446655440000"
  }'
```

---

### 2️⃣ Get Reviews for Product
**GET** `/reviews/product/:productId`
- **Auth**: Not required
- **Description**: Get all reviews for a specific product (public endpoint)

**Response (200 OK):**
```json
[
  {
    "id": "660e8400-e29b-41d4-a716-446655440001",
    "rating": 5,
    "comment": "Great product!",
    "userId": "user-uuid-1",
    "productId": "550e8400-e29b-41d4-a716-446655440000",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z",
    "user": {
      "id": "user-uuid-1",
      "email": "user1@example.com",
      "username": "john_doe",
      "role": "customer"
    }
  },
  {
    "id": "660e8400-e29b-41d4-a716-446655440002",
    "rating": 4,
    "comment": "Good product, fast shipping",
    "userId": "user-uuid-2",
    "productId": "550e8400-e29b-41d4-a716-446655440000",
    "createdAt": "2024-01-14T09:15:00.000Z",
    "updatedAt": "2024-01-14T09:15:00.000Z",
    "user": {
      "id": "user-uuid-2",
      "email": "user2@example.com",
      "username": "jane_smith",
      "role": "customer"
    }
  }
]
```

**Curl Example:**
```bash
curl -X GET http://localhost:3000/api/v1/reviews/product/550e8400-e29b-41d4-a716-446655440000
```

---

### 3️⃣ Get Single Review
**GET** `/reviews/:id`
- **Auth**: Not required
- **Description**: Get a specific review by ID

**Response (200 OK):**
```json
{
  "id": "660e8400-e29b-41d4-a716-446655440001",
  "rating": 5,
  "comment": "Great product!",
  "userId": "user-uuid-1",
  "productId": "550e8400-e29b-41d4-a716-446655440000",
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z",
  "user": {
    "id": "user-uuid-1",
    "email": "user1@example.com",
    "username": "john_doe"
  },
  "product": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "Laptop",
    "price": "999.99"
  }
}
```

---

### 4️⃣ Update Review
**PATCH** `/reviews/:id`
- **Auth**: Required (JWT)
- **Role**: Review owner only
- **Description**: Update a review you created

**Request Body:**
```json
{
  "rating": 4,
  "comment": "Updated: Product is good but packaging could be better"
}
```

**Response (200 OK):**
```json
{
  "id": "660e8400-e29b-41d4-a716-446655440001",
  "rating": 4,
  "comment": "Updated: Product is good but packaging could be better",
  "userId": "user-uuid",
  "productId": "550e8400-e29b-41d4-a716-446655440000",
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T11:45:00.000Z"
}
```

**Error Response:**
```json
// 403 Forbidden - Not your review
{
  "statusCode": 403,
  "message": "You can only update your own reviews",
  "error": "Forbidden"
}
```

---

### 5️⃣ Delete Review
**DELETE** `/reviews/:id`
- **Auth**: Required (JWT)
- **Role**: Review owner or admin
- **Description**: Delete your review (or any review if admin)

**Response (200 OK):**
```json
{
  "message": "Review deleted successfully"
}
```

**Curl Example:**
```bash
curl -X DELETE http://localhost:3000/api/v1/reviews/660e8400-e29b-41d4-a716-446655440001 \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

---

### 6️⃣ Get User's Reviews
**GET** `/reviews/user/:userId`
- **Auth**: Not required
- **Description**: Get all reviews by a specific user

**Response (200 OK):**
```json
[
  {
    "id": "660e8400-e29b-41d4-a716-446655440001",
    "rating": 5,
    "comment": "Great product!",
    "userId": "user-uuid",
    "productId": "550e8400-e29b-41d4-a716-446655440000",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z",
    "product": {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "name": "Laptop"
    }
  }
]
```

---

## 🎫 COUPONS MODULE

### 1️⃣ Create Coupon
**POST** `/coupons`
- **Auth**: Required (JWT)
- **Role**: Admin only
- **Description**: Create a new discount coupon

**Request Body:**
```json
{
  "code": "SUMMER20",
  "discountPercent": 20,
  "expiresAt": "2024-08-31T23:59:59.000Z"
}
```

**Response (201 Created):**
```json
{
  "id": "770e8400-e29b-41d4-a716-446655440001",
  "code": "SUMMER20",
  "discountPercent": 20,
  "expiresAt": "2024-08-31T23:59:59.000Z",
  "isActive": true,
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z"
}
```

**Error Responses:**
```json
// 409 Conflict - Code already exists
{
  "statusCode": 409,
  "message": "Coupon with code \"SUMMER20\" already exists",
  "error": "Conflict"
}

// 400 Bad Request - Invalid discount
{
  "statusCode": 400,
  "message": "Discount percent must be between 1 and 90",
  "error": "Bad Request"
}

// 400 Bad Request - Expiration date in past
{
  "statusCode": 400,
  "message": "Expiration date must be in the future",
  "error": "Bad Request"
}

// 403 Forbidden - Not admin
{
  "statusCode": 403,
  "message": "Access denied. Required roles: admin. Your role: customer",
  "error": "Forbidden"
}
```

**Curl Example:**
```bash
curl -X POST http://localhost:3000/api/v1/coupons \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -d '{
    "code": "SUMMER20",
    "discountPercent": 20,
    "expiresAt": "2024-08-31T23:59:59.000Z"
  }'
```

---

### 2️⃣ Get All Coupons
**GET** `/coupons`
- **Auth**: Required (JWT)
- **Role**: Admin only
- **Description**: List all coupons

**Response (200 OK):**
```json
[
  {
    "id": "770e8400-e29b-41d4-a716-446655440001",
    "code": "SUMMER20",
    "discountPercent": 20,
    "expiresAt": "2024-08-31T23:59:59.000Z",
    "isActive": true,
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  },
  {
    "id": "770e8400-e29b-41d4-a716-446655440002",
    "code": "WELCOME10",
    "discountPercent": 10,
    "expiresAt": "2024-12-31T23:59:59.000Z",
    "isActive": true,
    "createdAt": "2024-01-10T08:00:00.000Z",
    "updatedAt": "2024-01-10T08:00:00.000Z"
  }
]
```

---

### 3️⃣ Get Single Coupon
**GET** `/coupons/:id`
- **Auth**: Required (JWT)
- **Role**: Admin only
- **Description**: Get a specific coupon by ID

**Response (200 OK):**
```json
{
  "id": "770e8400-e29b-41d4-a716-446655440001",
  "code": "SUMMER20",
  "discountPercent": 20,
  "expiresAt": "2024-08-31T23:59:59.000Z",
  "isActive": true,
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z"
}
```

---

### 4️⃣ Get Coupon by Code
**GET** `/coupons/code/:code`
- **Auth**: Required (JWT)
- **Role**: Admin only
- **Description**: Get coupon by code

**Curl Example:**
```bash
curl -X GET http://localhost:3000/api/v1/coupons/code/SUMMER20 \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

---

### 5️⃣ Update Coupon
**PATCH** `/coupons/:id`
- **Auth**: Required (JWT)
- **Role**: Admin only
- **Description**: Update coupon details

**Request Body (partial update):**
```json
{
  "discountPercent": 25,
  "expiresAt": "2024-09-30T23:59:59.000Z"
}
```

**Response (200 OK):**
```json
{
  "id": "770e8400-e29b-41d4-a716-446655440001",
  "code": "SUMMER20",
  "discountPercent": 25,
  "expiresAt": "2024-09-30T23:59:59.000Z",
  "isActive": true,
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T11:45:00.000Z"
}
```

**Business Rule Error:**
```json
// 400 Bad Request - Cannot activate expired coupon
{
  "statusCode": 400,
  "message": "Cannot activate an expired coupon. Please update the expiration date first.",
  "error": "Bad Request"
}
```

---

### 6️⃣ Activate/Deactivate Coupon
**PATCH** `/coupons/:id/activate`
- **Auth**: Required (JWT)
- **Role**: Admin only
- **Description**: Activate or deactivate a coupon

**Request Body:**
```json
{
  "isActive": false
}
```

**Response (200 OK):**
```json
{
  "id": "770e8400-e29b-41d4-a716-446655440001",
  "code": "SUMMER20",
  "discountPercent": 20,
  "expiresAt": "2024-08-31T23:59:59.000Z",
  "isActive": false,
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T12:00:00.000Z"
}
```

---

### 7️⃣ Delete Coupon
**DELETE** `/coupons/:id`
- **Auth**: Required (JWT)
- **Role**: Admin only
- **Description**: Delete a coupon

**Response (200 OK):**
```json
{
  "message": "Coupon \"SUMMER20\" deleted successfully"
}
```

**Curl Example:**
```bash
curl -X DELETE http://localhost:3000/api/v1/coupons/770e8400-e29b-41d4-a716-446655440001 \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

---

## 📝 Postman Collection

You can import the following JSON into Postman to test all endpoints:

```json
{
  "info": {
    "name": "NestJS Reviews & Coupons API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Reviews",
      "item": [
        {
          "name": "Create Review",
          "request": {
            "method": "POST",
            "url": "{{base_url}}/reviews",
            "header": [
              {
                "key": "Content-Type",
                "value": "application/json"
              },
              {
                "key": "Authorization",
                "value": "Bearer {{jwt_token}}"
              }
            ],
            "body": {
              "mode": "raw",
              "raw": "{\"rating\":5,\"comment\":\"Excellent product!\",\"productId\":\"550e8400-e29b-41d4-a716-446655440000\"}"
            }
          }
        },
        {
          "name": "Get Reviews by Product",
          "request": {
            "method": "GET",
            "url": "{{base_url}}/reviews/product/550e8400-e29b-41d4-a716-446655440000"
          }
        }
      ]
    },
    {
      "name": "Coupons",
      "item": [
        {
          "name": "Create Coupon",
          "request": {
            "method": "POST",
            "url": "{{base_url}}/coupons",
            "header": [
              {
                "key": "Content-Type",
                "value": "application/json"
              },
              {
                "key": "Authorization",
                "value": "Bearer {{jwt_token}}"
              }
            ],
            "body": {
              "mode": "raw",
              "raw": "{\"code\":\"SUMMER20\",\"discountPercent\":20,\"expiresAt\":\"2024-08-31T23:59:59.000Z\"}"
            }
          }
        },
        {
          "name": "Get All Coupons",
          "request": {
            "method": "GET",
            "url": "{{base_url}}/coupons",
            "header": [
              {
                "key": "Authorization",
                "value": "Bearer {{jwt_token}}"
              }
            ]
          }
        }
      ]
    }
  ]
}
```

---

## 🔑 Postman Variables

Create these variables in Postman:

| Variable | Example Value |
|----------|---------------|
| `base_url` | `http://localhost:3000/api/v1` |
| `jwt_token` | `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...` |
| `product_id` | `550e8400-e29b-41d4-a716-446655440000` |
| `review_id` | `660e8400-e29b-41d4-a716-446655440001` |
| `coupon_id` | `770e8400-e29b-41d4-a716-446655440001` |

---

## ✅ Setup Instructions

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Configure Database:**
   - Update `.env` with your PostgreSQL credentials
   - Ensure PostgreSQL server is running

3. **Start Application:**
   ```bash
   npm run start:dev
   ```

4. **API Available At:**
   ```
   http://localhost:3000/api/v1
   ```

---

## 🗂️ Project Structure

```
src/
├── modules/
│   ├── reviews/
│   │   ├── controllers/
│   │   │   └── reviews.controller.ts
│   │   ├── services/
│   │   │   └── reviews.service.ts
│   │   ├── entities/
│   │   │   └── review.entity.ts
│   │   ├── dto/
│   │   │   └── create-review.dto.ts
│   │   └── reviews.module.ts
│   ├── coupons/
│   │   ├── controllers/
│   │   │   └── coupons.controller.ts
│   │   ├── services/
│   │   │   └── coupons.service.ts
│   │   ├── entities/
│   │   │   └── coupon.entity.ts
│   │   ├── dto/
│   │   │   └── create-coupon.dto.ts
│   │   └── coupons.module.ts
│   └── users/
│       └── entities/
│           └── user.entity.ts
├── common/
│   ├── guards/
│   │   ├── jwt-auth.guard.ts
│   │   └── roles.guard.ts
│   └── decorators/
│       ├── get-user.decorator.ts
│       └── roles.decorator.ts
├── auth/
│   └── jwt.strategy.ts
├── database/
│   └── data-source.ts
├── app.module.ts
└── main.ts
```
