import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type HistoryDocument = HydratedDocument<History>;

@Schema({ _id: false })
export class Introduction {
  @Prop({ required: true, trim: true })
  title!: string;

  @Prop({ default: '' })
  background!: string;
}

const IntroductionSchema = SchemaFactory.createForClass(Introduction);

@Schema({ timestamps: true, versionKey: false })
export class History {
  @Prop({ required: true, trim: true })
  name!: string;

  @Prop({ required: true, trim: true, default: 'PC' })
  competence!: string;

  @Prop({ type: [IntroductionSchema], default: [] })
  introductions!: Introduction[];

  @Prop({ type: [{ type: Types.ObjectId, ref: 'Scene' }], default: [] })
  sceneIds!: Types.ObjectId[];

  createdAt?: Date;
  updatedAt?: Date;
}

export const HistorySchema = SchemaFactory.createForClass(History);
