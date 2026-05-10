import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { Field, ObjectType, ID } from '@nestjs/graphql';
import { User } from '../accounts/user.schema';

export enum VideoStatus {
  PENDING = 'pending',
  PROCESSING = 'processing',
  COMPLETED = 'completed',
  FAILED = 'failed',
}

export enum VideoStyle {
  BEFORE_AFTER = 'before_after',
  TRANSITION = 'transition',
  TIMELAPSE = 'timelapse',
  COMPARISON = 'comparison',
}

@ObjectType()
@Schema({ timestamps: true })
export class Video extends Document {
  @Field(() => ID)
  _id: string;

  @Field()
  @Prop({ required: true })
  title: string;

  @Field(() => VideoStatus)
  @Prop({ required: true, enum: VideoStatus, default: VideoStatus.PENDING })
  status: VideoStatus;

  @Field(() => VideoStyle)
  @Prop({ required: true, enum: VideoStyle })
  style: VideoStyle;

  @Field({ nullable: true })
  @Prop()
  beforeImageUrl?: string;

  @Field({ nullable: true })
  @Prop()
  afterImageUrl?: string;

  @Field({ nullable: true })
  @Prop()
  script?: string;

  @Field({ nullable: true })
  @Prop()
  voiceoverUrl?: string;

  @Field({ nullable: true })
  @Prop()
  finalVideoUrl?: string;

  @Field({ nullable: true })
  @Prop()
  thumbnailUrl?: string;

  @Field(() => String)
  @Prop({ type: Types.ObjectId, ref: User.name, required: true })
  userId: Types.ObjectId;

  @Field({ nullable: true })
  @Prop()
  jobId?: string;

  @Field({ nullable: true })
  @Prop()
  caption?: string;

  @Field({ nullable: true })
  @Prop()
  hashtags?: string;

  @Field({ nullable: true })
  @Prop()
  duration?: number;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}

export const VideoSchema = SchemaFactory.createForClass(Video);