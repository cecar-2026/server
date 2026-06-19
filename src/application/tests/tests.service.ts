import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { CreateTestDto } from './dto/create-test.dto';
import { UpdateTestDto } from './dto/update-test.dto';
import { TestEntity, type TestDocument } from '../../infrastructure/persistence/mongoose/schemas/test.schema';
import type { RequestUser } from '../../infrastructure/auth/request-user.type';

@Injectable()
export class TestsService {
  constructor(
    @InjectModel(TestEntity.name)
    private readonly testModel: Model<TestDocument>,
  ) {}

  private assertStudentOwnership(requestUser: RequestUser, studentId: string) {
    if (requestUser.role === 'student' && requestUser.id !== studentId) {
      throw new ForbiddenException('Students can only access their own data');
    }
  }

  private extractOwnerId(value: unknown): string | undefined {
    if (!value) return undefined;

    if (typeof value === 'string') {
      return value;
    }

    if (typeof value === 'object') {
      const withId = value as { _id?: unknown; id?: unknown };
      if (withId._id && typeof (withId._id as { toString?: () => string }).toString === 'function') {
        return (withId._id as { toString: () => string }).toString();
      }
      if (typeof withId.id === 'string') {
        return withId.id;
      }
      if (typeof (value as { toString?: () => string }).toString === 'function') {
        return (value as { toString: () => string }).toString();
      }
    }

    return undefined;
  }

  async create(payload: CreateTestDto) {
    const doc = await this.testModel.create({
      name: payload.name,
      userId: new Types.ObjectId(payload.userId),
      assessment: payload.assessment ?? 0,
      percentile: payload.percentile ?? '',
      dateInit: payload.dateInit ? new Date(payload.dateInit) : undefined,
      dateEnd: payload.dateEnd ? new Date(payload.dateEnd) : undefined,
      date: payload.date ? new Date(payload.date) : undefined,
    });

    return doc;
  }

  async findAll() {
    return this.testModel.find().sort({ createdAt: -1 }).populate('userId').exec();
  }

  async findOne(id: string) {
    const doc = await this.testModel.findById(id).populate('userId').exec();
    if (!doc) {
      throw new NotFoundException('Test not found');
    }
    return doc;
  }

  async findOneForUser(id: string, requestUser: RequestUser) {
    const test = await this.findOne(id);

    if (requestUser.role === 'student') {
      const ownerId = this.extractOwnerId(test.userId);
      if (ownerId !== requestUser.id) {
        throw new ForbiddenException('Students can only access their own data');
      }
    }

    return test;
  }

  async update(id: string, payload: UpdateTestDto) {
    const updatePayload: Record<string, unknown> = { ...payload };
    if (payload.dateInit) updatePayload.dateInit = new Date(payload.dateInit);
    if (payload.dateEnd) updatePayload.dateEnd = new Date(payload.dateEnd);
    if (payload.date) updatePayload.date = new Date(payload.date);

    const doc = await this.testModel
      .findByIdAndUpdate(id, updatePayload, { new: true })
      .populate('userId')
      .exec();

    if (!doc) {
      throw new NotFoundException('Test not found');
    }

    return doc;
  }

  async delete(id: string) {
    const doc = await this.testModel.findByIdAndDelete(id).exec();
    if (!doc) {
      throw new NotFoundException('Test not found');
    }
    return { deleted: true };
  }

  async findByStudent(studentId: string) {
    return this.testModel
      .find({ userId: new Types.ObjectId(studentId) })
      .sort({ createdAt: -1 })
      .exec();
  }

  async findByStudentForUser(studentId: string, requestUser: RequestUser) {
    this.assertStudentOwnership(requestUser, studentId);
    return this.findByStudent(studentId);
  }
}
