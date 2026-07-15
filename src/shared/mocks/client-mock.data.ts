import { CertificadoDto } from '../../clients/dto/certificado.dto';
import { ChartResponseDto } from '../../clients/dto/chart.dto';
import { ClientDashboardDto } from '../../clients/dto/dashboard.dto';
import { IntegrationJobDto } from '../../clients/dto/integration-job.dto';
import { InterfaceJobDto } from '../../clients/dto/interface-job.dto';
import { MensajeriaFlowDto } from '../../clients/dto/mensajeria.dto';

/** Shared mock payload used by embonor, embol and polpaico for now. */
export const CLIENT_MOCK_DASHBOARD = {
  "kpis": [
    {
      "label": "Ventas YTD",
      "value": "$2.8M",
      "trend": "up"
    },
    {
      "label": "Despachos",
      "value": "128k",
      "trend": "up"
    },
    {
      "label": "Nivel de servicio",
      "value": "97.2%",
      "trend": "flat"
    }
  ],
  "monthlySales": [
    {
      "month": "Ene",
      "value": 320
    },
    {
      "month": "Feb",
      "value": 350
    },
    {
      "month": "Mar",
      "value": 365
    },
    {
      "month": "Abr",
      "value": 390
    },
    {
      "month": "May",
      "value": 420
    },
    {
      "month": "Jun",
      "value": 440
    }
  ],
  "productTable": [
    {
      "product": "Retornables",
      "volume": 42000,
      "revenue": 580000,
      "compliance": 98
    },
    {
      "product": "No retornables",
      "volume": 51000,
      "revenue": 730000,
      "compliance": 96
    },
    {
      "product": "Agua y jugos",
      "volume": 35000,
      "revenue": 420000,
      "compliance": 95
    }
  ],
  "heatmapChart": {
    "title": "Top Flujos por Message Processing Log Count",
    "columns": [
      "30 Mar",
      "31 Mar",
      "1 Apr",
      "2 Apr",
      "3 Apr",
      "4 Apr",
      "5 Apr",
      "6 Apr",
      "7 Apr",
      "8 Apr"
    ],
    "series": [
      {
        "name": "CL_IFLOW_DTE_Reclamo_PRD",
        "values": [
          81,
          79,
          84,
          88,
          86,
          89,
          91,
          94,
          90,
          92
        ]
      },
      {
        "name": "CL_IFLOW_DTE_Factorin_PRD",
        "values": [
          62,
          60,
          59,
          65,
          63,
          68,
          70,
          72,
          67,
          69
        ]
      },
      {
        "name": "CL_API_SAPECC_VentaPersonal",
        "values": [
          29,
          34,
          31,
          33,
          35,
          37,
          38,
          32,
          36,
          34
        ]
      },
      {
        "name": "CL_API_EDI_stdSDMScnd_PRD",
        "values": [
          25,
          22,
          24,
          27,
          30,
          28,
          26,
          24,
          23,
          25
        ]
      },
      {
        "name": "CL_JDOC_E60_setInsertorRecupero",
        "values": [
          18,
          19,
          21,
          20,
          22,
          24,
          23,
          21,
          19,
          20
        ]
      }
    ]
  }
} as ClientDashboardDto;

