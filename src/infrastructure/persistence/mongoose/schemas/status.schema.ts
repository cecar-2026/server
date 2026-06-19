import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, SchemaTypes, Types } from 'mongoose';

export type StatusDocument = HydratedDocument<StatusEntity>;

@Schema({ timestamps: true, versionKey: false, collection: 'status' })
export class StatusEntity {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true, index: true })
  studentId!: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'TestEntity' })
  testId?: Types.ObjectId;

  @Prop({ type: SchemaTypes.Mixed, default: {} })
  observation!: Record<string, boolean>;

  @Prop({ type: SchemaTypes.Mixed, default: {} })
  comparison!: Record<string, boolean>;

  @Prop({ type: SchemaTypes.Mixed, default: {} })
  clasification!: Record<string, boolean>;

  @Prop({ type: SchemaTypes.Mixed, default: {} })
  description!: Record<string, boolean>;

  createdAt?: Date;
  updatedAt?: Date;
}

export const StatusSchema = SchemaFactory.createForClass(StatusEntity);
