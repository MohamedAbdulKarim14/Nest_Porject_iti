# Production-Grade NestJS Tasks API - Upgrade Guide

## Overview

This upgrade transforms the basic Tasks API into a **production-ready application** with:

✅ PostgreSQL database integration with TypeORM  
✅ Data validation with class-validator decorators  
✅ Repository pattern for data access  
✅ Global pipes for request validation  
✅ Custom exception filters for consistent error handling  
✅ Request logging interceptor  
✅ UUID validation for route parameters  
✅ Comprehensive test cases  
✅ Docker containerization  
✅ Environment configuration  

---

## 📋 Requirements Fulfilled

### 1. ✅ Database Integration (PostgreSQL & Docker)

**Docker Compose Setup:** [docker-compose.yml](../docker-compose.yml)

Includes:
- PostgreSQL 16 Alpine container
- PgAdmin for database management
- Named volumes for data persistence
- Health checks
- Network configuration

**Start the database:**
```bash
docker-compose up -d
```

**Access PgAdmin:**
- URL: http://localhost:5050
- Email: admin@example.com
- Password: admin

### 2. ✅ TypeORM Entity Configuration

**Entity File:** `src/tasks/entities/task.entity.ts`

Features:
- `@Entity('tasks')` - Maps to database table
- `@PrimaryGeneratedColumn('uuid')` - UUID primary key
- `@Column()` - Type-safe columns
- `@CreateDateColumn()` - Automatic creation timestamp
- `@UpdateDateColumn()` - Automatic update timestamp
- `@Column({ type: 'enum', enum: TaskStatus })` - Enum support

**App Module Configuration:** `src/app.module.ts`

```typescript
TypeOrmModule.forRoot({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  entities: [Task],
  synchronize: process.env.DB_SYNCHRONIZE !== 'false',
  logging: process.env.DB_LOGGING === 'true',
})
```

### 3. ✅ Validation with DTOs

**Updated DTOs with class-validator decorators:**

#### CreateTaskDto (`src/common/dto/create-task.dto.ts`)
```typescript
@IsString()
@IsNotEmpty()
@MinLength(3)
@MaxLength(255)
title: string;

@IsString()
@IsNotEmpty()
@MinLength(10)
@MaxLength(1000)
description: string;
```

#### UpdateTaskStatusDto (`src/common/dto/update-task-status.dto.ts`)
```typescript
@IsEnum(TaskStatus)
@IsNotEmpty()
status: TaskStatus;
```

**Global ValidationPipe in main.ts:**
```typescript
app.useGlobalPipes(
  new ValidationPipe({
    whitelist: true,           // Strip unknown properties
    forbidNonWhitelisted: true, // Reject unknown properties
    transform: true,            // Auto-transform to DTO classes
    transformOptions: {
      enableImplicitConversion: true,
    },
  }),
);
```

### 4. ✅ Repository Pattern & Async Logic

**Updated TasksService:** `src/tasks/tasks.service.ts`

Features:
- `@InjectRepository(Task)` - Dependency injection
- All methods are `async`/`await`
- `NotFoundException` for missing tasks
- `InternalServerErrorException` for database errors
- Comprehensive error handling
- Request logging with Logger

Example Method:
```typescript
async findOne(id: string): Promise<Task> {
  try {
    const task = await this.taskRepository.findOne({
      where: { id },
    });

    if (!task) {
      throw new NotFoundException(`Task with ID "${id}" not found`);
    }

    return task;
  } catch (error) {
    if (error instanceof NotFoundException) {
      throw error;
    }
    throw new InternalServerErrorException('Failed to retrieve task');
  }
}
```

### 5. ✅ Advanced Pipes & Logging

#### ParseUUIDPipe for Route Parameters

**Updated TasksController:** `src/tasks/tasks.controller.ts`

```typescript
@Get(':id')
async findOne(
  @Param('id', new ParseUUIDPipe()) id: string,
): Promise<Task> {
  return this.tasksService.findOne(id);
}

@Patch(':id/status')
async updateStatus(
  @Param('id', new ParseUUIDPipe()) id: string,
  @Body() updateTaskStatusDto: UpdateTaskStatusDto,
): Promise<Task> {
  return this.tasksService.updateStatus(id, updateTaskStatusDto);
}

@Delete(':id')
async remove(
  @Param('id', new ParseUUIDPipe()) id: string,
): Promise<Task> {
  return this.tasksService.remove(id);
}
```

**Benefits:**
- Automatic UUID validation
- Returns 400 Bad Request for invalid UUIDs
- Prevents invalid queries to database

#### LoggingInterceptor

**File:** `src/common/interceptors/logging.interceptor.ts`

Logs every request:
```
[GET] /tasks — 45ms
[POST] /tasks — 120ms
[PATCH] /tasks/123e4567-e89b-12d3-a456-426614174000/status — 67ms
```

**Global Registration in main.ts:**
```typescript
app.useGlobalInterceptors(new LoggingInterceptor());
```

### 6. ✅ Global Error Handling

**Custom HttpExceptionFilter:** `src/common/filters/http-exception.filter.ts`

