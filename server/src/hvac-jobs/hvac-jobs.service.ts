import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { HvacJob } from './hvac-job.schema';
import { CreateHvacJobInput, UpdateHvacJobInput } from './dto/hvac-job.dto';

@Injectable()
export class HvacJobsService {
  constructor(@InjectModel(HvacJob.name) private hvacJobModel: Model<HvacJob>) {}

  async create(userId: string, input: CreateHvacJobInput): Promise<HvacJob> {
    const job = new this.hvacJobModel({ ...input, userId });
    return job.save();
  }

  async findAllByUser(userId: string, limit = 20, offset = 0): Promise<HvacJob[]> {
    return this.hvacJobModel
      .find({ userId })
      .sort({ createdAt: -1 })
      .skip(offset)
      .limit(limit)
      .exec();
  }

  async findById(id: string, userId: string): Promise<HvacJob> {
    const job = await this.hvacJobModel.findOne({ _id: id, userId }).exec();
    if (!job) throw new NotFoundException('Job not found');
    return job;
  }

  async update(id: string, userId: string, input: UpdateHvacJobInput): Promise<HvacJob> {
    const job = await this.hvacJobModel
      .findOneAndUpdate({ _id: id, userId }, { $set: input }, { new: true })
      .exec();
    if (!job) throw new NotFoundException('Job not found');
    return job;
  }

  async delete(id: string, userId: string): Promise<boolean> {
    const result = await this.hvacJobModel.deleteOne({ _id: id, userId }).exec();
    return result.deletedCount > 0;
  }

  async uploadBeforeImage(jobId: string, userId: string, imageUrl: string): Promise<HvacJob> {
    return this.update(jobId, userId, { beforeImageUrl: imageUrl } as any);
  }

  async uploadAfterImage(jobId: string, userId: string, imageUrl: string): Promise<HvacJob> {
    return this.update(jobId, userId, { afterImageUrl: imageUrl } as any);
  }
}