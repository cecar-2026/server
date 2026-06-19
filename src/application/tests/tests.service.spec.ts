import { ForbiddenException, NotFoundException } from '@nestjs/common';
import { TestsService } from './tests.service';

describe('TestsService ownership', () => {
  let service: TestsService;

  beforeEach(() => {
    const model = {
      findById: jest.fn(),
      find: jest.fn(),
    };

    service = new TestsService(model as any);
  });

  it('allows student to list own tests', async () => {
    const expected = [{ id: 't1' }];
    jest.spyOn(service, 'findByStudent').mockResolvedValue(expected as any);

    const result = await service.findByStudentForUser('student-1', {
      id: 'student-1',
      role: 'student',
    });

    expect(result).toEqual(expected);
  });

  it('denies student when requesting another student tests', async () => {
    await expect(
      service.findByStudentForUser('student-2', {
        id: 'student-1',
        role: 'student',
      }),
    ).rejects.toBeInstanceOf(ForbiddenException);
  });

  it('allows admin to request any student tests', async () => {
    const expected = [{ id: 't2' }];
    jest.spyOn(service, 'findByStudent').mockResolvedValue(expected as any);

    const result = await service.findByStudentForUser('student-2', {
      id: 'admin-1',
      role: 'admin',
    });

    expect(result).toEqual(expected);
  });

  it('denies student when reading a test owned by other user', async () => {
    jest.spyOn(service, 'findOne').mockResolvedValue({ userId: 'student-2' } as any);

    await expect(
      service.findOneForUser('test-1', {
        id: 'student-1',
        role: 'student',
      }),
    ).rejects.toBeInstanceOf(ForbiddenException);
  });

  it('propagates NotFoundException in findOneForUser', async () => {
    jest.spyOn(service, 'findOne').mockRejectedValue(new NotFoundException('Test not found'));

    await expect(
      service.findOneForUser('missing-test', {
        id: 'admin-1',
        role: 'admin',
      }),
    ).rejects.toBeInstanceOf(NotFoundException);
  });
});
