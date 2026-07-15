import { ApiProperty } from '@nestjs/swagger';

export class ClientDto {
  @ApiProperty({ example: 'embonor' })
  id!: string;

  @ApiProperty({ example: 'Coca-Cola Embonor' })
  name!: string;

  @ApiProperty({ example: 'Consumo masivo - Chile' })
  subtitle!: string;

  @ApiProperty({ example: 21 })
  deployTotal!: number;

  @ApiProperty({ example: 18 })
  deployOk!: number;

  @ApiProperty({ example: 1 })
  deployError!: number;
}