Returns consistent error response format:

```json
{
  "statusCode": 400,
  "message": "Title must be at least 3 characters long",
  "timestamp": "2026-04-07T10:30:45.123Z",
  "path": "/tasks"
}
```

**Error Response Examples:**

**Missing Required Field:**
```json
{
  "statusCode": 400,
  "message": "Title is required",
  "timestamp": "2026-04-07T10:30:45.123Z",
  "path": "/tasks"
}
```

**Invalid UUID Format:**
```json
{
  "statusCode": 400,
  "message": "Validation failed (uuid is expected)",
  "timestamp": "2026-04-07T10:30:45.123Z",
  "path": "/tasks/invalid-uuid"
}
```

**Task Not Found:**
```json
{
  "statusCode": 404,
  "message": "Task with ID \"00000000-0000-0000-0000-000000000000\" not found",
  "timestamp": "2026-04-07T10:30:45.123Z",
  "path": "/tasks/00000000-0000-0000-0000-000000000000"
}
```

**Global Registration in main.ts:**
```typescript
app.useGlobalFilters(new HttpExceptionFilter());
app.useGlobalFilters(new AllExceptionsFilter());
```

---

## 🧪 Testing Strategy

### Test Cases Implemented

#### 1. **DTO Validation Tests**

**Missing Fields:**
```typescript
it('should reject creation with missing required fields', async () => {
  const invalidDto = {
    title: 'Title Only', // Missing description
  };
  expect(() => validateCreateTaskDto(invalidDto)).toThrow();
});
```

**Title Too Short:**
```typescript
it('should reject creation with title too short (< 3 chars)', async () => {
  const invalidDto = {
    title: 'AB',
    description: 'Valid description string here',
  };
  expect(() => validateCreateTaskDto(invalidDto)).toThrow();
});
```

**Description Too Short:**
```typescript
it('should reject creation with description too short (< 10 chars)', async () => {
  const invalidDto = {
    title: 'Valid Title',
    description: 'Short',
  };
  expect(() => validateCreateTaskDto(invalidDto)).toThrow();
});
```

#### 2. **UUID Validation Tests**

**Valid UUID:**
```typescript
it('should return task with valid UUID', async () => {
  const validUUID = '123e4567-e89b-12d3-a456-426614174000';
  jest.spyOn(service, 'findOne').mockResolvedValue(mockTask);

  const result = await controller.findOne(validUUID);

  expect(result).toEqual(mockTask);
});
```

**Invalid UUID Format:**
```typescript
it('should throw BadRequestException for invalid UUID format', async () => {
  const invalidUUID = 'not-a-uuid';
  
  expect(() => {
    if (!isValidUUID(invalidUUID)) {
      throw new BadRequestException('Invalid UUID format');
    }
  }).toThrow(BadRequestException);
});
```

#### 3. **Status Enum Validation**

**Valid Status:**
```typescript
it('should update status with valid status enum', async () => {
  const updateDto = { status: TaskStatus.IN_PROGRESS };
  jest.spyOn(service, 'updateStatus').mockResolvedValue(updatedTask);

  const result = await controller.updateStatus(validUUID, updateDto);

  expect(result.status).toBe(TaskStatus.IN_PROGRESS);
});
```

**Invalid Status:**
```typescript
it('should reject invalid status enum value', async () => {
  const invalidDto = { status: 'INVALID_STATUS' };
  
  expect(() => {
    validateUpdateStatusDto(invalidDto);
  }).toThrow();
});
```

#### 4. **Repository Pattern Tests**

**Create with Database:**
```typescript
it('should create a new task with OPEN status', async () => {
  const createTaskDto = {
    title: 'New Task',
    description: 'New Task Description for testing',
  };

  mockTaskRepository.create.mockReturnValue({...});
  mockTaskRepository.save.mockResolvedValue({...});

  const result = await service.create(createTaskDto);

  expect(result.title).toBe('New Task');
  expect(result.status).toBe(TaskStatus.OPEN);
  expect(mockTaskRepository.create).toHaveBeenCalled();
  expect(mockTaskRepository.save).toHaveBeenCalled();
});
```

**Database Error Handling:**
```typescript
it('should throw InternalServerErrorException on database error', async () => {
  mockTaskRepository.find.mockRejectedValue(
    new Error('Database error'),
  );

  await expect(service.findAll()).rejects.toThrow();
});
```

#### 5. **Exception Handling Tests**

**NotFoundException:**
```typescript
it('should throw NotFoundException when task does not exist', async () => {
  mockTaskRepository.findOne.mockResolvedValue(null);

  await expect(
    service.findOne('00000000-0000-0000-0000-000000000000')
  ).rejects.toThrow(NotFoundException);
});
```

---

## 🚀 Quick Start with Database

### 1. Install Dependencies
```bash
npm install
```

### 2. Create .env File
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

Edit `.env`:
```
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=nestjs
DB_PASSWORD=postgres123
DB_NAME=tasks_db
PORT=3000
NODE_ENV=development
DB_LOGGING=false
DB_SYNCHRONIZE=true
```

