import { Controller, Get, Req } from '@nestjs/common';
import { ApiBearerAuth, ApiOkResponse, ApiTags } from '@nestjs/swagger';
import type { Request } from 'express';
import { AuthUserDto } from '../auth/dto/login.dto';
import { ClientsService } from './clients.service';
import { ClientDto } from './dto/client.dto';

@ApiTags('clients')
@ApiBearerAuth()
@Controller('clients')
export class ClientsController {
  constructor(private readonly clientsService: ClientsService) {}

  @Get()
  @ApiOkResponse({ type: [ClientDto] })
  findAll(@Req() req: Request & { user: AuthUserDto }): ClientDto[] {
    return this.clientsService.findAll(req.user.roles ?? []);
  }
}
