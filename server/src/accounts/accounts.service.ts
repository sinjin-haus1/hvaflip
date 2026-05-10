import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';
import { User } from './user.schema';
import { RegisterInput, UpdateProfileInput, UpdatePasswordInput } from './dto/account.dto';

@Injectable()
export class AccountsService {
  constructor(@InjectModel(User.name) private userModel: Model<User>) {}

  async create(input: RegisterInput): Promise<User> {
    const existingUser = await this.userModel.findOne({ email: input.email });
    if (existingUser) {
      throw new BadRequestException('Email already registered');
    }
    const hashedPassword = await bcrypt.hash(input.password, 10);
    const user = new this.userModel({ ...input, password: hashedPassword });
    return user.save();
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.userModel.findOne({ email }).exec();
  }

  async findById(id: string): Promise<User | null> {
    return this.userModel.findById(id).exec();
  }

  async getProfile(userId: string): Promise<User> {
    const user = await this.findById(userId);
    if (!user) throw new UnauthorizedException('User not found');
    return user;
  }

  async updateProfile(userId: string, input: UpdateProfileInput): Promise<User> {
    const user = await this.userModel
      .findByIdAndUpdate(userId, { $set: input }, { new: true })
      .exec();
    if (!user) throw new UnauthorizedException('User not found');
    return user;
  }

  async updatePassword(userId: string, input: UpdatePasswordInput): Promise<boolean> {
    const user = await this.findById(userId);
    if (!user) throw new UnauthorizedException('User not found');
    const isPasswordValid = await bcrypt.compare(input.currentPassword, user.password);
    if (!isPasswordValid) throw new UnauthorizedException('Current password is incorrect');
    const hashedPassword = await bcrypt.hash(input.newPassword, 10);
    await this.userModel.findByIdAndUpdate(userId, { $set: { password: hashedPassword } }).exec();
    return true;
  }

  async validateUser(email: string, password: string): Promise<User> {
    const user = await this.findByEmail(email);
    if (!user) throw new UnauthorizedException('Invalid credentials');
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) throw new UnauthorizedException('Invalid credentials');
    return user;
  }
}