export const CLIENT_MOCK_JOBS = [
  {
    "Artefacto": "CI_JOB_CAC_getCuentasCorrientes_CAC005_PRD",
    "Nombre Comun": "CAC Obtiene Cuentas Corrientes",
    "Ejecución": "Daily / 05:00 AM",
    "Estado": "OK"
  },
  {
    "Artefacto": "CI_JOB_CAC_getImplemento_Publicitario_CAC007_PRD",
    "Nombre Comun": "CAC Obtiene Implemento Publicitario",
    "Ejecución": "Daily / 05:15 AM",
    "Estado": "OK"
  },
  {
    "Artefacto": "CI_JOB_CAC_getMaestroArticulos_CAC008_PRD",
    "Nombre Comun": "CAC Obtiene Maestro Articulos",
    "Ejecución": "Daily / 06:30 AM",
    "Estado": "OK"
  },
  {
    "Artefacto": "CI_JOB_CAC_getMaestroClientes_CAC009_PRD",
    "Nombre Comun": "CAC Obtiene Maestros Clientes",
    "Ejecución": "Daily / 01:00 AM",
    "Estado": "OK"
  },
  {
    "Artefacto": "CI_JOB_CAC_getPedidos_Ecommerce_CAC010_PRD",
    "Nombre Comun": "CAC Obtiene Pedidos Ecommerce",
    "Ejecución": "Daily / 1H / 00:00 - 24:00",
    "Estado": "OK"
  },
  {
    "Artefacto": "CI_JOB_CAC_getPre_Venta_CAC011_PRD",
    "Nombre Comun": "CAC Obtiene Preventa",
    "Ejecución": "Daily / 08:00 - 11:00",
    "Estado": "OK"
  },
  {
    "Artefacto": "CI_JOB_CAC_getPre_Venta_Futura_CAC012_PRD",
    "Nombre Comun": "CAC Obtiene Preventa Futura",
    "Ejecución": "Daily / 1H / 06:00 - 20:00",
    "Estado": "OK"
  },
  {
    "Artefacto": "CI_JOB_CAC_getPrestamo_Envase_CAC013_PRD",
    "Nombre Comun": "CAC Obtiene Prestamo Envases",
    "Ejecución": "Daily / 06:00 AM",
    "Estado": "OK"
  },
  {
    "Artefacto": "CI_JOB_CAC_getRechazos_CAC015_PRD",
    "Nombre Comun": "CAC Obtiene Rechazos",
    "Ejecución": "Daily / 07:45 AM",
    "Estado": "OK"
  },
  {
    "Artefacto": "CI_JOB_CAC_getRepositorio_CAC016_PRD",
    "Nombre Comun": "CAC Obtiene Repositorio",
    "Ejecución": "Daily / 1H / 08:00 - 21:00",
    "Estado": "OK"
  },
  {
    "Artefacto": "CI_JOB_CAC_getRetornos_CAC017_PRD",
    "Nombre Comun": "CAC Obtiene Retornos",
    "Ejecución": "Daily / 06:30 AM",
    "Estado": "OK"
  },
  {
    "Artefacto": "CI_JOB_CAC_getVentas_CAC019_PRD",
    "Nombre Comun": "CAC Obtiene Ventas",
    "Ejecución": "Daily / 08:00 AM",
    "Estado": "OK"
  },
  {
    "Artefacto": "CI_JOB_SAP_getCheques_Cartera_CAC002_PRD",
    "Nombre Comun": "CAC Obtiene Cheques",
    "Ejecución": "Daily / 07:45 AM",
    "Estado": "OK"
  },
  {
    "Artefacto": "CI_JOB_SAP_getEquipos_Frio_CAC006_PRD",
    "Nombre Comun": "CAC Obtiene Equipos Frio",
    "Ejecución": "Daily / 07:00 AM",
    "Estado": "FAILED"
  },
  {
    "Artefacto": "CI_JOB_SAP_getProtestos_CAC014_PRD",
    "Nombre Comun": "CAC Obtiene Protestos",
    "Ejecución": "Daily / 06:00 AM",
    "Estado": "OK"
  },
  {
    "Artefacto": "CI_JOB_DTE_Rechazos_DTE007_PRD",
    "Nombre Comun": "Rechazos",
    "Ejecución": "Daily / 08:00 AM",
    "Estado": "Desactivada. Tkt #10308"
  },
  {
    "Artefacto": "CI_JOB_DTE_B2B_DTE001_PRD",
    "Nombre Comun": "B2B",
    "Ejecución": "Daily / 05:30 AM",
    "Estado": "Desactivada. Tkt #11098"
  },
  {
    "Artefacto": "CI_JOB_DTE_PreVentaABI_DTE008_PRD",
    "Nombre Comun": "Preventa ABI",
    "Ejecución": "Daily / 09:00 - 11:00",
    "Estado": "OK"
  },
  {
    "Artefacto": "CI_API_SAPEC_setPersonal_HCM002_PRD",
    "Nombre Comun": "Envía datos de personal a Mosaikus",
    "Ejecución": "Daily / 07:30 AM",
    "Estado": "OK"
  },
  {
    "Artefacto": "CI_API_SAPEC_setPersonalJerarquia_HCM004_PRD",
    "Nombre Comun": "Envía datos personal y jerarquia a MicroExpertos",
    "Ejecución": "Daily / 06:30 AM",
    "Estado": "OK"
  },
  {
    "Artefacto": "CI_JOB_DTE_B2B_NOTA_DE_CREDITO_DTE009_PRD",
    "Nombre Comun": "Enviar notas de credito a Amazon",
    "Ejecución": "Daily / 06:00 AM",
    "Estado": "OK"
  }
] as IntegrationJobDto[];

