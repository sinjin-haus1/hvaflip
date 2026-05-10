import { Resolver, Query, Mutation, Args, Context } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { User } from './user.schema';
import { AccountsService } from './accounts.service';
import { UpdateProfileInput, UpdatePasswordInput } from './dto/account.dto';
import { GqlAuthGuard } from '../auth/guards/gql-auth.guard';

@Resolver(() => User)
export class AccountsResolver {
  constructor(private readonly accountsService: AccountsService) {}

  @Query(() => User)
  @UseGuards(GqlAuthGuard)
  async me(@Context() context: any): Promise<User> {
    return this.accountsService.getProfile(context.req.user.id);
  }

  @Mutation(() => User)
  @UseGuards(GqlAuthGuard)
  async updateProfile(
    @Context() context: any,
    @Args('input') input: UpdateProfileInput,
  ): Promise<User> {
    return this.accountsService.updateProfile(context.req.user.id, input);
  }

  @Mutation(() => Boolean)
  @UseGuards(GqlAuthGuard)
  async updatePassword(
    @Context() context: any,
    @Args('input') input: UpdatePasswordInput,
  ): Promise<boolean> {
    return this.accountsService.updatePassword(context.req.user.id, input);
  }
}