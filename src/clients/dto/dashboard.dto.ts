import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class KpiDto {
  @ApiProperty({ example: 'Ventas YTD' })
  label!: string;

  @ApiProperty({ example: '$2.8M' })
  value!: string;

  @ApiProperty({ enum: ['up', 'down', 'flat'] })
  trend!: 'up' | 'down' | 'flat';
}

export class MonthlyPointDto {
  @ApiProperty({ example: 'Ene' })
  month!: string;

  @ApiProperty({ example: 210 })
  value!: number;
}

export class ProductRowDto {
  @ApiProperty()
  product!: string;

  @ApiProperty()
  volume!: number;

  @ApiProperty()
  revenue!: number;

  @ApiProperty({ description: 'Porcentaje 0–100' })
  compliance!: number;
}

export class HeatmapSeriesDto {
  @ApiProperty()
  name!: string;

  @ApiProperty({ type: [Number] })
  values!: number[];
}

export class HeatmapChartDto {
  @ApiProperty()
  title!: string;

  @ApiProperty({ type: [String] })
  columns!: string[];

  @ApiProperty({ type: [HeatmapSeriesDto] })
  series!: HeatmapSeriesDto[];
}

export class TreemapItemDto {
  @ApiProperty()
  name!: string;

  @ApiProperty()
  value!: number;

  @ApiProperty({ example: '#5A7BF0' })
  color!: string;
}

export class TreemapChartDto {
  @ApiProperty()
  title!: string;

  @ApiProperty({ type: [TreemapItemDto] })
  items!: TreemapItemDto[];
}

export class ClientDashboardDto {
  @ApiProperty({ type: [KpiDto] })
  kpis!: KpiDto[];

  @ApiProperty({ type: [MonthlyPointDto] })
  monthlySales!: MonthlyPointDto[];

  @ApiProperty({ type: [ProductRowDto] })
  productTable!: ProductRowDto[];

  @ApiPropertyOptional({ type: HeatmapChartDto })
  heatmapChart?: HeatmapChartDto;

  @ApiPropertyOptional({ type: TreemapChartDto })
  treemapChart?: TreemapChartDto;
}
