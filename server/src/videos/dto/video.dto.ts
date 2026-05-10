import { ObjectType, Field, InputType, ID, Int } from '@nestjs/graphql';
import { IsEnum, IsOptional, IsString, IsNumber } from 'class-validator';
import { VideoStatus, VideoStyle } from '../video.schema';

@InputType()
export class CreateVideoInput {
  @Field()
  @IsString()
  title: string;

  @Field(() => VideoStyle)
  @IsEnum(VideoStyle)
  style: VideoStyle;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  beforeImageUrl?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  afterImageUrl?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  script?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  caption?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  hashtags?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  jobId?: string;
}

@InputType()
export class UpdateVideoInput {
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  title?: string;

  @Field(() => VideoStatus, { nullable: true })
  @IsOptional()
  @IsEnum(VideoStatus)
  status?: VideoStatus;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  beforeImageUrl?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  afterImageUrl?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  script?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  voiceoverUrl?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  finalVideoUrl?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  thumbnailUrl?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  caption?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  hashtags?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsNumber()
  duration?: number;
}

@ObjectType()
export class VideoConnection {
  @Field(() => [Video])
  videos: Video[];

  @Field(() => Int)
  totalCount: number;
}