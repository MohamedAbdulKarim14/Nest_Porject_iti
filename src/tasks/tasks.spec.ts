import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { TasksController } from './tasks.controller';
import { TaskStatus } from '../common/enums/task-status.enum';

describe('TasksModule (Integration)', () => {
  let controller: TasksController;
  let service: TasksService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TasksController],
      providers: [TasksService],
    }).compile();

    controller = module.get<TasksController>(TasksController);
    service = module.get<TasksService>(TasksService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
    expect(service).toBeDefined();
  });

  describe('TasksService', () => {
    describe('create', () => {
      it('should create a new task with OPEN status', () => {
        const createTaskDto = {
          title: 'Test Task',
          description: 'Test Description',
        };

        const result = service.create(createTaskDto);

        expect(result).toEqual(
          expect.objectContaining({
            title: 'Test Task',
            description: 'Test Description',
            status: TaskStatus.OPEN,
          }),
        );
        expect(result.id).toBeDefined();
      });

      it('should generate unique IDs for multiple tasks', () => {
        const task1 = service.create({
          title: 'Task 1',
          description: 'Description 1',
        });

        const task2 = service.create({
          title: 'Task 2',
          description: 'Description 2',
        });

        expect(task1.id).not.toEqual(task2.id);
      });
    });

    describe('findAll', () => {
      it('should return empty array when no tasks exist', () => {
        const result = service.findAll();
        expect(result).toEqual([]);
      });

      it('should return all created tasks', () => {
        service.create({ title: 'Task 1', description: 'Desc 1' });
        service.create({ title: 'Task 2', description: 'Desc 2' });

        const result = service.findAll();
        expect(result).toHaveLength(2);
      });
    });

    describe('findOne', () => {
      it('should return a task by ID', () => {
        const created = service.create({
          title: 'Test Task',
          description: 'Test',
        });

        const result = service.findOne(created.id);
        expect(result).toEqual(created);
      });

      it('should throw NotFoundException for non-existent ID', () => {
        expect(() => service.findOne('invalid-id')).toThrow(
          NotFoundException,
        );
      });
    });

    describe('updateStatus', () => {
      it('should update task status', () => {
        const created = service.create({
          title: 'Test Task',
          description: 'Test',
        });

        const updated = service.updateStatus(created.id, TaskStatus.IN_PROGRESS);

        expect(updated.status).toBe(TaskStatus.IN_PROGRESS);
      });

      it('should throw NotFoundException for non-existent ID', () => {
        expect(() =>
          service.updateStatus('invalid-id', TaskStatus.DONE),
        ).toThrow(NotFoundException);
      });
    });

    describe('remove', () => {
      it('should remove and return a task', () => {
        const created = service.create({
          title: 'Test Task',
          description: 'Test',
        });

        const removed = service.remove(created.id);
        expect(removed).toEqual(created);
        expect(service.findAll()).toHaveLength(0);
      });

      it('should throw NotFoundException for non-existent ID', () => {
        expect(() => service.remove('invalid-id')).toThrow(
          NotFoundException,
        );
      });
    });
  });

  describe('TasksController', () => {
    describe('POST /tasks', () => {
      it('should create a task via controller', () => {
        const createTaskDto = {
          title: 'Controller Test',
          description: 'Testing via controller',
        };

        const result = controller.create(createTaskDto);

        expect(result.title).toBe('Controller Test');
        expect(result.status).toBe(TaskStatus.OPEN);
      });
    });

    describe('GET /tasks', () => {
      it('should return all tasks via controller', () => {
        controller.create({ title: 'Task 1', description: 'Desc 1' });
        controller.create({ title: 'Task 2', description: 'Desc 2' });

        const result = controller.findAll();

        expect(result).toHaveLength(2);
      });
    });

    describe('GET /tasks/:id', () => {
      it('should return a specific task via controller', () => {
        const created = controller.create({
          title: 'Test',
          description: 'Test',
        });

        const result = controller.findOne(created.id);

        expect(result.id).toBe(created.id);
        expect(result.title).toBe('Test');
      });
    });

    describe('PATCH /tasks/:id/status', () => {
      it('should update task status via controller', () => {
        const created = controller.create({
          title: 'Test',
          description: 'Test',
        });

        const result = controller.updateStatus(created.id, {
          status: TaskStatus.DONE,
        });

        expect(result.status).toBe(TaskStatus.DONE);
      });
    });

    describe('DELETE /tasks/:id', () => {
      it('should delete a task via controller', () => {
        const created = controller.create({
          title: 'Test',
          description: 'Test',
        });

        const removed = controller.remove(created.id);

        expect(removed.id).toBe(created.id);
        expect(controller.findAll()).toHaveLength(0);
      });
    });
  });
});
