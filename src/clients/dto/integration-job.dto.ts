import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class IntegrationJobDto {
  @ApiProperty()
  Artefacto!: string;

  @ApiProperty({ name: 'Nombre Comun' })
  @Expose({ name: 'Nombre Comun' })
  'Nombre Comun'!: string;

  @ApiProperty({ name: 'Ejecución' })
  @Expose({ name: 'Ejecución' })
  Ejecución!: string;

  @ApiProperty({ example: 'OK' })
  Estado!: string;
}