export const CLIENT_MOCK_INTERFACES = [
  {
    "estado": "failed",
    "cantidad": 281,
    "interfaz": "CL_API_SAPS4H_EquiposDeFrio_getFile_MM023_PRD",
    "detalle": "En la interfaz CL_API_SAPS4H_EquiposDeFrio_getFile_MM023_PRD, el flujo intenta obtener/leer un archivo, pero el archivo no existe en esa ubicación o la ruta/nombre no coincide. #13473"
  },
  {
    "estado": "ok",
    "cantidad": 16,
    "interfaz": "CL_Biometria_Receiver_IDOC_PRD",
    "detalle": "El mapping falla porque no se genera el campo obligatorio CodigoClaseConvenio. El contexto del mapeo no tiene suficientes valores para poblar el XSD destino."
  },
  {
    "estado": "ok",
    "cantidad": 4,
    "interfaz": "CL_Biometria_Notificar_Colaboradores_VE2_PRD",
    "detalle": "El mapping falla porque no se genera el campo obligatorio CodigoClaseConvenio. El contexto del mapeo no tiene suficientes valores para poblar el XSD destino."
  },
  {
    "estado": "ok",
    "cantidad": 3,
    "interfaz": "CL_IFLOW_S4H_ReceiverIDOC_JMS-PD_PRD",
    "detalle": "Se está intentando insertar a la BBDD un valor de llave que está duplicado."
  },
  {
    "estado": "ok",
    "cantidad": 3,
    "interfaz": "CL_IFLOW_SAPS4H_ExtractorDeudaClientes_PRD",
    "detalle": "Se está intentando insertar a la BBDD un valor de llave que está duplicado."
  },
  {
    "estado": "ok",
    "cantidad": 2,
    "interfaz": "CL_API_SAPEC_setDevolucion_SD006_PRD",
    "detalle": "La llamada falla porque CPI intenta reutilizar una conexión HTTP del Cloud Connector creada para la Location ID EMBOL y luego usarla con S4H. Esto genera un conflicto de headers (SAP-Connectivity-*)."
  },
  {
    "estado": "ok",
    "cantidad": 2,
    "interfaz": "CL_IDOC_E80_setTransporte_SHP_INS_PRD",
    "detalle": "El mapping falla porque no se genera el campo obligatorio Quantity. El contexto del mapeo no tiene suficientes valores para poblar el XSD destino."
  },
  {
    "estado": "ok",
    "cantidad": 2,
    "interfaz": "CL_API_SQLCORP_getMaestroArticulosDynamic_SQL004_PRD",
    "detalle": "Se identificó un error de sintaxis en la consulta SQL ejecutada hacia la base de datos, específicamente en la cláusula WHERE, ya que $header.pfilter) está vacío o mal armado."
  },
  {
    "estado": "ok",
    "cantidad": 2,
    "interfaz": "CL_API_SAPEC_VentaPersonal_getStockMateriales_MM010_PRD",
    "detalle": "La llamada falla porque CPI intenta reutilizar una conexión HTTP del Cloud Connector creada para la Location ID EMBOL y luego usarla con S4H. Esto genera un conflicto de headers (SAP-Connectivity-*)."
  },
  {
    "estado": "ok",
    "cantidad": 1,
    "interfaz": "CL_API_SAPEC_getProveedores_MM009_PRD",
    "detalle": "El llamado a la RFC zws_proveedores_bng terminó con error."
  }
] as InterfaceJobDto[];

export const CLIENT_MOCK_CHART = {
  "chartData": [
    {
      "date": "2026-03-30",
      "messages": 47500
    },
    {
      "date": "2026-04-01",
      "messages": 51200
    },
    {
      "date": "2026-04-02",
      "messages": 52000
    },
    {
      "date": "2026-04-03",
      "messages": 50500
    },
    {
      "date": "2026-04-04",
      "messages": 34500
    },
    {
      "date": "2026-04-05",
      "messages": 24000
    },
    {
      "date": "2026-04-06",
      "messages": 24500
    },
    {
      "date": "2026-04-07",
      "messages": 35500
    },
    {
      "date": "2026-04-08",
      "messages": 50000
    },
    {
      "date": "2026-04-09",
      "messages": 54500
    },
    {
      "date": "2026-04-10",
      "messages": 57000
    },
    {
      "date": "2026-04-11",
      "messages": 56000
    },
    {
      "date": "2026-04-12",
      "messages": 47000
    },
    {
      "date": "2026-04-13",
      "messages": 34000
    },
    {
      "date": "2026-04-14",
      "messages": 50500
    },
    {
      "date": "2026-04-15",
      "messages": 58500
    },
    {
      "date": "2026-04-16",
      "messages": 49500
    },
    {
      "date": "2026-04-17",
      "messages": 47000
    },
    {
      "date": "2026-04-18",
      "messages": 44500
    },
    {
      "date": "2026-04-19",
      "messages": 34500
    },
    {
      "date": "2026-04-20",
      "messages": 25500
    },
    {
      "date": "2026-04-21",
      "messages": 38500
    },
    {
      "date": "2026-04-22",
      "messages": 45000
    },
    {
      "date": "2026-04-23",
      "messages": 50000
    },
    {
      "date": "2026-04-24",
      "messages": 47000
    },
    {
      "date": "2026-04-25",
      "messages": 46500
    },
    {
      "date": "2026-04-26",
      "messages": 38000
    },
    {
      "date": "2026-04-27",
      "messages": 27000
    },
    {
      "date": "2026-04-28",
      "messages": 52500
    },
    {
      "date": "2026-04-29",
      "messages": 50000
    },
    {
      "date": "2026-04-30",
      "messages": 53000
    }
  ],
  "chartConfig": {
    "title": "Total Chargeable and SAP to SAP messages",
    "xAxis": "Date",
    "yAxis": "Total Chargeable and SAP to SAP messages",
    "type": "bar"
  }
} as ChartResponseDto;

