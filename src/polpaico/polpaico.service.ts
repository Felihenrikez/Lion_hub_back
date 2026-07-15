import { Injectable } from '@nestjs/common';
import { CertificadoDto } from '../clients/dto/certificado.dto';
import { ChartResponseDto } from '../clients/dto/chart.dto';
import { ClientDashboardDto } from '../clients/dto/dashboard.dto';
import { IntegrationJobDto } from '../clients/dto/integration-job.dto';
import { InterfaceJobDto } from '../clients/dto/interface-job.dto';
import { MensajeriaFlowDto } from '../clients/dto/mensajeria.dto';
import {
  CLIENT_MOCK_CERTIFICADOS,
  CLIENT_MOCK_CHART,
  CLIENT_MOCK_DASHBOARD,
  CLIENT_MOCK_INTERFACES,
  CLIENT_MOCK_JOBS,
  CLIENT_MOCK_MENSAJERIA,
} from '../shared/mocks/client-mock.data';

@Injectable()
export class PolpaicoService {
  getDashboard(): ClientDashboardDto {
    return CLIENT_MOCK_DASHBOARD;
  }

  getJobs(): IntegrationJobDto[] {
    return CLIENT_MOCK_JOBS;
  }

  getInterfaces(): InterfaceJobDto[] {
    return CLIENT_MOCK_INTERFACES;
  }

  getChart(): ChartResponseDto {
    return CLIENT_MOCK_CHART;
  }

  getMensajeria(): MensajeriaFlowDto[] {
    return CLIENT_MOCK_MENSAJERIA;
  }

  getCertificados(): CertificadoDto[] {
    return CLIENT_MOCK_CERTIFICADOS;
  }
}
