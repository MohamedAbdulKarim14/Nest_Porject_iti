# 🚀 NestJS Reviews & Coupons - Complete Setup Guide

## 📋 Prerequisites Checklist

Before you start, ensure you have:

- ✅ **Node.js** 16.x or higher
  ```bash
  node --version  # Should be v16.x or higher
  ```

- ✅ **npm** 8.x or higher
  ```bash
  npm --version   # Should be 8.x or higher
  ```

- ✅ **PostgreSQL** 12.x or higher (running and accessible)
  ```bash
  psql --version
  ```

- ✅ **Git** (for version control)
  ```bash
  git --version
  ```

---

## 🔧 Step-by-Step Setup

### Step 1: Navigate to Project Directory

```bash
cd "NestJS Task3"
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install all dependencies from `package.json` including:
- NestJS core packages
- TypeORM (database)
- Passport + JWT (authentication)
- Class validators
- etc.

**Expected output:**
```
npm notice it worked if it ends with ok
added 500+ packages
```

### Step 3: Setup PostgreSQL Database

#### Option A: Using psql (Command Line)

```bash
# Connect to PostgreSQL as superuser
psql -U postgres

# In psql shell, create database:
CREATE DATABASE nestjs_db;

# Create a dedicated user (optional but recommended)
CREATE USER nestjs_user WITH PASSWORD 'your_secure_password';
GRANT ALL PRIVILEGES ON DATABASE nestjs_db TO nestjs_user;

# Exit psql
\q
```

#### Option B: Using pgAdmin (GUI)

1. Open pgAdmin
2. Right-click "Databases" → Create → Database
3. Name: `nestjs_db`
4. Click Save

#### Option C: Using Docker

```bash
docker run --name postgres-nestjs \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=nestjs_db \
  -p 5432:5432 \
  -d postgres:15
```

### Step 4: Configure Environment Variables

1. **Copy `.env.example` to `.env`:**
   ```bash
   cp .env.example .env
   ```

2. **Edit `.env` with your database credentials:**
   ```bash
   # On Windows (VS Code):
   # Open .env file and edit

   # On Linux/Mac:
   nano .env
   ```

3. **Update these values:**
   ```env
   NODE_ENV=development
   PORT=3000
   
   DB_HOST=localhost        # Your PostgreSQL host
   DB_PORT=5432           # Default PostgreSQL port
   DB_USERNAME=postgres   # PostgreSQL username
   DB_PASSWORD=postgres   # PostgreSQL password
   DB_NAME=nestjs_db      # Database name
   
   JWT_SECRET=your-super-secret-jwt-key-change-in-production
   JWT_EXPIRATION=24h
   ```

### Step 5: Verify Database Connection

```bash
# Test connection
npm run typeorm migration:run

# You should see: "No migrations are pending"
# This means connection is successful!
```

**Troubleshooting Connection Issues:**
- ✅ Ensure PostgreSQL service is running
- ✅ Verify credentials in `.env`
- ✅ Check database exists: `psql -U postgres -l`
- ✅ Check firewall isn't blocking port 5432

### Step 6: Start the Application

```bash
# Development mode (with hot reload)
npm run start:dev
```

**Expected output:**
```
[Nest] 12345  - 01/15/2024, 10:30:00 AM   LOG [NestFactory] Starting Nest application...
[Nest] 12345  - 01/15/2024, 10:30:01 AM   LOG [InstanceLoader] TypeOrmModule dependencies initialized
[Nest] 12345  - 01/15/2024, 10:30:02 AM   LOG [InstanceLoader] JwtModule dependencies initialized
[Nest] 12345  - 01/15/2024, 10:30:02 AM   LOG [InstanceLoader] PassportModule dependencies initialized
✅ Application is running on: http://localhost:3000/api/v1
```

### Step 7: Verify API is Running

```bash
# In a new terminal, test the API
curl http://localhost:3000/api/v1/coupons
```

You should see an error (expected - requires JWT token):
```json
{
  "statusCode": 401,
  "message": "Unauthorized",
  "error": "Unauthorized"
}
```

This confirms the API is running and authentication is working! ✅

---

## 📝 Insert Sample Data (Optional)

### Using SQL Script

1. **Execute sample data script:**
   ```bash
   psql -U postgres -d nestjs_db -f sample-data.sql
   ```

2. **Verify data was inserted:**
   ```bash
   psql -U postgres -d nestjs_db
   # In psql:
   SELECT COUNT(*) FROM users;
   SELECT COUNT(*) FROM products;
   SELECT COUNT(*) FROM reviews;
   SELECT COUNT(*) FROM coupons;
   ```

---

## 🔑 Generate JWT Token for Testing

### Option 1: Manual JWT Generation

Use an online JWT encoder like [jwt.io](https://jwt.io):

**Payload:**
```json
{
  "sub": "550e8400-e29b-41d4-a716-446655440001",
  "email": "customer@example.com",
  "username": "john_doe",
  "role": "customer"
}
```

**Secret:** Your `JWT_SECRET` from `.env`

**Admin Token Payload:**
```json
{
  "sub": "550e8400-e29b-41d4-a716-446655440003",
  "email": "admin@example.com",
  "username": "admin_user",
  "role": "admin"
}
```

### Option 2: Create Auth Module (Future Enhancement)

Create login/register endpoints for automatic token generation.

---

## 🧪 Testing with Postman

### Import Collection

1. **Open Postman**
2. **Click "Import"** (Ctrl+O)
3. **Select** `postman-collection.json`
4. **Click "Import"**

### Setup Variables

In Postman, set these variables in the collection:

1. **base_url**: `http://localhost:3000/api/v1`
2. **jwt_token**: Your generated customer JWT token
3. **admin_jwt_token**: Your generated admin JWT token

