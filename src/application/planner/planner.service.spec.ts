import { ForbiddenException } from '@nestjs/common';
import { PlannerService } from './planner.service';

describe('PlannerService ownership', () => {
  let service: PlannerService;

  beforeEach(() => {
    const planModel = {
      create: jest.fn(),
      find: jest.fn(),
    };

    const historyModel = {
      findById: jest.fn(),
    };

    service = new PlannerService(planModel as any, historyModel as any);
  });

  it('allows student to read own plan', async () => {
    const expected = [{ id: 'p1' }];
    jest.spyOn(service, 'findStudentPlan').mockResolvedValue(expected as any);

    const result = await service.findStudentPlanForUser('student-1', {
      id: 'student-1',
      role: 'student',
    });

    expect(result).toEqual(expected);
  });

  it('denies student to read another student plan', async () => {
    await expect(
      service.findStudentPlanForUser('student-2', {
        id: 'student-1',
        role: 'student',
      }),
    ).rejects.toBeInstanceOf(ForbiddenException);
  });

  it('allows admin to read any student plan', async () => {
    const expected = [{ id: 'p2' }];
    jest.spyOn(service, 'findStudentPlan').mockResolvedValue(expected as any);

    const result = await service.findStudentPlanForUser('student-2', {
      id: 'admin-1',
      role: 'admin',
    });

    expect(result).toEqual(expected);
  });
});
