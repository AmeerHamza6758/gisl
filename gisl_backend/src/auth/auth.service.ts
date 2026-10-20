import {
  BadRequestException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LoginDto, UpdatePasswordDto, AuthResponseDto } from './dto/auth.dto.js';
import { UserEntity } from './entities/user.entity.js';
import { HashingService } from '../common/services/hashing.service.js';
import { TokenService } from '../common/services/token.service.js';
import { Tokens } from '../common/interfaces/jwt-payload.interface.js';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
    private readonly hashingService: HashingService,
    private readonly tokenService: TokenService,
  ) { }

  async login(loginDto: LoginDto): Promise<AuthResponseDto> {
    const email = loginDto.email.toLowerCase().trim();
    const user = await this.userRepository.findOne({ where: { email } });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    if (!user.isActive) {
      throw new UnauthorizedException('Account has been deactivated. Please contact the administrator.');
    }

    const isPasswordValid = await this.hashingService.compare(loginDto.password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const tokens = await this.tokenService.generateTokens({
      sub: user.id,
      email: user.email,
      role: user.role,
    });

    return {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        isActive: user.isActive,
      },
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
    };
  }

  async updatePassword(userId: number, updatePasswordDto: UpdatePasswordDto): Promise<{ message: string }> {
    if (updatePasswordDto.newPassword !== updatePasswordDto.confirmPassword) {
      throw new BadRequestException('New password and confirm password do not match');
    }

    if (updatePasswordDto.newPassword === updatePasswordDto.oldPassword) {
      throw new BadRequestException('New password cannot be the same as current password');
    }

    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException('User not found');
    }

    const isCurrentPasswordValid = await this.hashingService.compare(
      updatePasswordDto.oldPassword,
      user.password,
    );
    if (!isCurrentPasswordValid) {
      throw new BadRequestException('Incorrect current password');
    }

    user.password = await this.hashingService.hash(updatePasswordDto.newPassword);
    await this.userRepository.save(user);

    return { message: 'Password updated successfully' };
  }

  async refreshTokens(refreshToken: string): Promise<Tokens> {
    const payload = await this.tokenService.verifyRefreshToken(refreshToken);
    const user = await this.userRepository.findOne({ where: { id: payload.sub } });

    if (!user) {
      throw new UnauthorizedException('User no longer exists or access denied');
    }

    if (!user.isActive) {
      throw new UnauthorizedException('Account has been deactivated. Please contact the administrator.');
    }

    const tokens = await this.tokenService.generateTokens({
      sub: user.id,
      email: user.email,
      role: user.role,
    });

    return tokens;
  }

  async getProfile(userId: number) {
    const user = await this.userRepository.findOne({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        isActive: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }
}
