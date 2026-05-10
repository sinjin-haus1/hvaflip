import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { Field, ObjectType, ID } from '@nestjs/graphql';
import { User } from '../accounts/user.schema';

export enum JobType {
  INSTALLATION = 'installation',
  REPAIR = 'repair',
  MAINTENANCE = 'maintenance',
  INSPECTION = 'inspection',
}

export enum JobStatus {
  PENDING = 'pending',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

@ObjectType()
@Schema({ timestamps: true })
export class HvacJob extends Document {
  @Field(() => ID)
  _id: string;

  @Field()
  @Prop({ required: true })
  title: string;

  @Field()
  @Prop({ required: true })
  description: string;

  @Field(() => JobType)
  @Prop({ required: true, enum: JobType })
  jobType: JobType;

  @Field(() => JobStatus)
  @Prop({ required: true, enum: JobStatus, default: JobStatus.PENDING })
  status: JobStatus;

  @Field({ nullable: true })
  @Prop()
  address?: string;

  @Field({ nullable: true })
  @Prop()
  city?: string;

  @Field({ nullable: true })
  @Prop()
  state?: string;

  @Field({ nullable: true })
  @Prop()
  zipCode?: string;

  @Field({ nullable: true })
  @Prop()
  beforeImageUrl?: string;

  @Field({ nullable: true })
  @Prop()
  afterImageUrl?: string;

  @Field({ nullable: true })
  @Prop()
  beforeVideoUrl?: string;

  @Field({ nullable: true })
  @Prop()
  afterVideoUrl?: string;

  @Field(() => String)
  @Prop({ type: Types.ObjectId, ref: User.name, required: true })
  userId: Types.ObjectId;

  @Field({ nullable: true })
  @Prop()
  customerName?: string;

  @Field({ nullable: true })
  @Prop()
  customerPhone?: string;

  @Field({ nullable: true })
  @Prop()
  customerEmail?: string;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}

export const HvacJobSchema = SchemaFactory.createForClass(HvacJob);