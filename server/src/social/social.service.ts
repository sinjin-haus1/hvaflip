import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { SocialPost } from './social-post.schema';
import { CreateSocialPostInput, UpdateSocialPostInput } from './dto/social-post.dto';

@Injectable()
export class SocialService {
  constructor(@InjectModel(SocialPost.name) private socialPostModel: Model<SocialPost>) {}

  async create(userId: string, input: CreateSocialPostInput): Promise<SocialPost> {
    const postData: any = { ...input, userId };
    if (input.scheduledFor) {
      postData.scheduledFor = new Date(input.scheduledFor);
    }
    const post = new this.socialPostModel(postData);
    return post.save();
  }

  async findAllByUser(userId: string, limit = 20, offset = 0): Promise<SocialPost[]> {
    return this.socialPostModel
      .find({ userId })
      .sort({ createdAt: -1 })
      .skip(offset)
      .limit(limit)
      .exec();
  }

  async findById(id: string, userId: string): Promise<SocialPost> {
    const post = await this.socialPostModel.findOne({ _id: id, userId }).exec();
    if (!post) throw new NotFoundException('Social post not found');
    return post;
  }

  async update(id: string, userId: string, input: UpdateSocialPostInput): Promise<SocialPost> {
    const updateData: any = { ...input };
    if (input.scheduledFor) {
      updateData.scheduledFor = new Date(input.scheduledFor);
    }
    const post = await this.socialPostModel
      .findOneAndUpdate({ _id: id, userId }, { $set: updateData }, { new: true })
      .exec();
    if (!post) throw new NotFoundException('Social post not found');
    return post;
  }

  async delete(id: string, userId: string): Promise<boolean> {
    const result = await this.socialPostModel.deleteOne({ _id: id, userId }).exec();
    return result.deletedCount > 0;
  }
}