import {
  ConflictException,
  Injectable,
  Logger,
  OnModuleInit,
} from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

import { LoginUserDto, RegisterUserDto } from './dto';

@Injectable()
export class AuthService extends PrismaClient implements OnModuleInit {
  private readonly logger = new Logger(AuthService.name);

  constructor() {
    super();
  }

  async onModuleInit() {
    await this.$connect();
    this.logger.log('AuthService connected to database');
  }

  async registerUser(registerUserDto: RegisterUserDto) {
    const { email, password, name } = registerUserDto;
    const user = await this.user.findUnique({
      where: { email: email },
    });
    if (user) {
      this.logger.warn(`User with email ${email} already exists`);
      throw new ConflictException('User already exists');
    }
    const newUser = await this.user.create({
      data: {
        email,
        password,
        name,
      },
    });
    this.logger.log(`User registered with email ${newUser.email}`);
    return newUser;
  }

  async loginUser(loginUserDto: LoginUserDto) {}
}
