import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { AuthUserDto, LoginDto, LoginResponseDto } from './dto/login.dto';
import { MOCK_USERS } from './users.mock';

@Injectable()
export class AuthService {
  constructor(
    private readonly config: ConfigService,
    private readonly jwtService: JwtService,
  ) {}

  login(dto: LoginDto): LoginResponseDto {
    const expiresIn = this.config.getOrThrow<number>('jwt.expiresIn');
    const found = MOCK_USERS.find(
      (u) => u.username === dto.username && u.password === dto.password,
    );

    if (!found) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const user: AuthUserDto = {
      username: found.username,
      roles: [...found.roles],
    };

    const accessToken = this.jwtService.sign(
      { sub: user.username, roles: user.roles },
      { expiresIn },
    );

    return {
      token: accessToken,
      accessToken,
      expiresIn,
      user,
    };
  }

  logout(): { ok: true } {
    return { ok: true };
  }
}
