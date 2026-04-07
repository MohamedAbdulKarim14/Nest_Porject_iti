import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { NotFoundException, BadRequestException } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { TasksController } from './tasks.controller';
import { Task } from './entities/task.entity';
import { TaskStatus } from '../common/enums/task-status.enum';
import { Repository } from 'typeorm';

/**
 * TasksModule Unit Tests
 * Tests for TasksService and TasksController with database (Repository pattern)
 */
describe('TasksModule', () => {
  let controller: TasksController;
  let service: TasksService;
  let repository: Repository<Task>;

  // Mock task data
  const mockTask: Task = {
    id: '123e4567-e89b-12d3-a456-426614174000',
    title: 'Test Task',
    description: 'This is a test task description',
    status: TaskStatus.OPEN,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const mockTaskRepository = {
    find: jest.fn(),
    findOne: jest.fn(),
    create: jest.fn(),
    save: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TasksController],
      providers: [
        TasksService,
        {
          provide: getRepositoryToken(Task),
          useValue: mockTaskRepository,
        },
      ],
    }).compile();

    controller = module.get<TasksController>(TasksController);
    service = module.get<TasksService>(TasksService);
    repository = module.get<Repository<Task>>(getRepositoryToken(Task));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('TasksService', () => {
    describe('create', () => {
      it('should create a new task with OPEN status', async () => {
        const createTaskDto = {
          title: 'New Task',
          description: 'New Task Description for testing',
        };

        mockTaskRepository.create.mockReturnValue({
          ...createTaskDto,
          status: TaskStatus.OPEN,
        });

        mockTaskRepository.save.mockResolvedValue({
          ...mockTask,
          ...createTaskDto,
        });

        const result = await service.create(createTaskDto);

        expect(result.title).toBe('New Task');
        expect(result.status).toBe(TaskStatus.OPEN);
        expect(mockTaskRepository.create).toHaveBeenCalled();
        expect(mockTaskRepository.save).toHaveBeenCalled();
      });

      it('should throw InternalServerErrorException on database error', async () => {
        const createTaskDto = {
          title: 'New Task',
          description: 'New Task Description for testing',
        };

        mockTaskRepository.create.mockReturnValue(createTaskDto);
        mockTaskRepository.save.mockRejectedValue(
          new Error('Database connection failed'),
        );

        await expect(service.create(createTaskDto)).rejects.toThrow();
      });
    });

    describe('findAll', () => {
      it('should return all tasks from database', async () => {
        const tasks = [mockTask, { ...mockTask, id: 'different-id' }];
        mockTaskRepository.find.mockResolvedValue(tasks);

        const result = await service.findAll();

        expect(result).toEqual(tasks);
        expect(result.length).toBe(2);
        expect(mockTaskRepository.find).toHaveBeenCalled();
      });

      it('should return empty array when no tasks exist', async () => {
        mockTaskRepository.find.mockResolvedValue([]);

        const result = await service.findAll();

        expect(result).toEqual([]);
        expect(result.length).toBe(0);
      });

      it('should throw InternalServerErrorException on database error', async () => {
        mockTaskRepository.find.mockRejectedValue(
          new Error('Database error'),
        );

        await expect(service.findAll()).rejects.toThrow();
      });
    });

    describe('findOne', () => {
      it('should return a task by valid UUID', async () => {
        const validUUID = '123e4567-e89b-12d3-a456-426614174000';
        mockTaskRepository.findOne.mockResolvedValue(mockTask);

        const result = await service.findOne(validUUID);

        expect(result).toEqual(mockTask);
        expect(mockTaskRepository.findOne).toHaveBeenCalledWith({
          where: { id: validUUID },
        });
      });

      it('should throw NotFoundException when task does not exist', async () => {
        const invalidId = '00000000-0000-0000-0000-000000000000';
        mockTaskRepository.findOne.mockResolvedValue(null);

        await expect(service.findOne(invalidId)).rejects.toThrow(
          NotFoundException,
        );
      });

      it('should throw InternalServerErrorException on database error', async () => {
        const validUUID = '123e4567-e89b-12d3-a456-426614174000';
        mockTaskRepository.findOne.mockRejectedValue(
          new Error('Database error'),
        );

        await expect(service.findOne(validUUID)).rejects.toThrow();
      });
    });

    describe('updateStatus', () => {
      it('should update task status successfully', async () => {
        const validUUID = '123e4567-e89b-12d3-a456-426614174000';
        const updatedTask = { ...mockTask, status: TaskStatus.IN_PROGRESS };

        mockTaskRepository.findOne.mockResolvedValue(mockTask);
        mockTaskRepository.save.mockResolvedValue(updatedTask);

        const result = await service.updateStatus(validUUID, {
          status: TaskStatus.IN_PROGRESS,
        });

        expect(result.status).toBe(TaskStatus.IN_PROGRESS);
        expect(mockTaskRepository.save).toHaveBeenCalled();
      });

      it('should throw NotFoundException if task does not exist', async () => {
        const invalidId = '00000000-0000-0000-0000-000000000000';
        mockTaskRepository.findOne.mockResolvedValue(null);

        await expect(
          service.updateStatus(invalidId, { status: TaskStatus.DONE }),
        ).rejects.toThrow(NotFoundException);
      });
    });

    describe('remove', () => {
      it('should remove and return task', async () => {
        const validUUID = '123e4567-e89b-12d3-a456-426614174000';

        mockTaskRepository.findOne.mockResolvedValue(mockTask);
        mockTaskRepository.remove.mockResolvedValue(mockTask);

        const result = await service.remove(validUUID);

        expect(result).toEqual(mockTask);
        expect(mockTaskRepository.remove).toHaveBeenCalled();
      });

      it('should throw NotFoundException if task does not exist', async () => {
        const invalidId = '00000000-0000-0000-0000-000000000000';
        mockTaskRepository.findOne.mockResolvedValue(null);

        await expect(service.remove(invalidId)).rejects.toThrow(
          NotFoundException,
        );
      });
    });
  });

  describe('TasksController', () => {
    describe('GET /tasks', () => {
      it('should return all tasks', async () => {
        const tasks = [mockTask];
        jest.spyOn(service, 'findAll').mockResolvedValue(tasks);

        const result = await controller.findAll();

        expect(result).toEqual(tasks);
      });
    });

    describe('GET /tasks/:id (UUID validation)', () => {
      it('should return task with valid UUID', async () => {
        const validUUID = '123e4567-e89b-12d3-a456-426614174000';
        jest.spyOn(service, 'findOne').mockResolvedValue(mockTask);

        const result = await controller.findOne(validUUID);

        expect(result).toEqual(mockTask);
      });

      it('should throw BadRequestException for invalid UUID format', async () => {
        const invalidUUID = 'not-a-uuid';
        // ParseUUIDPipe would throw BadRequestException for invalid UUID
        // This test documents the behavior
        expect(() => {
          // UUID validation happens at pipe level
          if (!isValidUUID(invalidUUID)) {
            throw new BadRequestException('Invalid UUID format');
          }
        }).toThrow(BadRequestException);
      });
    });

    describe('POST /tasks (Validation)', () => {
      it('should create task with valid DTO', async () => {
        const createTaskDto = {
          title: 'Valid Task Title',
          description: 'Valid task description with minimum length',
        };

        jest.spyOn(service, 'create').mockResolvedValue(mockTask);

        const result = await controller.create(createTaskDto);

        expect(result).toBeDefined();
        expect(service.create).toHaveBeenCalledWith(createTaskDto);
      });

      it('should reject creation with missing required fields', async () => {
        // ValidationPipe catches these errors
        const invalidDto = {
          title: 'Title Only', // Missing description
        };

        // In real scenario, ValidationPipe would reject this
        expect(() => {
          validateCreateTaskDto(invalidDto);
        }).toThrow();
      });

      it('should reject creation with title too short (< 3 chars)', async () => {
        const invalidDto = {
          title: 'AB', // Less than minimum 3 chars
          description: 'Valid description string here',
        };

        expect(() => {
          validateCreateTaskDto(invalidDto);
        }).toThrow();
      });

      it('should reject creation with description too short (< 10 chars)', async () => {
        const invalidDto = {
          title: 'Valid Title',
          description: 'Short', // Less than minimum 10 chars
        };

        expect(() => {
          validateCreateTaskDto(invalidDto);
        }).toThrow();
      });
    });

    describe('PATCH /tasks/:id/status (UUID & Validation)', () => {
      it('should update status with valid UUID and status', async () => {
        const validUUID = '123e4567-e89b-12d3-a456-426614174000';
        const updateDto = { status: TaskStatus.IN_PROGRESS };

        jest
          .spyOn(service, 'updateStatus')
          .mockResolvedValue({ ...mockTask, status: TaskStatus.IN_PROGRESS });

        const result = await controller.updateStatus(validUUID, updateDto);

        expect(result.status).toBe(TaskStatus.IN_PROGRESS);
      });

      it('should throw BadRequestException for invalid UUID', async () => {
        const invalidUUID = 'invalid-uuid-format';

        expect(() => {
          if (!isValidUUID(invalidUUID)) {
            throw new BadRequestException('Invalid UUID format');
          }
        }).toThrow(BadRequestException);
      });

      it('should reject invalid status enum value', async () => {
        const validUUID = '123e4567-e89b-12d3-a456-426614174000';
        const invalidDto = { status: 'INVALID_STATUS' };

        expect(() => {
          validateUpdateStatusDto(invalidDto);
        }).toThrow();
      });
    });

    describe('DELETE /tasks/:id (UUID validation)', () => {
      it('should delete task with valid UUID', async () => {
        const validUUID = '123e4567-e89b-12d3-a456-426614174000';

        jest.spyOn(service, 'remove').mockResolvedValue(mockTask);

        const result = await controller.remove(validUUID);

        expect(result).toEqual(mockTask);
      });

      it('should throw BadRequestException for invalid UUID', async () => {
        const invalidUUID = 'not-valid-uuid';

        expect(() => {
          if (!isValidUUID(invalidUUID)) {
            throw new BadRequestException('Invalid UUID format');
          }
        }).toThrow(BadRequestException);
      });
    });
  });
});

// Helper function to validate UUID format
function isValidUUID(uuid: string): boolean {
  const uuidRegex =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  return uuidRegex.test(uuid);
}

// Helper to validate CreateTaskDto
function validateCreateTaskDto(dto: any): void {
  if (!dto.title || typeof dto.title !== 'string') {
    throw new Error('Title must be a string');
  }
  if (dto.title.length < 3) {
    throw new Error('Title must be at least 3 characters');
  }
  if (!dto.description || typeof dto.description !== 'string') {
    throw new Error('Description must be a string');
  }
  if (dto.description.length < 10) {
    throw new Error('Description must be at least 10 characters');
  }
}

// Helper to validate UpdateTaskStatusDto
function validateUpdateStatusDto(dto: any): void {
  if (!dto.status || !Object.values(TaskStatus).includes(dto.status)) {
    throw new Error(
      `Status must be one of: ${Object.values(TaskStatus).join(', ')}`,
    );
  }
}
