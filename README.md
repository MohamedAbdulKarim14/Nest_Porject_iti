<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

# Tasks REST API

A professional-grade **Tasks REST API** built with NestJS, demonstrating best practices for module architecture, service composition, and TypeScript development.

## Overview

This project implements a complete REST API for task management with the following features:

✅ Full CRUD operations  
✅ Task status management (OPEN → IN_PROGRESS → DONE)  
✅ Module-based architecture  
✅ Comprehensive testing (unit + e2e)  
✅ Professional TypeScript implementation  
✅ Complete documentation  

## 📚 Documentation

Start with one of these files based on your needs:

| Document | Purpose |
|----------|---------|
| **[PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)** | Overview of what was created |
| **[QUICKSTART.md](QUICKSTART.md)** | 5-minute setup and usage guide |
| **[IMPLEMENTATION_GUIDE.md](IMPLEMENTATION_GUIDE.md)** | Detailed technical documentation |
| **[ARCHITECTURE.md](ARCHITECTURE.md)** | System design and diagrams |
| **[CLI_COMMANDS_REFERENCE.sh](CLI_COMMANDS_REFERENCE.sh)** | NestJS CLI commands reference |

## 🚀 Quick Start

### Installation
```bash
npm install
```

### Start Development Server
```bash
npm run start:dev
```

The API will be available at `http://localhost:3000`

### Test an Endpoint
```bash
# Create a task
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Learn NestJS",
    "description": "Master the framework"
  }'
```

## 📋 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/tasks` | Get all tasks |
| GET | `/tasks/:id` | Get specific task |
| POST | `/tasks` | Create new task |
| PATCH | `/tasks/:id/status` | Update task status |
| DELETE | `/tasks/:id` | Delete task |

## 🧪 Testing

```bash
# Run unit tests
npm test

# Run unit tests in watch mode
npm run test:watch

# Run E2E tests
npm run test:e2e

# Generate coverage report
npm run test:cov
```

## 📂 Project Structure

```
src/
├── common/              # Shared types and utilities
│   ├── dto/            # Data Transfer Objects
│   ├── enums/          # TaskStatus enum
│   └── interfaces/     # Task interface
├── tasks/              # Tasks feature module
│   ├── tasks.module.ts
│   ├── tasks.controller.ts
│   ├── tasks.service.ts
│   └── *.spec.ts       # Test files
├── status/             # Status feature module (reusable)
│   ├── status.module.ts
│   └── status.service.ts
└── app.module.ts       # Root module
```

## 💡 Key Features

### 1. Complete CRUD Operations
- Create tasks with title and description
- Read all tasks or specific task by ID
- Update task status (OPEN → IN_PROGRESS → DONE)
- Delete tasks

### 2. Professional Architecture
- **TasksModule** - Self-contained feature module
- **StatusModule** - Reusable utility module
- **CommonModule** - Shared types and DTOs
- **AppModule** - Root module composition

### 3. Type Safety
- Full TypeScript implementation
- Enums for fixed values (TaskStatus)
- Interfaces for data contracts
- DTOs for request validation

### 4. Comprehensive Testing
- Unit tests for services and controllers
- E2E integration tests
- Complete workflow testing
- Error handling verification

### 5. Professional Code Quality
- JSDoc comments throughout
- Professional naming conventions
- Proper error handling
- Clean code organization

## 🔄 Task Status Workflow

```
OPEN → IN_PROGRESS → DONE
```

A task progresses through three states:
- **OPEN** (default) - Task created and not started
- **IN_PROGRESS** - Task is being worked on
- **DONE** - Task is completed

## 🏗️ Architecture Pattern

This project demonstrates:
- **Module Composition** - Organize code into feature modules
- **Dependency Injection** - NestJS DI container
- **Service Pattern** - Business logic separation
- **Controller Pattern** - HTTP request handling
- **DTO Pattern** - Request validation
- **Enum Pattern** - Type-safe constants

## 📦 Build & Deployment

### Build
```bash
npm run build
```

### Production
```bash
npm run start:prod
```

### Docker (Optional)
```bash
docker build -t tasks-api .
docker run -p 3000:3000 tasks-api
```

## 🔧 Available Scripts

```bash
npm run start           # Start application
npm run start:dev       # Start with hot reload
npm run start:debug     # Start with debugging
npm run start:prod      # Start production build
npm run build           # Build for production
npm test               # Run unit tests
npm run test:watch     # Run tests in watch mode
npm run test:cov       # Generate coverage report
npm run test:e2e       # Run E2E tests
npm run format         # Format code with Prettier
npm run lint           # Lint code with ESLint
```

## 📚 Learning Resources

- [NestJS Documentation](https://docs.nestjs.com/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [RESTful API Design](https://restfulapi.net/)

## ✨ Requirements Fulfilled

✅ **Project Scaffolding** - NestJS CLI commands demonstrated  
✅ **Data Modeling** - Task interface with TaskStatus enum  
✅ **Service Logic** - Full CRUD operations with in-memory storage  
✅ **Controller Mapping** - HTTP verbs properly mapped  
✅ **Module Architecture** - Separate modules with proper imports/exports  
✅ **Best Practices** - TypeScript, comments, naming conventions  

## 🎯 Next Steps

1. Read [QUICKSTART.md](QUICKSTART.md) to get running in 5 minutes
2. Review [IMPLEMENTATION_GUIDE.md](IMPLEMENTATION_GUIDE.md) for technical details
3. Check [ARCHITECTURE.md](ARCHITECTURE.md) for system design
4. Run the tests to verify everything works
5. Extend with database, auth, validation, etc.

## 📄 License

UNLICENSED (See package.json)
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ npm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
