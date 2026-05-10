import { Resolver, Query, Mutation, Args, Context } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { HvacJob } from './hvac-job.schema';
import { HvacJobsService } from './hvac-jobs.service';
import { CreateHvacJobInput, UpdateHvacJobInput } from './dto/hvac-job.dto';
import { GqlAuthGuard } from '../auth/guards/gql-auth.guard';

@Resolver(() => HvacJob)
export class HvacJobsResolver {
  constructor(private readonly hvacJobsService: HvacJobsService) {}

  @Mutation(() => HvacJob)
  @UseGuards(GqlAuthGuard)
  async createHvacJob(
    @Context() context: any,
    @Args('input') input: CreateHvacJobInput,
  ): Promise<HvacJob> {
    return this.hvacJobsService.create(context.req.user.id, input);
  }

  @Query(() => [HvacJob])
  @UseGuards(GqlAuthGuard)
  async myHvacJobs(
    @Context() context: any,
    @Args('limit', { nullable: true }) limit?: number,
    @Args('offset', { nullable: true }) offset?: number,
  ): Promise<HvacJob[]> {
    return this.hvacJobsService.findAllByUser(context.req.user.id, limit || 20, offset || 0);
  }

  @Query(() => HvacJob)
  @UseGuards(GqlAuthGuard)
  async hvacJob(
    @Context() context: any,
    @Args('id') id: string,
  ): Promise<HvacJob> {
    return this.hvacJobsService.findById(id, context.req.user.id);
  }

  @Mutation(() => HvacJob)
  @UseGuards(GqlAuthGuard)
  async updateHvacJob(
    @Context() context: any,
    @Args('id') id: string,
    @Args('input') input: UpdateHvacJobInput,
  ): Promise<HvacJob> {
    return this.hvacJobsService.update(id, context.req.user.id, input);
  }

  @Mutation(() => Boolean)
  @UseGuards(GqlAuthGuard)
  async deleteHvacJob(
    @Context() context: any,
    @Args('id') id: string,
  ): Promise<boolean> {
    return this.hvacJobsService.delete(id, context.req.user.id);
  }
}