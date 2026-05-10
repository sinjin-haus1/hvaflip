import { ObjectType, Field, InputType, ID, Int } from '@nestjs/graphql';
import { IsEnum, IsOptional, IsString } from 'class-validator';
import { SocialPlatform, PostStatus } from '../social-post.schema';

@InputType()
export class CreateSocialPostInput {
  @Field()
  @IsString()
  title: string;

  @Field(() => SocialPlatform)
  @IsEnum(SocialPlatform)
  platform: SocialPlatform;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  videoId?: string;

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
  scheduledFor?: string;
}

@InputType()
export class UpdateSocialPostInput {
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  title?: string;

  @Field(() => PostStatus, { nullable: true })
  @IsOptional()
  @IsEnum(PostStatus)
  status?: PostStatus;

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
  externalPostId?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  postUrl?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  scheduledFor?: string;
}