import { Resolver, Query, Mutation, Args, Context } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { Video } from './video.schema';
import { VideosService } from './videos.service';
import { CreateVideoInput, UpdateVideoInput } from './dto/video.dto';
import { GqlAuthGuard } from '../auth/guards/gql-auth.guard';

@Resolver(() => Video)
export class VideosResolver {
  constructor(private readonly videosService: VideosService) {}

  @Mutation(() => Video)
  @UseGuards(GqlAuthGuard)
  async createVideo(
    @Context() context: any,
    @Args('input') input: CreateVideoInput,
  ): Promise<Video> {
    return this.videosService.create(context.req.user.id, input);
  }

  @Query(() => [Video])
  @UseGuards(GqlAuthGuard)
  async myVideos(
    @Context() context: any,
    @Args('limit', { nullable: true }) limit?: number,
    @Args('offset', { nullable: true }) offset?: number,
  ): Promise<Video[]> {
    return this.videosService.findAllByUser(context.req.user.id, limit || 20, offset || 0);
  }

  @Query(() => Video)
  @UseGuards(GqlAuthGuard)
  async video(
    @Context() context: any,
    @Args('id') id: string,
  ): Promise<Video> {
    return this.videosService.findById(id, context.req.user.id);
  }

  @Mutation(() => Video)
  @UseGuards(GqlAuthGuard)
  async updateVideo(
    @Context() context: any,
    @Args('id') id: string,
    @Args('input') input: UpdateVideoInput,
  ): Promise<Video> {
    return this.videosService.update(id, context.req.user.id, input);
  }

  @Mutation(() => Boolean)
  @UseGuards(GqlAuthGuard)
  async deleteVideo(
    @Context() context: any,
    @Args('id') id: string,
  ): Promise<boolean> {
    return this.videosService.delete(id, context.req.user.id);
  }
}