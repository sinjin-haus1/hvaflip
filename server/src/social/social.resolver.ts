import { Resolver, Query, Mutation, Args, Context } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { SocialPost } from './social-post.schema';
import { SocialService } from './social.service';
import { CreateSocialPostInput, UpdateSocialPostInput } from './dto/social-post.dto';
import { GqlAuthGuard } from '../auth/guards/gql-auth.guard';

@Resolver(() => SocialPost)
export class SocialResolver {
  constructor(private readonly socialService: SocialService) {}

  @Mutation(() => SocialPost)
  @UseGuards(GqlAuthGuard)
  async createSocialPost(
    @Context() context: any,
    @Args('input') input: CreateSocialPostInput,
  ): Promise<SocialPost> {
    return this.socialService.create(context.req.user.id, input);
  }

  @Query(() => [SocialPost])
  @UseGuards(GqlAuthGuard)
  async mySocialPosts(
    @Context() context: any,
    @Args('limit', { nullable: true }) limit?: number,
    @Args('offset', { nullable: true }) offset?: number,
  ): Promise<SocialPost[]> {
    return this.socialService.findAllByUser(context.req.user.id, limit || 20, offset || 0);
  }

  @Query(() => SocialPost)
  @UseGuards(GqlAuthGuard)
  async socialPost(
    @Context() context: any,
    @Args('id') id: string,
  ): Promise<SocialPost> {
    return this.socialService.findById(id, context.req.user.id);
  }

  @Mutation(() => SocialPost)
  @UseGuards(GqlAuthGuard)
  async updateSocialPost(
    @Context() context: any,
    @Args('id') id: string,
    @Args('input') input: UpdateSocialPostInput,
  ): Promise<SocialPost> {
    return this.socialService.update(id, context.req.user.id, input);
  }

  @Mutation(() => Boolean)
  @UseGuards(GqlAuthGuard)
  async deleteSocialPost(
    @Context() context: any,
    @Args('id') id: string,
  ): Promise<boolean> {
    return this.socialService.delete(id, context.req.user.id);
  }
}