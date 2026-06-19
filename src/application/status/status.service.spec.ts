import { ForbiddenException } from '@nestjs/common';
import { StatusService } from './status.service';

describe('StatusService ownership', () => {
  let service: StatusService;

  beforeEach(() => {
    const model = {
      findOneAndUpdate: jest.fn(),
      findOne: jest.fn(),
    };

    service = new StatusService(model as any);
  });

  it('allows student to read own status', async () => {
    const expected = { studentId: 'student-1' };
    jest.spyOn(service, 'findByStudent').mockResolvedValue(expected as any);

    const result = await service.findByStudentForUser('student-1', {
      id: 'student-1',
      role: 'student',
    });

    expect(result).toEqual(expected);
  });

  it('denies student to read another status', async () => {
    await expect(
      service.findByStudentForUser('student-2', {
        id: 'student-1',
        role: 'student',
      }),
    ).rejects.toBeInstanceOf(ForbiddenException);
  });

  it('allows teacher to read any status', async () => {
    const expected = { studentId: 'student-2' };
    jest.spyOn(service, 'findByStudent').mockResolvedValue(expected as any);

    const result = await service.findByStudentForUser('student-2', {
      id: 'teacher-1',
      role: 'teacher',
    });

    expect(result).toEqual(expected);
  });
});
