import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { AddIntroductionDto } from './dto/add-introduction.dto';
import { CreateHistoryDto } from './dto/create-history.dto';
import { UpdateHistoryDto } from './dto/update-history.dto';
import { History, type HistoryDocument } from '../../infrastructure/persistence/mongoose/schemas/history.schema';

@Injectable()
export class HistoriesService {
  constructor(
    @InjectModel(History.name)
    private readonly historyModel: Model<HistoryDocument>,
  ) {}

  async create(payload: CreateHistoryDto) {
    const doc = await this.historyModel.create({
      name: payload.name,
      competence: payload.competence ?? 'PC',
      introductions: payload.introductions ?? [],
      sceneIds: [],
    });
    return doc;
  }

  async findAll() {
    return this.historyModel.find().sort({ createdAt: -1 }).populate('sceneIds').exec();
  }

  async findOne(id: string) {
    const doc = await this.historyModel.findById(id).populate('sceneIds').exec();
    if (!doc) {
      throw new NotFoundException('History not found');
    }
    return doc;
  }

  async update(id: string, payload: UpdateHistoryDto) {
    const updatePayload: Record<string, unknown> = { ...payload };
    if (payload.sceneIds) {
      updatePayload.sceneIds = payload.sceneIds.map((sceneId) => new Types.ObjectId(sceneId));
    }

    const doc = await this.historyModel
      .findByIdAndUpdate(id, updatePayload, { new: true })
      .populate('sceneIds')
      .exec();

    if (!doc) {
      throw new NotFoundException('History not found');
    }

    return doc;
  }

  async delete(id: string) {
    const doc = await this.historyModel.findByIdAndDelete(id).exec();
    if (!doc) {
      throw new NotFoundException('History not found');
    }
    return { deleted: true };
  }

  async addIntroduction(historyId: string, payload: AddIntroductionDto) {
    const doc = await this.historyModel
      .findByIdAndUpdate(
        historyId,
        {
          $push: {
            introductions: {
              title: payload.title,
              background: payload.background ?? '',
            },
          },
        },
        { new: true },
      )
      .populate('sceneIds')
      .exec();

    if (!doc) {
      throw new NotFoundException('History not found');
    }

    return doc;
  }

  async removeIntroduction(historyId: string, introductionId: string) {
    const doc = await this.historyModel
      .findByIdAndUpdate(
        historyId,
        { $pull: { introductions: { _id: new Types.ObjectId(introductionId) } } },
        { new: true },
      )
      .populate('sceneIds')
      .exec();

    if (!doc) {
      throw new NotFoundException('History not found');
    }

    return doc;
  }
}