export const CLIENT_MOCK_MENSAJERIA = [
  {
    "Integration Flow Name": "BOL_API_MermasAvisos_getStatusAvisos_FI003_PRD",
    "Chargeable Msg": 1817
  },
  {
    "Integration Flow Name": "CL_JOB_C4C_getVentas_C4C019_PRD",
    "Chargeable Msg": 1174
  },
  {
    "Integration Flow Name": "BOL_JMS_SQLVentas_setFactura_SD005_Masiva_PRD",
    "Chargeable Msg": 529
  },
  {
    "Integration Flow Name": "CL_API_SAPECC_VentaPersonal_getStockMateriales_MM010_PRD",
    "Chargeable Msg": 331
  },
  {
    "Integration Flow Name": "CL_API_SAPS4H_getEquiposDeFrio_MM019_PRD",
    "Chargeable Msg": 266
  },
  {
    "Integration Flow Name": "CL_API_SQLCUBO_SistemaAtencion_setClientes_SQL027_PRD",
    "Chargeable Msg": 132
  },
  {
    "Integration Flow Name": "CL_IDOC_E80_setTransporte_SHP_INS_PRD",
    "Chargeable Msg": 97
  },
  {
    "Integration Flow Name": "CL_WHEREX_JOB_getToken_PRD",
    "Chargeable Msg": 72
  },
  {
    "Integration Flow Name": "CL_Biometria_Marcas_Remotas_PRD",
    "Chargeable Msg": 70
  },
  {
    "Integration Flow Name": "CL_IDOC_SAPECC_CanalModerno_StockMateriales_MM012_AWS_PRD",
    "Chargeable Msg": 60
  },
  {
    "Integration Flow Name": "CL_JOB_DWH_FOTORED_getPreciosJugos_Dif_PRD",
    "Chargeable Msg": 42
  },
  {
    "Integration Flow Name": "CL_IFLOW_BUK_RenovacionModificacionTrabajo_PRD",
    "Chargeable Msg": 32
  },
  {
    "Integration Flow Name": "CL_API_BUK_Colaboradores_Job_PRD",
    "Chargeable Msg": 28
  },
  {
    "Integration Flow Name": "CL_API_ZOFRI_getToken_Arica_QAS",
    "Chargeable Msg": 24
  },
  {
    "Integration Flow Name": "CL_IFLOW_FIORI_JERARQUIA_PRD",
    "Chargeable Msg": 20
  }
] as MensajeriaFlowDto[];

export const CLIENT_MOCK_CERTIFICADOS = [
  {
    "fechaExpiracion": "2026-07-10",
    "certificado": "SAP_CPI_PRD_Keystore",
    "ticket": "#14201",
    "observacion": "Renovación programada"
  },
  {
    "fechaExpiracion": "2026-06-15",
    "certificado": "CloudConnector_SSL_PRD",
    "ticket": "#13890",
    "observacion": "Pendiente aprobación cliente"
  },
  {
    "fechaExpiracion": "2026-09-01",
    "certificado": "DTE_Firma_Digital_PRD",
    "ticket": "#14350",
    "observacion": "Sin observaciones"
  },
  {
    "fechaExpiracion": "2026-08-20",
    "certificado": "API_OAuth_Token_PRD",
    "ticket": "#14102",
    "observacion": "Requiere coordinación con TI"
  },
  {
    "fechaExpiracion": "2027-01-15",
    "certificado": "S4H_RFC_Certificate",
    "ticket": "",
    "observacion": "Vigente, sin acción requerida"
  }
] as CertificadoDto[];
