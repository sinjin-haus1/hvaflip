import { Resolver, Mutation, Args } from '@nestjs/graphql';
import { AuthService } from './auth.service';
import { AuthResponse, PasswordResetResponse } from '../accounts/dto/account.dto';
import { RegisterInput } from '../accounts/dto/account.dto';

@Resolver()
export class AuthResolver {
  constructor(private readonly authService: AuthService) {}

  @Mutation(() => AuthResponse)
  async login(
    @Args('email') email: string,
    @Args('password') password: string,
  ): Promise<AuthResponse> {
    return this.authService.login(email, password);
  }

  @Mutation(() => AuthResponse)
  async register(@Args('input') input: RegisterInput): Promise<AuthResponse> {
    return this.authService.register(input);
  }

  @Mutation(() => PasswordResetResponse)
  async requestPasswordReset(@Args('email') email: string): Promise<PasswordResetResponse> {
    return this.authService.requestPasswordReset(email);
  }

  @Mutation(() => PasswordResetResponse)
  async resetPassword(
    @Args('token') token: string,
    @Args('newPassword') newPassword: string,
  ): Promise<PasswordResetResponse> {
    return this.authService.resetPassword(token, newPassword);
  }
}