import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { UpsertStatusDto } from './dto/upsert-status.dto';
import { StatusEntity, type StatusDocument } from '../../infrastructure/persistence/mongoose/schemas/status.schema';
import type { RequestUser } from '../../infrastructure/auth/request-user.type';

@Injectable()
export class StatusService {
  constructor(
    @InjectModel(StatusEntity.name)
    private readonly statusModel: Model<StatusDocument>,
  ) {}

  private assertStudentOwnership(requestUser: RequestUser, studentId: string) {
    if (requestUser.role === 'student' && requestUser.id !== studentId) {
      throw new ForbiddenException('Students can only access their own data');
    }
  }

  async upsert(payload: UpsertStatusDto) {
    const doc = await this.statusModel
      .findOneAndUpdate(
        { studentId: new Types.ObjectId(payload.studentId) },
        {
          studentId: new Types.ObjectId(payload.studentId),
          ...(payload.testId ? { testId: new Types.ObjectId(payload.testId) } : {}),
          ...(payload.observation ? { observation: payload.observation } : {}),
          ...(payload.comparison ? { comparison: payload.comparison } : {}),
          ...(payload.clasification ? { clasification: payload.clasification } : {}),
          ...(payload.description ? { description: payload.description } : {}),
        },
        { upsert: true, new: true, setDefaultsOnInsert: true },
      )
      .exec();

    return doc;
  }

  async findByStudent(studentId: string) {
    const doc = await this.statusModel
      .findOne({ studentId: new Types.ObjectId(studentId) })
      .exec();

    if (!doc) {
      throw new NotFoundException('Status not found for student');
    }

    return doc;
  }

  async findByStudentForUser(studentId: string, requestUser: RequestUser) {
    this.assertStudentOwnership(requestUser, studentId);
    return this.findByStudent(studentId);
  }
}
