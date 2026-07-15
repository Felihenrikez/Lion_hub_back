import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import type { Request } from 'express';
import { AuthUserDto } from '../../auth/dto/login.dto';
import { REQUIRED_CLIENT_KEY } from '../decorators/require-client.decorator';

@Injectable()
export class ClientAccessGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredClient = this.reflector.getAllAndOverride<string | undefined>(
      REQUIRED_CLIENT_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (!requiredClient) {
      return true;
    }

    const request = context
      .switchToHttp()
      .getRequest<Request & { user?: AuthUserDto }>();
    const user = request.user;

    if (!user) {
      throw new ForbiddenException('Usuario no autenticado');
    }

    if (user.roles.includes('admin')) {
      return true;
    }

    if (!user.roles.includes(requiredClient)) {
      throw new ForbiddenException(
        `No tienes acceso al cliente ${requiredClient}`,
      );
    }

    return true;
  }
}
