import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateSceneDto } from './dto/create-scene.dto';
import { UpdateSceneDto } from './dto/update-scene.dto';
import { Scene, type SceneDocument } from '../../infrastructure/persistence/mongoose/schemas/scene.schema';

@Injectable()
export class ScenesService {
  constructor(
    @InjectModel(Scene.name)
    private readonly sceneModel: Model<SceneDocument>,
  ) {}

  async create(payload: CreateSceneDto) {
    return this.sceneModel.create(payload);
  }

  async findAll() {
    return this.sceneModel.find().sort({ createdAt: -1 }).exec();
  }

  async findOneById(id: string) {
    const scene = await this.sceneModel.findById(id).exec();
    if (!scene) {
      throw new NotFoundException('Scene not found');
    }
    return scene;
  }

  async update(id: string, payload: UpdateSceneDto) {
    const scene = await this.sceneModel
      .findByIdAndUpdate(id, payload, { new: true })
      .exec();

    if (!scene) {
      throw new NotFoundException('Scene not found');
    }

    return scene;
  }

  async delete(id: string) {
    const scene = await this.sceneModel.findByIdAndDelete(id).exec();
    if (!scene) {
      throw new NotFoundException('Scene not found');
    }
    return { deleted: true };
  }
}
