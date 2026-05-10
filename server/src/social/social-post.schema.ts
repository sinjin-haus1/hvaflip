import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { Field, ObjectType, ID } from '@nestjs/graphql';

export enum SocialPlatform {
  TIKTOK = 'tiktok',
  YOUTUBE = 'youtube',
  INSTAGRAM = 'instagram',
  FACEBOOK = 'facebook',
}

export enum PostStatus {
  PENDING = 'pending',
  POSTED = 'posted',
  FAILED = 'failed',
}

@ObjectType()
@Schema({ timestamps: true })
export class SocialPost extends Document {
  @Field(() => ID)
  _id: string;

  @Field()
  @Prop({ required: true })
  title: string;

  @Field(() => SocialPlatform)
  @Prop({ required: true, enum: SocialPlatform })
  platform: SocialPlatform;

  @Field(() => PostStatus)
  @Prop({ required: true, enum: PostStatus, default: PostStatus.PENDING })
  status: PostStatus;

  @Field({ nullable: true })
  @Prop()
  videoId?: string;

  @Field({ nullable: true })
  @Prop()
  caption?: string;

  @Field({ nullable: true })
  @Prop()
  hashtags?: string;

  @Field({ nullable: true })
  @Prop()
  externalPostId?: string;

  @Field({ nullable: true })
  @Prop()
  postUrl?: string;

  @Field({ nullable: true })
  @Prop()
  postedAt?: Date;

  @Field({ nullable: true })
  @Prop()
  scheduledFor?: Date;

  @Field(() => String)
  @Prop({ type: Types.ObjectId, required: true })
  userId: Types.ObjectId;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}

export const SocialPostSchema = SchemaFactory.createForClass(SocialPost);