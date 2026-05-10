import { ObjectType, Field, InputType, ID, Int } from '@nestjs/graphql';
import { IsEnum, IsOptional, IsString } from 'class-validator';
import { JobType, JobStatus } from '../hvac-job.schema';

@InputType()
export class CreateHvacJobInput {
  @Field()
  @IsString()
  title: string;

  @Field()
  @IsString()
  description: string;

  @Field(() => JobType)
  @IsEnum(JobType)
  jobType: JobType;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  address?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  city?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  state?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  zipCode?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  customerName?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  customerPhone?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  customerEmail?: string;
}

@InputType()
export class UpdateHvacJobInput {
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  title?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  description?: string;

  @Field(() => JobType, { nullable: true })
  @IsOptional()
  @IsEnum(JobType)
  jobType?: JobType;

  @Field(() => JobStatus, { nullable: true })
  @IsOptional()
  @IsEnum(JobStatus)
  status?: JobStatus;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  address?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  city?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  state?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  zipCode?: string;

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
  beforeVideoUrl?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  afterVideoUrl?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  customerName?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  customerPhone?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  customerEmail?: string;
}

@ObjectType()
export class HvacJobConnection {
  @Field(() => [HvacJob])
  jobs: HvacJob[];

  @Field(() => Int)
  totalCount: number;
}