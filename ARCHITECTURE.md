# Tasks REST API - Architecture & Module Diagram

## System Architecture Overview

```
┌─────────────────────────────────────────────────────────────────────┐
│                         CLIENT (REST API)                            │
│                   Browser / HTTP Client / cURL                       │
└────────────────────────────┬────────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────────┐
│                      NestJS Application                              │
│                                                                      │
│  ┌───────────────────────────────────────────────────────────────┐ │
│  │ AppModule (Root Module)                                       │ │
│  │                                                               │ │
│  │  imports: [TasksModule, StatusModule]                        │ │
│  │  controllers: [AppController]                                │ │
│  │  providers: [AppService]                                     │ │
│  └───────────────────────────────────────────────────────────────┘ │
│                                                                      │
│  ┌────────────────────────────────┬───────────────────────────────┐│
│  │      TASKS MODULE              │    STATUS MODULE              ││
│  │                                │                               ││
│  │ ┌──────────────────────────┐  │ ┌─────────────────────────┐  ││
│  │ │ TasksController          │  │ │ StatusService           │  ││
│  │ │ ─────────────────────── │  │ │ ┌──────────────────────┐│  ││
│  │ │ @Get()                  │  │ │ │ getAvailableStatus() ││  ││
│  │ │ @Get(:id)               │  │ │ │ isValidStatus()      ││  ││
│  │ │ @Post()                 │  │ │ │ getNextStatus()      ││  ││
│  │ │ @Patch(:id/status)      │  │ │ └──────────────────────┘│  ││
│  │ │ @Delete(:id)            │  │ └─────────────────────────┘  ││
│  │ └────────────┬─────────────┘  │                               ││
│  │              │                │                               ││
│  │              ▼                │                               ││
│  │ ┌──────────────────────────┐  │                               ││
│  │ │ TasksService             │  │                               ││
│  │ │ ─────────────────────── │  │                               ││
│  │ │ - tasks: Task[]          │  │                               ││
│  │ │ - idCounter: number      │  │                               ││
│  │ │ ─────────────────────── │  │                               ││
│  │ │ + findAll()              │  │                               ││
│  │ │ + findOne(id)            │  │                               ││
│  │ │ + create(data)           │  │                               ││
│  │ │ + updateStatus(id)       │  │                               ││
│  │ │ + remove(id)             │  │                               ││
│  │ └──────────────────────────┘  │                               ││
│  │                                │                               ││
│  │ ┌──────────────────────────┐  │                               ││
│  │ │ COMMON (Shared)          │  │                               ││
│  │ │ ──────────────────────── │  │                               ││
│  │ │ Interfaces:              │  │                               ││
│  │ │ └─ task.interface.ts     │  │                               ││
│  │ │ Enums:                   │  │                               ││
│  │ │ └─ task-status.enum.ts   │  │                               ││
│  │ │ DTOs:                    │  │                               ││
│  │ │ └─ create-task.dto.ts    │  │                               ││
│  │ │ └─ update-status.dto.ts  │  │                               ││
│  │ └──────────────────────────┘  │                               ││
│  └────────────────────────────────┴───────────────────────────────┘│
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

## Module Dependency Graph

```
         ┌──────────────┐
         │  AppModule   │
         └──────┬───────┘
                │
        ┌───────┴─────────┐
        │                 │
        ▼                 ▼
    ┌────────────┐   ┌─────────────┐
    │TasksModule │   │StatusModule │
    └──────┬─────┘   └──────┬──────┘
           │                │
           ├────imports────►│
           │                │
           └────exports────►StatusService
                (for internal use)
```

## HTTP Request Flow

```
Client Request
      │
      ▼ HTTP POST /tasks
┌──────────────────────────┐
│ TasksController          │
│ @Post()                  │ ◄─ Receives request body (CreateTaskDto)
└────────┬─────────────────┘
         │
         ▼
┌──────────────────────────┐
│ TasksService             │
│ create(createTaskDto)    │ ◄─ Validates and processes data
│ - Generate ID            │
│ - Create Task object     │
│ - Store in memory array  │
│ - Return Task            │
└────────┬─────────────────┘
         │
         ▼
┌──────────────────────────┐
│ TasksController          │
│ (return response)        │ ◄─ Send Task object in response
└────────┬─────────────────┘
         │
         ▼
Client Response (200 OK)
{
  "id": "task_123_1",
  "title": "...",
  "description": "...",
  "status": "OPEN"
}
```

## Data Flow for GET /tasks/:id

```
GET /tasks/task_123_1
         │
         ▼
┌────────────────────────────────┐
│ TasksController                │
│ @Get(':id')                    │
│ findOne(@Param('id') id)       │ ◄─ Extract ID from URL
└────────┬───────────────────────┘
         │
         ▼ id = "task_123_1"
┌────────────────────────────────┐
│ TasksService                   │
│ findOne(id: string)            │
│ - Search tasks[] for ID        │
│ - If not found:                │
│   throw NotFoundException      │
│ - If found:                    │
│   return Task                  │
└────────┬───────────────────────┘
         │
    ┌────┴─────┐
    │           │
    ▼           ▼
Found Task   Not Found
    │           │
    └───┬───────┘
        │
        ▼
    Response
   200 OK or 404
```

## Task Status Progression Workflow

```
┌─────────────────────────────────────────────────┐
│ Task Lifecycle                                  │
│                                                 │
│  ┌───────────┐      ┌──────────────┐      ┌────┐
│  │   OPEN    │─────►│ IN_PROGRESS  │─────►│DONE│
│  │ (default) │      │              │      │    │
│  └───────────┘      └──────────────┘      └────┘
│       │                    │                  │
│       ▼                    ▼                  ▼
│    Created            Being worked         Completed
│    task               on task              task
└─────────────────────────────────────────────────┘

