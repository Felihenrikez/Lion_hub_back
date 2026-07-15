import { ApiProperty } from '@nestjs/swagger';

export class InterfaceJobDto {
  @ApiProperty({ example: 'failed' })
  estado!: string;

  @ApiProperty({ example: 281 })
  cantidad!: number;

  @ApiProperty()
  interfaz!: string;

  @ApiProperty()
  detalle!: string;
}
