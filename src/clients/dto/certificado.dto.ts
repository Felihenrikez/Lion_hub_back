import { ApiProperty } from '@nestjs/swagger';

export class CertificadoDto {
  @ApiProperty({ example: '2026-07-10' })
  fechaExpiracion!: string;

  @ApiProperty()
  certificado!: string;

  @ApiProperty({ example: '#14201' })
  ticket!: string;

  @ApiProperty()
  observacion!: string;
}