### Test Endpoints

1. **Start with public endpoints** (no auth needed):
   - GET /reviews/product/:productId
   - GET /reviews/user/:userId

2. **Then try authenticated endpoints**:
   - POST /reviews (with jwt_token)
   - POST /coupons (with admin_jwt_token)

---

## 📊 Database Schema Verification

### Check Tables Created

```bash
psql -U postgres -d nestjs_db

# In psql:
\dt                    # List all tables
\d users               # Show users table structure
\d products            # Show products table structure
\d reviews             # Show reviews table structure
\d coupons             # Show coupons table structure
```

**Expected Tables:**
```
          List of relations
 Schema |   Name   | Type  | Owner
--------+----------+-------+---------
 public | coupons  | table | postgres
 public | products | table | postgres
 public | reviews  | table | postgres
 public | users    | table | postgres
(4 rows)
```

---

## 🗂️ Project Structure

```
NestJS Task3/
├── src/
│   ├── modules/
│   │   ├── reviews/          # Review management
│   │   │   ├── controllers/  # HTTP endpoints
│   │   │   ├── services/     # Business logic
│   │   │   ├── entities/     # TypeORM entities
│   │   │   ├── dto/          # Data validation
│   │   │   └── reviews.module.ts
│   │   │
│   │   ├── coupons/          # Coupon management
│   │   │   ├── controllers/
│   │   │   ├── services/
│   │   │   ├── entities/
│   │   │   ├── dto/
│   │   │   └── coupons.module.ts
│   │   │
│   │   ├── users/
│   │   │   └── entities/user.entity.ts
│   │   │
│   │   └── products/
│   │       └── entities/product.entity.ts
│   │
│   ├── common/
│   │   ├── guards/           # JwtAuthGuard, RolesGuard
│   │   ├── decorators/       # @GetUser, @Roles
│   │   └── filters/          # Exception handlers
│   │
│   ├── auth/
│   │   └── jwt.strategy.ts   # Passport JWT strategy
│   │
│   ├── database/
│   │   └── data-source.ts    # TypeORM config
│   │
│   ├── app.module.ts         # Root module
│   └── main.ts               # Entry point
│
├── .env                      # Environment variables (git-ignored)
├── .env.example              # Example env (in git)
├── package.json              # Dependencies
├── tsconfig.json            # TypeScript config
├── jest.config.ts           # Test config
├── nest-cli.json            # NestJS CLI config
├── API_DOCUMENTATION.md     # API reference
├── README.md                # Overview
├── SETUP_GUIDE.md           # This file
├── postman-collection.json  # Postman tests
└── sample-data.sql          # Sample data
```

---

## 🔍 Troubleshooting

### Issue: "Connection refused" Database Error

**Solution:**
```bash
# Check PostgreSQL is running
psql -U postgres -c "\l"

# If failed, start PostgreSQL:
# Windows: Open Services, start PostgreSQL
# macOS: brew services start postgresql
# Linux: sudo systemctl start postgresql
```

### Issue: "Unexpected token < in JSON at position 0"

**Solution:** This usually means the API is responding with HTML instead of JSON
```bash
# Check if API is running
npm run start:dev

# Verify with curl
curl -I http://localhost:3000/api/v1/coupons
# Should return 401 (Unauthorized), not 404
```

### Issue: "Table 'reviews' does not exist"

**Solution:** Run TypeORM migrations
```bash
npm run typeorm migration:run

# Or manually create tables
psql -U postgres -d nestjs_db -f sample-data.sql
```

### Issue: "JWT Token Verification Failed"

**Solution:**
1. Verify `JWT_SECRET` in `.env` matches token generation
2. Check token hasn't expired (JWT_EXPIRATION)
3. Ensure token is in correct format: `Bearer <token>`

---

## ✅ Final Verification Checklist

- [ ] Dependencies installed (`npm install` completed)
- [ ] PostgreSQL running and accessible
- [ ] `.env` configured with database credentials
- [ ] Database `nestjs_db` created
- [ ] API running at `http://localhost:3000/api/v1`
- [ ] GET request returns 401 (not 404) - auth is working
- [ ] JWT tokens generated successfully
- [ ] Postman collection imported
- [ ] Sample data inserted (optional)

---

## 📖 Next Steps

1. **Read API Documentation**: Open `API_DOCUMENTATION.md`
2. **Test Endpoints**: Use Postman collection to test
3. **Review Code**: Check `src/modules/` to understand structure
4. **Add Features**: Extend modules with new functionality
5. **Deploy**: Follow NestJS deployment guide for production

---

## 🆘 Need Help?

### Common Issues

| Issue | Solution |
|-------|----------|
| Database connection failed | Check PostgreSQL running, verify .env |
| 401 Unauthorized | JWT token invalid or missing |
| 403 Forbidden | User lacks required role/permissions |
| 404 Not Found | Wrong endpoint or typo in URL |
| 500 Internal Error | Check server logs in terminal |

### Resources

- 📚 [NestJS Docs](https://docs.nestjs.com)
- 🗄️ [TypeORM Docs](https://typeorm.io)
- 🔐 [Passport.js](https://www.passportjs.org)
- 📋 [API Documentation](./API_DOCUMENTATION.md)
- 📝 [README](./README.md)

---

## 🎉 Success!

If you've completed all steps and the API is running, congratulations! 

Your NestJS Reviews & Coupons API is ready to use. Start with:

```bash
npm run start:dev
```

Then test endpoints using the Postman collection.

**Happy Coding!** 🚀