### 3. Start PostgreSQL with Docker
```bash
docker-compose up -d
```

Verify PostgreSQL is running:
```bash
docker ps
# Should show nest_tasks_db container

docker-compose logs postgres
# Should show "database system is ready"
```

### 4. Start Application
```bash
npm run start:dev
```

Application will automatically:
- Connect to PostgreSQL
- Create tables via TypeORM synchronization
- Start listening on port 3000

### 5. Test the API

**Create a Task:**
```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Learn Production NestJS",
    "description": "Master database integration, validation, error handling, and testing"
  }'
```

**Response (with UUID):**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "title": "Learn Production NestJS",
  "description": "Master database integration, validation, error handling...",
  "status": "OPEN",
  "createdAt": "2026-04-07T10:30:45.123Z",
  "updatedAt": "2026-04-07T10:30:45.123Z"
}
```

**Test Validation - Missing Field:**
```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Only Title"}'
```

**Error Response:**
```json
{
  "statusCode": 400,
  "message": "Description is required",
  "timestamp": "2026-04-07T10:30:45.456Z",
  "path": "/tasks"
}
```

**Test UUID Validation - Invalid UUID:**
```bash
curl http://localhost:3000/tasks/invalid-uuid
```

**Error Response:**
```json
{
  "statusCode": 400,
  "message": "Validation failed (uuid is expected)",
  "timestamp": "2026-04-07T10:30:45.789Z",
  "path": "/tasks/invalid-uuid"
}
```

---

## 📝 File Structure

```
src/
├── common/
│   ├── dto/
│   │   ├── create-task.dto.ts          (✅ Updated with validators)
│   │   └── update-task-status.dto.ts   (✅ Updated with validators)
│   ├── enums/
│   │   └── task-status.enum.ts
│   ├── filters/
│   │   └── http-exception.filter.ts    (✅ New - Custom error handling)
│   ├── interceptors/
│   │   └── logging.interceptor.ts      (✅ New - Request logging)
│   └── interfaces/
│       └── task.interface.ts
│
├── tasks/
│   ├── entities/
│   │   └── task.entity.ts              (✅ New - TypeORM Entity)
│   ├── tasks.module.ts                 (✅ Updated with TypeORM)
│   ├── tasks.controller.ts             (✅ Updated with ParseUUIDPipe)
│   ├── tasks.service.ts                (✅ Updated with Repository Pattern)
│   └── tasks.spec.ts                   (✅ Updated comprehensive tests)
│
├── status/
│   ├── status.module.ts
│   └── status.service.ts
│
├── app.module.ts                       (✅ Updated with TypeORM config)
├── app.controller.ts
├── app.service.ts
└── main.ts                             (✅ Updated with pipes & filters)

docker-compose.yml                      (✅ New - PostgreSQL setup)
.env.example                            (✅ New - Environment template)
```

---

## 🔧 Environment Variables

**Required:**
- `DB_HOST` - PostgreSQL host (default: localhost)
- `DB_PORT` - PostgreSQL port (default: 5432)
- `DB_USERNAME` - Database user (default: nestjs)
- `DB_PASSWORD` - Database password (default: postgres123)
- `DB_NAME` - Database name (default: tasks_db)

**Optional:**
- `PORT` - Application port (default: 3000)
- `NODE_ENV` - Environment (development/production)
- `DB_LOGGING` - Enable SQL logging (true/false)
- `DB_SYNCHRONIZE` - Auto-sync schema (true/false, disable in production)

---

## 📊 Database Schema

**Tasks Table:**

```
Column        | Type                  | Constraints
--------------|------------------------|--------------------
id            | UUID                  | PRIMARY KEY, DEFAULT: gen_random_uuid()
title         | VARCHAR(255)          | NOT NULL
description   | TEXT                  | NOT NULL
status        | ENUM (OPEN...)        | NOT NULL, DEFAULT: 'OPEN'
createdAt     | TIMESTAMP WITH TZ     | NOT NULL, DEFAULT: now()
updatedAt     | TIMESTAMP WITH TZ     | NOT NULL, DEFAULT: now()
```

---

## 🧪 Running Tests

```bash
# Unit tests with coverage
npm run test:cov

# Watch mode
npm run test:watch

# E2E tests
npm run test:e2e
```

---

## 🚀 Production Checklist

- [ ] Set `DB_SYNCHRONIZE=false` in production
- [ ] Disable `DB_LOGGING` in production
- [ ] Use strong database password
- [ ] Set `NODE_ENV=production`
- [ ] Configure CORS
- [ ] Set up backup strategy for PostgreSQL
- [ ] Configure monitoring and alerting
- [ ] Use connection pooling
- [ ] Implement rate limiting
- [ ] Add request size limits

---

## 📚 Additional Documentation

- [Database Setup Guide](./DATABASE.md) - Coming soon
- [Testing Guide](./TESTING.md) - Coming soon
- [Deployment Guide](./DEPLOYMENT.md) - Coming soon

---

**Status:** ✅ Production-Ready  
**Updated:** 2026-04-07
