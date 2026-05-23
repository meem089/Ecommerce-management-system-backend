import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  async login(email: string, password: string) {
    // dummy user (fixed credentials)
    const dummyUser = {
      email: 'admin@gmail.com',
      password: 'Admin123',
    };

    // validate credentials
    if (email !== dummyUser.email || password !== dummyUser.password) {
      throw new UnauthorizedException('Invalid email or password');
    }

    // JWT token generate
    const payload = { email };
    const token = this.jwtService.sign(payload);

    return {
      message: 'Login successful',
      access_token: token,
    };
  }
}