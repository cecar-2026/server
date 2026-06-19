import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, SchemaTypes, Types } from 'mongoose';

export type TestDocument = HydratedDocument<TestEntity>;

@Schema({ timestamps: true, versionKey: false, collection: 'tests' })
export class TestEntity {
  @Prop({ required: true, trim: true })
  name!: string;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId!: Types.ObjectId;

  @Prop({ default: 0 })
  assessment!: number;

  @Prop({ default: '' })
  percentile!: string;

  @Prop()
  dateInit?: Date;

  @Prop()
  dateEnd?: Date;

  @Prop()
  date?: Date;

  @Prop({ type: SchemaTypes.Mixed, default: {} })
  indicators!: Record<string, unknown>;

  @Prop({ type: SchemaTypes.Mixed, default: {} })
  dimensions!: Record<string, unknown>;

  createdAt?: Date;
  updatedAt?: Date;
}

export const TestSchema = SchemaFactory.createForClass(TestEntity);
