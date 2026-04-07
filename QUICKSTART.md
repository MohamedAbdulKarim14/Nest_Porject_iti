# Tasks REST API - Quick Start Guide

## 📋 Project Structure Overview

```
nest_porject_iti/
├── src/
│   ├── common/                    # Shared utilities
│   │   ├── dto/
│   │   │   ├── create-task.dto.ts
│   │   │   └── update-task-status.dto.ts
│   │   ├── enums/
│   │   │   └── task-status.enum.ts
│   │   └── interfaces/
│   │       └── task.interface.ts
│   ├── tasks/                     # Tasks feature module
│   │   ├── tasks.controller.ts
│   │   ├── tasks.service.ts
│   │   ├── tasks.module.ts
│   │   ├── tasks.spec.ts
│   │   └── tasks.e2e.spec.ts
│   ├── status/                    # Status feature module
│   │   ├── status.service.ts
│   │   ├── status.module.ts
│   │   └── status.spec.ts
│   ├── app.controller.ts
│   ├── app.service.ts
│   ├── app.module.ts
│   └── main.ts
├── test/
│   ├── app.e2e-spec.ts
│   └── jest-e2e.json
├── package.json
├── tsconfig.json
└── nest-cli.json
```

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run start:dev
```
Server runs at `http://localhost:3000`

### 3. Test the API

#### Create a Task
```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Learn NestJS",
    "description": "Master NestJS framework and best practices"
  }'
```

**Response:**
```json
{
  "id": "task_1712234567890_1",
  "title": "Learn NestJS",
  "description": "Master NestJS framework and best practices",
  "status": "OPEN"
}
```

#### Get All Tasks
```bash
curl http://localhost:3000/tasks
```

#### Get Specific Task
```bash
curl http://localhost:3000/tasks/task_1712234567890_1
```

#### Update Task Status
```bash
curl -X PATCH http://localhost:3000/tasks/task_1712234567890_1/status \
  -H "Content-Type: application/json" \
  -d '{ "status": "IN_PROGRESS" }'
```

#### Delete Task
```bash
curl -X DELETE http://localhost:3000/tasks/task_1712234567890_1
```

---

## 🧪 Testing

### Run All Tests
```bash
npm test
```

### Run Tests in Watch Mode
```bash
npm run test:watch
```

### Run E2E Tests
```bash
npm run test:e2e
```

### Code Coverage
```bash
npm run test:cov
```

---

## 🔧 NestJS CLI Reference

### Generate New Module
```bash
nest generate module features/feature-name
# or (short form)
nest g mo features/feature-name
```

### Generate Service (without spec)
```bash
nest generate service tasks --no-spec
# Short form
nest g s tasks --no-spec
```

### Generate Controller (without spec)
```bash
nest generate controller tasks --no-spec
# Short form
nest g c tasks --no-spec
```

### List All NestJS Schematics Available
```bash
nest generate --help
```

---

## 📝 API Endpoints Reference

### Endpoints Available

| Method | URL | Description |
|--------|-----|-------------|
| `GET` | `/tasks` | Get all tasks |
| `GET` | `/tasks/:id` | Get task by ID |
| `POST` | `/tasks` | Create new task |
| `PATCH` | `/tasks/:id/status` | Update task status |
| `DELETE` | `/tasks/:id` | Delete task |

### Request/Response Examples

#### POST /tasks
**Request Body:**
```json
{
  "title": "Task Title",
  "description": "Task Description"
}
```

**Response Body:**
```json
{
  "id": "task_1712234567890_1",
  "title": "Task Title",
  "description": "Task Description",
  "status": "OPEN"
}
```

#### PATCH /tasks/:id/status
**Request Body:**
```json
{
  "status": "IN_PROGRESS"
}
```

**Valid Status Values:**
- `OPEN`
- `IN_PROGRESS`
- `DONE`

---

## 📦 Build & Deployment

### Build for Production
```bash
npm run build
```

### Start Production Build
```bash
npm run start:prod
```

### Format Code
```bash
npm run format
```

### Lint Code
```bash
npm run lint
```

---

## 🏗️ Architecture Highlights

### Module Isolation
- **TasksModule:** Handles all task operations
- **StatusModule:** Manages status-related utilities
- **CommonModule:** Shared types, enums, and interfaces

### Dependency Injection
```typescript
// Service automatically injected into controller
constructor(private readonly tasksService: TasksService) {}
```

### Error Handling
```typescript
// Properly throws HTTP 404 for not found
throw new NotFoundException(`Task with ID "${id}" not found`);
```

### Data Validation
- Uses DTOs for type safety
- Request body validated before service processing

---

## 🎯 Key Features

✅ **Full CRUD Operations** - Create, Read, Update, Delete tasks
✅ **Status Management** - Track task progress through workflow
✅ **Type Safety** - Full TypeScript implementation
✅ **Professional Comments** - Code is well-documented
✅ **Unit Tests** - Service and controller tests included
✅ **E2E Tests** - Complete workflow testing
✅ **Module Architecture** - Clean separation of concerns
✅ **Error Handling** - Proper HTTP exceptions

---

## 🔍 Understanding the Flow

### Create Task Flow
1. **Client** sends POST request with task data
2. **Controller** receives request via @Post() decorator
3. **Controller** calls TasksService.create()
4. **Service** generates unique ID and status
5. **Service** stores task in-memory array
6. **Service** returns created task
7. **Controller** sends response to client

### Update Status Flow
1. **Client** sends PATCH request with new status
2. **Controller** receives :id parameter and status
3. **Controller** calls TasksService.updateStatus()
4. **Service** finds task by ID
5. **Service** throws NotFoundException if not found
6. **Service** updates status and returns task
7. **Controller** sends response to client

---

## 📚 Learning Resources

- [NestJS Documentation](https://docs.nestjs.com/)
- [NestJS GitHub](https://github.com/nestjs/nest)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill existing process on port 3000 and restart
npm run start:dev
```

### Module Not Found
```bash
# Rebuild the project
npm run build
```

### Tests Failing
```bash
# Clear jest cache
npm test -- --clearCache
```

---

## ✨ Production Checklist

- [ ] Add environment variables (.env file)
- [ ] Implement database persistence (MongoDB, PostgreSQL, etc.)
- [ ] Add authentication/authorization
- [ ] Implement pagination for large datasets
- [ ] Add request validation with class-validator
- [ ] Set up API documentation with Swagger
- [ ] Configure CORS for security
- [ ] Add rate limiting
- [ ] Implement logging
- [ ] Set up CI/CD pipeline

---

## 🤝 Contributing

1. Create a feature branch
2. Write tests for new features
3. Ensure all tests pass: `npm test`
4. Format code: `npm run format`
5. Submit pull request

---

## 📄 License

UNLICENSED (see package.json)

---

## 📞 Need Help?

For issues:
1. Check the error message carefully
2. Review the IMPLEMENTATION_GUIDE.md
3. Check NestJS documentation
4. Review test files for usage examples
