import { ApiProperty } from '@nestjs/swagger';

export class ChartDataPointDto {
  @ApiProperty({ example: '2026-03-30' })
  date!: string;

  @ApiProperty({ example: 47500 })
  messages!: number;
}

export class ChartConfigDto {
  @ApiProperty()
  title!: string;

  @ApiProperty()
  xAxis!: string;

  @ApiProperty()
  yAxis!: string;

  @ApiProperty({ example: 'bar' })
  type!: string;
}

export class ChartResponseDto {
  @ApiProperty({ type: [ChartDataPointDto] })
  chartData!: ChartDataPointDto[];

  @ApiProperty({ type: ChartConfigDto })
  chartConfig!: ChartConfigDto;
}
