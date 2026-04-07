import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, NotFoundException } from '@nestjs/common';
import * as request from 'supertest';
import { TasksController } from './tasks.controller';
import { TasksService } from './tasks.service';
import { TaskStatus } from '../common/enums/task-status.enum';

describe('TasksController (e2e)', () => {
  let app: INestApplication;
  let service: TasksService;

  beforeAll(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TasksController],
      providers: [TasksService],
    }).compile();

    app = module.createNestApplication();
    await app.init();
    service = module.get<TasksService>(TasksService);
  });

  afterAll(async () => {
    await app.close();
  });

  describe('POST /tasks', () => {
    it('should create a new task', () => {
      return request(app.getHttpServer())
        .post('/tasks')
        .send({
          title: 'New Task',
          description: 'Task Description',
        })
        .expect(201)
        .expect((res) => {
          expect(res.body).toHaveProperty('id');
          expect(res.body.title).toBe('New Task');
          expect(res.body.status).toBe(TaskStatus.OPEN);
        });
    });
  });

  describe('GET /tasks', () => {
    it('should return all tasks', async () => {
      // First, create a task
      await request(app.getHttpServer())
        .post('/tasks')
        .send({
          title: 'Task A',
          description: 'Description A',
        });

      return request(app.getHttpServer())
        .get('/tasks')
        .expect(200)
        .expect((res) => {
          expect(Array.isArray(res.body)).toBe(true);
          expect(res.body.length).toBeGreaterThan(0);
        });
    });
  });

  describe('GET /tasks/:id', () => {
    it('should return a specific task', async () => {
      // Create a task first
      const createRes = await request(app.getHttpServer())
        .post('/tasks')
        .send({
          title: 'Specific Task',
          description: 'Find this task',
        });

      const taskId = createRes.body.id;

      return request(app.getHttpServer())
        .get(`/tasks/${taskId}`)
        .expect(200)
        .expect((res) => {
          expect(res.body.id).toBe(taskId);
          expect(res.body.title).toBe('Specific Task');
        });
    });

    it('should return 404 for non-existent task', () => {
      return request(app.getHttpServer())
        .get('/tasks/invalid-id')
        .expect(404);
    });
  });

  describe('PATCH /tasks/:id/status', () => {
    it('should update task status', async () => {
      // Create a task first
      const createRes = await request(app.getHttpServer())
        .post('/tasks')
        .send({
          title: 'Status Update Task',
          description: 'Update status of this task',
        });

      const taskId = createRes.body.id;

      return request(app.getHttpServer())
        .patch(`/tasks/${taskId}/status`)
        .send({
          status: TaskStatus.IN_PROGRESS,
        })
        .expect(200)
        .expect((res) => {
          expect(res.body.status).toBe(TaskStatus.IN_PROGRESS);
        });
    });

    it('should return 404 when updating non-existent task', () => {
      return request(app.getHttpServer())
        .patch('/tasks/invalid-id/status')
        .send({
          status: TaskStatus.DONE,
        })
        .expect(404);
    });
  });

  describe('DELETE /tasks/:id', () => {
    it('should delete a task', async () => {
      // Create a task first
      const createRes = await request(app.getHttpServer())
        .post('/tasks')
        .send({
          title: 'Task to Delete',
          description: 'Delete me',
        });

      const taskId = createRes.body.id;

      return request(app.getHttpServer())
        .delete(`/tasks/${taskId}`)
        .expect(200)
        .expect((res) => {
          expect(res.body.id).toBe(taskId);
        });
    });

    it('should return 404 when deleting non-existent task', () => {
      return request(app.getHttpServer())
        .delete('/tasks/invalid-id')
        .expect(404);
    });
  });

  describe('Workflow Integration', () => {
    it('should handle complete task workflow', async () => {
      // 1. Create task
      const createRes = await request(app.getHttpServer())
        .post('/tasks')
        .send({
          title: 'Complete Workflow',
          description: 'Test complete workflow',
        })
        .expect(201);

      const taskId = createRes.body.id;
      expect(createRes.body.status).toBe(TaskStatus.OPEN);

      // 2. Update to IN_PROGRESS
      const updateRes = await request(app.getHttpServer())
        .patch(`/tasks/${taskId}/status`)
        .send({ status: TaskStatus.IN_PROGRESS })
        .expect(200);

      expect(updateRes.body.status).toBe(TaskStatus.IN_PROGRESS);

      // 3. Update to DONE
      const doneRes = await request(app.getHttpServer())
        .patch(`/tasks/${taskId}/status`)
        .send({ status: TaskStatus.DONE })
        .expect(200);

      expect(doneRes.body.status).toBe(TaskStatus.DONE);

      // 4. Verify task exists and is DONE
      const getRes = await request(app.getHttpServer())
        .get(`/tasks/${taskId}`)
        .expect(200);

      expect(getRes.body.status).toBe(TaskStatus.DONE);

      // 5. Delete task
      await request(app.getHttpServer())
        .delete(`/tasks/${taskId}`)
        .expect(200);

      // 6. Verify task is deleted
      return request(app.getHttpServer())
        .get(`/tasks/${taskId}`)
        .expect(404);
    });
  });
});
