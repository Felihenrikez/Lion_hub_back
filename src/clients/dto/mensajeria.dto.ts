import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class MensajeriaFlowDto {
  @ApiProperty({ name: 'Integration Flow Name' })
  @Expose({ name: 'Integration Flow Name' })
  'Integration Flow Name'!: string;

  @ApiProperty({ name: 'Chargeable Msg' })
  @Expose({ name: 'Chargeable Msg' })
  'Chargeable Msg'!: number;
}
