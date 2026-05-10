import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { AccountsService } from '../accounts/accounts.service';
import { User } from '../accounts/user.schema';
import { AuthResponse, PasswordResetResponse } from '../accounts/dto/account.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly accountsService: AccountsService,
    private readonly jwtService: JwtService,
  ) {}

  async login(email: string, password: string): Promise<AuthResponse> {
    const user = await this.accountsService.validateUser(email, password);
    const payload = { sub: user._id, email: user.email, role: user.role };
    return {
      accessToken: this.jwtService.sign(payload),
      user,
    };
  }

  async register(input: any): Promise<AuthResponse> {
    const user = await this.accountsService.create(input);
    const payload = { sub: user._id, email: user.email, role: user.role };
    return {
      accessToken: this.jwtService.sign(payload),
      user,
    };
  }

  async requestPasswordReset(email: string): Promise<PasswordResetResponse> {
    const user = await this.accountsService.findByEmail(email);
    if (!user) {
      return { success: true, message: 'If email exists, reset instructions were sent' };
    }
    // TODO: Implement email sending with reset token
    // For now, return success to prevent email enumeration
    return { success: true, message: 'If email exists, reset instructions were sent' };
  }

  async resetPassword(token: string, newPassword: string): Promise<PasswordResetResponse> {
    // TODO: Implement token validation and password reset
    return { success: false, message: 'Password reset not yet implemented' };
  }

  async validateToken(token: string): Promise<any> {
    try {
      return this.jwtService.verify(token);
    } catch {
      throw new UnauthorizedException('Invalid token');
    }
  }
}