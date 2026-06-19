import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type SceneDocument = HydratedDocument<Scene>;

@Schema({ timestamps: true, versionKey: false })
export class Scene {
  @Prop({ required: true, trim: true })
  title!: string;

  @Prop({ default: '' })
  background!: string;

  @Prop({ type: [String], default: [] })
  hiperObjects!: string[];

  @Prop({ default: '' })
  level!: string;

  @Prop({ default: '' })
  competence!: string;

  @Prop({ default: '' })
  skill!: string;

  @Prop({ type: [String], default: [] })
  minigame!: string[];

  createdAt?: Date;
  updatedAt?: Date;
}

export const SceneSchema = SchemaFactory.createForClass(Scene);
