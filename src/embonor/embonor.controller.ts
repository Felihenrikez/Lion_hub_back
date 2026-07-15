import { Controller, Get, Res, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOkResponse, ApiTags } from '@nestjs/swagger';
import type { Response } from 'express';
import { CertificadoDto } from '../clients/dto/certificado.dto';
import { ChartResponseDto } from '../clients/dto/chart.dto';
import { ClientDashboardDto } from '../clients/dto/dashboard.dto';
import { IntegrationJobDto } from '../clients/dto/integration-job.dto';
import { InterfaceJobDto } from '../clients/dto/interface-job.dto';
import { MensajeriaFlowDto } from '../clients/dto/mensajeria.dto';
import { RequireClient } from '../common/decorators/require-client.decorator';
import { ClientAccessGuard } from '../common/guards/client-access.guard';
import { EmbonorService } from './embonor.service';

@ApiTags('embonor')
@ApiBearerAuth()
@UseGuards(ClientAccessGuard)
@RequireClient('embonor')
@Controller('embonor')
export class EmbonorController {
  constructor(private readonly embonorService: EmbonorService) {}

  @Get('dashboard')
  @ApiOkResponse({ type: ClientDashboardDto })
  getDashboard(): ClientDashboardDto {
    return this.embonorService.getDashboard();
  }

  @Get('jobs')
  @ApiOkResponse({ type: [IntegrationJobDto] })
  getJobs(): IntegrationJobDto[] {
    return this.embonorService.getJobs();
  }

  @Get('interfaces')
  @ApiOkResponse({ type: [InterfaceJobDto] })
  getInterfaces(): InterfaceJobDto[] {
    return this.embonorService.getInterfaces();
  }

  @Get('chart')
  @ApiOkResponse({ type: ChartResponseDto })
  getChart(@Res() res: Response): void {
    res.status(200).json(this.embonorService.getChart());
  }

  @Get('mensajeria')
  @ApiOkResponse({ type: [MensajeriaFlowDto] })
  getMensajeria(): MensajeriaFlowDto[] {
    return this.embonorService.getMensajeria();
  }

  @Get('certificados')
  @ApiOkResponse({ type: [CertificadoDto] })
  getCertificados(): CertificadoDto[] {
    return this.embonorService.getCertificados();
  }
}
