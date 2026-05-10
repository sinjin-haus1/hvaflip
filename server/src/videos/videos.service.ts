import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Video } from './video.schema';
import { CreateVideoInput, UpdateVideoInput } from './dto/video.dto';

@Injectable()
export class VideosService {
  constructor(@InjectModel(Video.name) private videoModel: Model<Video>) {}

  async create(userId: string, input: CreateVideoInput): Promise<Video> {
    const video = new this.videoModel({ ...input, userId });
    return video.save();
  }

  async findAllByUser(userId: string, limit = 20, offset = 0): Promise<Video[]> {
    return this.videoModel
      .find({ userId })
      .sort({ createdAt: -1 })
      .skip(offset)
      .limit(limit)
      .exec();
  }

  async findById(id: string, userId: string): Promise<Video> {
    const video = await this.videoModel.findOne({ _id: id, userId }).exec();
    if (!video) throw new NotFoundException('Video not found');
    return video;
  }

  async update(id: string, userId: string, input: UpdateVideoInput): Promise<Video> {
    const video = await this.videoModel
      .findOneAndUpdate({ _id: id, userId }, { $set: input }, { new: true })
      .exec();
    if (!video) throw new NotFoundException('Video not found');
    return video;
  }

  async delete(id: string, userId: string): Promise<boolean> {
    const result = await this.videoModel.deleteOne({ _id: id, userId }).exec();
    return result.deletedCount > 0;
  }

  async updateStatus(id: string, userId: string, status: any): Promise<Video> {
    return this.update(id, userId, { status } as any);
  }
}