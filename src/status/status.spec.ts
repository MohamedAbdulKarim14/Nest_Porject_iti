import { Test, TestingModule } from '@nestjs/testing';
import { StatusService } from './status.service';
import { TaskStatus } from '../common/enums/task-status.enum';

describe('StatusService', () => {
  let service: StatusService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [StatusService],
    }).compile();

    service = module.get<StatusService>(StatusService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('getAvailableStatuses', () => {
    it('should return all task statuses', () => {
      const statuses = service.getAvailableStatuses();

      expect(statuses).toContain(TaskStatus.OPEN);
      expect(statuses).toContain(TaskStatus.IN_PROGRESS);
      expect(statuses).toContain(TaskStatus.DONE);
      expect(statuses).toHaveLength(3);
    });
  });

  describe('isValidStatus', () => {
    it('should return true for valid statuses', () => {
      expect(service.isValidStatus(TaskStatus.OPEN)).toBe(true);
      expect(service.isValidStatus(TaskStatus.IN_PROGRESS)).toBe(true);
      expect(service.isValidStatus(TaskStatus.DONE)).toBe(true);
    });

    it('should return false for invalid statuses', () => {
      expect(service.isValidStatus('INVALID')).toBe(false);
      expect(service.isValidStatus('PENDING')).toBe(false);
    });
  });

  describe('getNextStatus', () => {
    it('should return IN_PROGRESS for OPEN status', () => {
      const nextStatus = service.getNextStatus(TaskStatus.OPEN);
      expect(nextStatus).toBe(TaskStatus.IN_PROGRESS);
    });

    it('should return DONE for IN_PROGRESS status', () => {
      const nextStatus = service.getNextStatus(TaskStatus.IN_PROGRESS);
      expect(nextStatus).toBe(TaskStatus.DONE);
    });

    it('should return null for DONE status', () => {
      const nextStatus = service.getNextStatus(TaskStatus.DONE);
      expect(nextStatus).toBeNull();
    });
  });
});