Status Update Flow:
  1. Client: PATCH /tasks/:id/status
  2. Controller: Receives {status: "IN_PROGRESS"}
  3. Service: Validates and updates task.status
  4. Response: Updated Task object
```

## Module Imports & Exports Strategy

```
AppModule (Root)
    │
    ├─ imports: [TasksModule, StatusModule]
    │
    ├─► TasksModule
    │    ├─ imports: [StatusModule]
    │    ├─ controllers: [TasksController]
    │    ├─ providers: [TasksService]
    │    └─ exports: [TasksService]
    │         (Can be imported by other modules)
    │
    └─► StatusModule
         ├─ providers: [StatusService]
         └─ exports: [StatusService]
              (Imported by TasksModule)
```

## In-Memory Data Storage

```
TasksService
    │
    ├─ private tasks: Task[] = []
    │     │
    │     ├─ Task {
    │     │   id: "task_1712234567890_1",
    │     │   title: "Learn NestJS",
    │     │   description: "Master the framework",
    │     │   status: TaskStatus.OPEN
    │     │ }
    │     │
    │     ├─ Task {
    │     │   id: "task_1712234567890_2",
    │     │   title: "Build API",
    │     │   description: "Create REST endpoints",
    │     │   status: TaskStatus.IN_PROGRESS
    │     │ }
    │     │
    │     └─ Task {
    │         id: "task_1712234567890_3",
    │         title: "Deploy",
    │         description: "Deploy to production",
    │         status: TaskStatus.DONE
    │       }
    │
    └─ private idCounter: number = 3
         (Used to generate unique IDs)
```

## Type System Architecture

```
┌────────────────────────────────────┐
│        Type Definitions            │
│                                    │
│ ┌─ Enums                           │
│ │  └─ TaskStatus                   │
│ │     ├─ OPEN                      │
│ │     ├─ IN_PROGRESS               │
│ │     └─ DONE                      │
│ │                                  │
│ ├─ Interfaces                      │
│ │  └─ Task                         │
│ │     ├─ id: string                │
│ │     ├─ title: string             │
│ │     ├─ description: string       │
│ │     └─ status: TaskStatus        │
│ │                                  │
│ └─ DTOs (Data Transfer Objects)   │
│    ├─ CreateTaskDto               │
│    │  ├─ title: string             │
│    │  └─ description: string       │
│    │                               │
│    └─ UpdateTaskStatusDto         │
│       └─ status: TaskStatus        │
│                                    │
└────────────────────────────────────┘
```

## Service Composition Pattern

```
TasksService (depends on StatusService indirectly)
    │
    ├─ Uses TaskStatus enum
    │
    ├─ Returns Task interface
    │
    ├─ Accepts CreateTaskDto
    │
    ├─ Accepts UpdateTaskStatusDto
    │
    └─ (StatusService can be injected here for advanced features)

StatusService (utility service)
    │
    ├─ Validates task statuses
    │
    ├─ Provides status transitions
    │
    └─ Lists available statuses
```

## Error Handling Flow

```
Request ─► Controller ─► Service
                           │
                    ┌──────┴──────┐
                    │             │
                    ▼             ▼
                Success      Not Found
                    │             │
                    │             ▼
                    │    throw NotFoundException
                    │             │
                    └──────┬──────┘
                           │
                           ▼
                    HTTP Response
                    200 OK or 404
```

## Testing Architecture

```
Tests
  │
  ├─ Unit Tests (tasks.spec.ts)
  │   ├─ TasksService tests
  │   │   ├─ create()
  │   │   ├─ findAll()
  │   │   ├─ findOne()
  │   │   ├─ updateStatus()
  │   │   └─ remove()
  │   │
  │   └─ TasksController tests
  │       ├─ POST /tasks
  │       ├─ GET /tasks
  │       ├─ GET /tasks/:id
  │       ├─ PATCH /tasks/:id/status
  │       └─ DELETE /tasks/:id
  │
  ├─ Unit Tests (status.spec.ts)
  │   └─ StatusService tests
  │
  └─ E2E Tests (tasks.e2e.spec.ts)
      └─ Complete workflow tests
          ├─ Create → Read → Update → Delete
          └─ Error handling
```

## File Organization Rationale

```
src/
├── common/                    ← Shared across all modules
│   ├── dto/                  ← Request/Response validation
│   ├── enums/                ← Enumerated values
│   └── interfaces/           ← Type contracts
│
├── tasks/                     ← Feature-specific (Self-contained)
│   ├── tasks.module.ts       ← Module definition
│   ├── tasks.controller.ts   ← HTTP handlers
│   ├── tasks.service.ts      ← Business logic
│   ├── tasks.spec.ts         ← Unit tests
│   └── tasks.e2e.spec.ts     ← Integration tests
│
├── status/                    ← Feature-specific (Reusable)
│   ├── status.module.ts
│   ├── status.service.ts
│   └── status.spec.ts
│
├── app.module.ts             ← Root module
├── app.controller.ts         ← Root controller
├── app.service.ts            ← Root service
└── main.ts                   ← Application entry point
```

---

## Summary

This architecture provides:
- ✅ **Scalability:** Easy to add new modules
- ✅ **Reusability:** StatusService can be used by multiple features
- ✅ **Testability:** Each module can be tested independently
- ✅ **Maintainability:** Clear separation of concerns
- ✅ **Type Safety:** Strong TypeScript typing throughout
- ✅ **Error Handling:** Proper exception handling
