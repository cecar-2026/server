import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type PlanDocument = HydratedDocument<PlanEntity>;

@Schema({ timestamps: true, versionKey: false, collection: 'plans' })
export class PlanEntity {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true, index: true })
  studentId!: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'History', required: true })
  historyId!: Types.ObjectId;

  @Prop({ type: [String], default: [] })
  steps!: string[];

  @Prop({ default: 'auto' })
  source!: 'auto' | 'manual';

  createdAt?: Date;
  updatedAt?: Date;
}

export const PlanSchema = SchemaFactory.createForClass(PlanEntity);
