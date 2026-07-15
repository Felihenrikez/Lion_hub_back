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
import { PolpaicoService } from './polpaico.service';

@ApiTags('polpaico')
@ApiBearerAuth()
@UseGuards(ClientAccessGuard)
@RequireClient('polpaico')
@Controller('polpaico')
export class PolpaicoController {
  constructor(private readonly polpaicoService: PolpaicoService) {}

  @Get('dashboard')
  @ApiOkResponse({ type: ClientDashboardDto })
  getDashboard(): ClientDashboardDto {
    return this.polpaicoService.getDashboard();
  }

  @Get('jobs')
  @ApiOkResponse({ type: [IntegrationJobDto] })
  getJobs(): IntegrationJobDto[] {
    return this.polpaicoService.getJobs();
  }

  @Get('interfaces')
  @ApiOkResponse({ type: [InterfaceJobDto] })
  getInterfaces(): InterfaceJobDto[] {
    return this.polpaicoService.getInterfaces();
  }

  @Get('chart')
  @ApiOkResponse({ type: ChartResponseDto })
  getChart(@Res() res: Response): void {
    res.status(200).json(this.polpaicoService.getChart());
  }

  @Get('mensajeria')
  @ApiOkResponse({ type: [MensajeriaFlowDto] })
  getMensajeria(): MensajeriaFlowDto[] {
    return this.polpaicoService.getMensajeria();
  }

  @Get('certificados')
  @ApiOkResponse({ type: [CertificadoDto] })
  getCertificados(): CertificadoDto[] {
    return this.polpaicoService.getCertificados();
  }
}
