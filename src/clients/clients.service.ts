import { Injectable } from '@nestjs/common';
import { ClientDto } from './dto/client.dto';

export const CLIENT_CATALOG: ClientDto[] = [
  {
    id: 'embonor',
    name: 'Coca-Cola Embonor',
    subtitle: 'Consumo masivo - Chile',
    deployTotal: 21,
    deployOk: 18,
    deployError: 1,
  },
  {
    id: 'embol',
    name: 'Coca-Cola Embol',
    subtitle: 'Consumo masivo - Bolivia',
    deployTotal: 15,
    deployOk: 14,
    deployError: 0,
  },
  {
    id: 'polpaico',
    name: 'Polpaico',
    subtitle: 'Industria cementera',
    deployTotal: 10,
    deployOk: 9,
    deployError: 1,
  },
];

@Injectable()
export class ClientsService {
  findAll(roles: string[]): ClientDto[] {
    if (roles.includes('admin')) {
      return CLIENT_CATALOG;
    }

    return CLIENT_CATALOG.filter((client) => roles.includes(client.id));
  }
}
