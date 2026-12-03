// API Types

// Usuario Types
export interface Usuario {
  id: number;
  nombre: string;
  email: string;
  telefono?: string;
  rol: string;
  porcentajeParticipacion: number;
  tasaInteresMensual: number;
  activo: boolean;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface RegisterDto {
  nombre: string;
  email: string;
  password: string;
  telefono?: string;
  rol: string;
}

export interface AuthResponse {
  token: string;
  usuario: Usuario;
}

// Aporte/Capital Types
export interface Aporte {
  id: number;
  montoInicial: number;
  montoActual: number;
  fechaAporte: string;
  descripcion?: string;
}

export interface MovimientoCapital {
  id: number;
  tipoMovimiento: string;
  monto: number;
  saldoAnterior: number;
  saldoNuevo: number;
  fechaMovimiento: string;
  descripcion?: string;
}

export interface BalanceSocio {
  id: number;
  nombre: string;
  email: string;
  rol: string;
  porcentajeParticipacion: number;
  tasaInteresMensual: number;
  capitalInicial: number;
  capitalActual: number;
  gananciasAcumuladas: number;
  gananciasPendientes: number;
}

export interface Cobrador {
  id: number;
  nombre: string;
  telefono?: string;
}

// Cobros Types
export interface CuotaCobro {
  id: number;
  prestamoId: number;
  numeroCuota: number;
  fechaCobro: string;
  montoCuota: number;
  montoPagado: number;
  saldoPendiente: number;
  estadoCuota: string;
  cobrado: boolean;
  clienteNombre: string;
  clienteTelefono?: string;
  cobradorNombre?: string;
  vencido: boolean;
}

export interface CobrosHoy {
  fecha: string;
  cuotasHoy: CuotaCobro[];
  cuotasVencidas: CuotaCobro[];
  resumen: {
    totalCuotasHoy: number;
    totalCuotasVencidas: number;
    montoTotalHoy: number;
    montoTotalVencido: number;
    montoPendienteTotal: number;
  };
}

// Original Types
export interface Cliente {
  id: number;
  nombre: string;
  cedula: string;
  telefono?: string;
  direccion?: string;
  email?: string;
  fechaRegistro: string;
  estado: string;
  prestamosActivos: number;
  totalPrestado: number;
}

export interface CreateClienteDto {
  nombre: string;
  cedula: string;
  telefono?: string;
  direccion?: string;
  email?: string;
}

export interface UpdateClienteDto {
  nombre: string;
  cedula?: string;
  telefono?: string;
  direccion?: string;
  email?: string;
  estado: string;
}

export interface CuotaProxima {
  fechaCobro: string;
  monto: number;
}

export interface Prestamo {
  id: number;
  clienteId: number;
  clienteNombre: string;
  clienteCedula: string;
  clienteTelefono?: string;
  montoPrestado: number;
  tasaInteres: number;
  tipoInteres: string;
  frecuenciaPago: string;
  numeroCuotas: number;
  fechaPrestamo: string;
  fechaVencimiento: string;
  montoTotal: number;
  montoIntereses: number;
  montoCuota: number;
  estadoPrestamo: string;
  descripcion?: string;
  totalPagado: number;
  saldoPendiente: number;
  cuotasPagadas: number;
  proximaCuota?: CuotaProxima;
  cobradorId?: number;
  cobradorNombre?: string;
  porcentajeCobrador: number;
  diaSemana?: string;
  esCongelado?: boolean; // Préstamo congelado: solo paga intereses
  // Cargos adicionales
  valorSistema: number;
  sistemaCobrado: boolean;
  fechaSistemaCobrado?: string;
  valorRenovacion: number;
  renovacionCobrada: boolean;
  fechaRenovacionCobrada?: string;
  capitalQuieto: number; // KPI
}

export interface CreatePrestamoDto {
  clienteId: number;
  montoPrestado: number;
  tasaInteres: number;
  tipoInteres: string;
  frecuenciaPago: string;
  duracion: number;
  unidadDuracion: string;
  fechaPrestamo: string;
  descripcion?: string;
  cobradorId?: number;
  porcentajeCobrador: number;
  diaSemana?: string; // Para frecuencia Semanal: Lunes, Martes, etc.
  esCongelado?: boolean; // Préstamo congelado: solo intereses
  // Cargos descontados del desembolso (van a su fondo)
  valorSistema?: number;
  valorPapeleria?: number;
  valorRenovacion?: number;
}

export interface Cuota {
  id: number;
  prestamoId: number;
  numeroCuota: number;
  fechaCobro: string;
  montoCuota: number;
  montoPagado: number;
  saldoPendiente: number;
  estadoCuota: string;
  fechaPago?: string;
  observaciones?: string;
  fechaEditada: boolean;
  cobrado: boolean;
}

export interface Pago {
  id: number;
  prestamoId: number;
  cuotaId?: number;
  numeroCuota?: number;
  montoPago: number;
  fechaPago: string;
  metodoPago?: string;
  comprobante?: string;
  observaciones?: string;
  tipoPago?: 'Cuota' | 'AbonoCapital' | 'Mora' | 'SoloInteres';
}

export interface MoraCuota {
  cuotaId: number;
  numeroCuota: number;
  fechaCobro: string;
  diasVencidos: number;
  baseMora: number;      // capital de la cuota aún impago
  moraDiaria: number;
  moraAcumulada: number;
}

export interface MoraPrestamo {
  prestamoId: number;
  tasaMoraMensual: number;
  tasaMoraDiaria: number;  // en % (ej: 0.6667)
  moraTotal: number;
  moraPagada: number;
  moraSaldo: number;
  cuotas: MoraCuota[];
}

export interface CreatePagoDto {
  prestamoId: number;
  cuotaId?: number;
  montoPago: number;
  fechaPago: string;
  metodoPago?: string;
  comprobante?: string;
  observaciones?: string;
}

export interface EvolucionPrestamos {
  fecha: string;
  montoPrestadoAcumulado: number;
  montoCobradoAcumulado: number;
}

export interface TopCliente {
  nombre: string;
  totalPrestado: number;
}

export interface DistribucionEstados {
  activos: number;
  pagados: number;
  vencidos: number;
}

export interface IngresoMensual {
  mes: string;
  interesesGanados: number;
  capitalRecuperado: number;
}

export interface CuotaProximaDetalle {
  cuotaId: number;
  prestamoId: number;
  clienteNombre: string;
  fechaCobro: string;
  montoCuota: number;
  estadoCuota: string;
  diasParaVencer: number;
}

export interface DashboardMetricas {
  totalPrestado: number;
  totalACobrar: number;
  prestamosActivos: number;
  montoPrestamosActivos: number;
  cuotasProximas7Dias: number;
  montoCuotasProximas7Dias: number;
  tasaPromedioInteres: number;
  porcentajeMorosidad: number;
  evolucionPrestamos: EvolucionPrestamos[];
  topClientes: TopCliente[];
  distribucionEstados: DistribucionEstados;
  ingresosMensuales: IngresoMensual[];
  cuotasProximasDetalle: CuotaProximaDetalle[];
  
  // Congelados
  capitalCongelado: number;
  rentaCongeladosMes: number;

  // Flujo de Capital
  dineroCirculando: number;
  reservaDisponible: number;
  capitalInicial: number;  // Capital Circulante real
  capitalTotal: number;    // capital en la calle + caja
  moraAcumuladaTotal: number;

  // Balances por medio de pago
  balanceNequi: number;
  balanceEfectivo: number;
}

// Aportador Externo
export interface AportadorExterno {
  id: number;
  nombre: string;
  telefono?: string;
  email?: string;
  tasaInteres: number;
  diasParaPago: number;
  montoTotalAportado: number;
  montoPagado: number;
  saldoPendiente: number;
  estado: string;
  fechaCreacion: string;
  notas?: string;
}

export interface CreateAportadorExternoDto {
  nombre: string;
  telefono?: string;
  email?: string;
  tasaInteres: number;
  diasParaPago: number;
  notas?: string;
  montoTotalAportado?: number;
  estado?: string;  // Para updates
}

// Fuente de Capital para préstamos
export interface FuenteCapital {
  tipo: 'Reserva' | 'Interno' | 'Externo';
  usuarioId?: number;
  aportadorExternoId?: number;
  montoAportado: number;
  medioPago: 'Nequi' | 'Efectivo';
}

// Socio interno
export interface Socio {
  id: number;
  nombre: string;
  telefono?: string;
  rol: string;
  tasaInteresMensual: number;
  porcentajeParticipacion: number;
  capitalActual: number;
  gananciasAcumuladas: number;
  saldoTotal: number;
  ultimoCalculoInteres?: string;
}

// Balance de capital para crear préstamos
export interface BalanceCapital {
  reservaDisponible: number;
  totalCobrado: number;
  capitalUsadoDeReserva: number;
  socios: Socio[];
  aportadoresExternos: AportadorExterno[];
}

// DTO para crear préstamo con fuentes
export interface CreatePrestamoConFuentesDto {
  clienteId: number;
  montoPrestado: number;
  tasaInteres: number;
  tipoInteres: string;
  frecuenciaPago: string;
  duracion: number;
  unidadDuracion: string;
  fechaPrestamo: string;
  descripcion?: string;
  cobradorId?: number;
  porcentajeCobrador: number;
  fuentesCapital: FuenteCapital[];
  esCongelado?: boolean;
  diaSemana?: string;
  numeroCuotasDirecto?: number;
  // Cargos adicionales
  valorSistema?: number;
  valorRenovacion?: number;
  valorPapeleria?: number;
}

// SMS Campaign Types
export interface SmsCampaign {
  id: number;
  nombre: string;
  mensaje: string;
  activo: boolean;
  diasEnvio: string;
  horasEnvio: string;
  vecesPorDia: number;
  tipoDestinatario: string;
  fechaCreacion: string;
  fechaModificacion?: string;
  smsEnviados?: number;
}

export interface CreateSmsCampaignDto {
  nombre: string;
  mensaje: string;
  activo: boolean;
  diasEnvio: string;
  horasEnvio: string;
  vecesPorDia: number;
  tipoDestinatario: string;
}

export interface SmsHistory {
  id: number;
  smsCampaignId?: number;
  campaignNombre?: string;
  clienteId?: number;
  clienteNombre?: string;
  numeroTelefono: string;
  mensaje: string;
  fechaEnvio: string;
  estado: string;
  twilioSid?: string;
  errorMessage?: string;
}

export interface SmsHistoryResponse {
  data: SmsHistory[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// Extended Cuota for Cobros del Mes
export interface CuotaCobroMes {
  id: number;
  prestamoId: number;
  numeroCuota: number;
  fechaCobro: string;
  montoCuota: number;
  montoPagado: number;
  saldoPendiente: number;
  estadoCuota: string;
  cobrado: boolean;
  clienteId?: number;
  clienteNombre: string;
  clienteTelefono?: string;
  cobradorNombre?: string;
  diasParaVencer: number;
}

export interface CobrosDelMes {
  fecha: string;
  mesActual: string;
  cuotasHoy: CuotaCobroMes[];
  cuotasVencidas: CuotaCobroMes[];
  cuotasProximas: CuotaCobroMes[];
  resumen: {
    totalCuotasHoy: number;
    totalCuotasVencidas: number;
    totalCuotasProximas: number;
    montoTotalHoy: number;
    montoTotalVencido: number;
    montoTotalProximas: number;
  };
}

// Clientes morosos (Cobros > filtro Morosos)
export interface ClienteMoroso {
  clienteId: number;
  clienteNombre: string;
  clienteTelefono?: string;
  cuotasVencidas: number;
  totalAdeudado: number;
  diasMoraMax: number;
  prestamos: number[];
  cobradores: string[];
}

export interface MorososResponse {
  fecha: string;
  morosos: ClienteMoroso[];
  resumen: {
    totalClientes: number;
    totalCuotasVencidas: number;
    totalAdeudado: number;
  };
}

// Préstamos del Día
export interface PrestamoDelDia {
  id: number;
  clienteId: number;
  clienteNombre: string;
  clienteCedula: string;
  clienteTelefono?: string;
  montoPrestado: number;
  tasaInteres: number;
  tipoInteres: string;
  frecuenciaPago: string;
  numeroCuotas: number;
  fechaPrestamo: string;
  cobradorNombre?: string;
  porcentajeCobrador: number;
  estadoPrestamo: string;
}

export interface PrestamosDelDia {
  fecha: string;
  prestamosHoy: PrestamoDelDia[];
  resumen: {
    totalPrestamosHoy: number;
    montoTotalDesembolsado: number;
  };
}


// Mi Balance Types
export interface AporteDetalle {
  id: number;
  montoInicial: number;
  montoActual: number;
  fechaAporte: string;
  descripcion?: string;
  mesesTranscurridos: number;
  interesGenerado: number;
}

export interface MiBalance {
  usuarioId: number;
  nombreUsuario: string;
  tasaInteresMensual: number;
  capitalAportado: number;
  interesGanado: number;
  capitalConInteres: number;
  fechaInicio?: string;
  mesesTranscurridos: number;
  totalCapitalNegocio: number;
  restoTorta: number;
  aportes: AporteDetalle[];
}

// Costo Operativo Types
export interface Costo {
  id: number;
  nombre: string;
  monto: number;
  frecuencia: string;  // Mensual, Quincenal, Único
  descripcion?: string;
  activo: boolean;
  fechaCreacion: string;
  fechaFin?: string;
}

export interface CreateCostoDto {
  nombre: string;
  monto: number;
  frecuencia: string;
  descripcion?: string;
}

export interface UpdateCostoDto {
  nombre: string;
  monto: number;
  frecuencia: string;
  descripcion?: string;
  activo: boolean;
  fechaFin?: string;
}

// Gasto Types
export interface GastoDto {
  id: number;
  descripcion: string;
  monto: number;
  medioPago: string; // "Nequi" | "Efectivo"
  fecha: string;
  categoria?: string;
  usuarioNombre?: string;
}

export interface CreateGastoDto {
  descripcion: string;
  monto: number;
  medioPago: string;
  fecha: string;
  categoria?: string;
}

// Transferencia Types
export interface TransferenciaDto {
  id: number;
  origen: string;
  destino: string;
  monto: number;
  fecha: string;
  descripcion?: string;
}

export interface CreateTransferenciaDto {
  origen: string;
  destino: string;
  monto: number;
  fecha: string;
  descripcion?: string;
}

// Ganancia de socio por préstamo
export interface GananciaSocioPrestamo {
  socioId: number;
  nombreSocio: string;
  gananciaAcumulada: number;
  gananciaProyectada: number;
}

// Préstamo con ganancias de socios
export interface PrestamoConGanancias {
  prestamoId: number;
  clienteNombre: string;
  montoPrestado: number;
  montoIntereses: number;
  tasaInteres: number;
  cobradorNombre?: string;
  porcentajeCobrador: number;
  cuotasTotales: number;
  cuotasPagadas: number;
  interesAcumulado: number;
  gananciaCobrador: number;
  interesNetoSocios: number;
  gananciasSocios: GananciaSocioPrestamo[];
}

// Métricas de Cobradores
export interface EstadisticasCobrador {
  cobradorId: number;
  cobradorNombre: string;
  alias: string; // "Cobrador 1", "Cobrador 2"
  promedioTasaInteres: number;
  promedioTasaInteresNeto: number; // Restando 8%
  capitalTotalPrestado: number;
  totalCreditosActivos: number;
}

export interface MetricasGenerales {
  promedioTasasActivos: number;
  capitalFantasma: number;
  totalPrestamosActivos: number;
  estadisticasCobradores: EstadisticasCobrador[];
  interesesMensuales: InteresMensual[];
  salariosCobradores: SalarioCobrador[];
}

// Balance económico: costos por prioridad y salario por cobrador, y balance general del negocio
export interface CostoBalance {
  clave: string;
  nombre: string;
  monto: number;
  cubierto: number;
}

export interface BalanceCobrador {
  cobradorId: number;
  cobradorNombre: string;
  capitalACargo: number;
  capitalCobradoMes: number;
  capitalNuevo: number;
  interesProgramado: number;
  interesCobrado: number;
  moraCobrada: number;
  recaudo: number;
  costos: CostoBalance[];
  totalCostos: number;
  costosCubiertos: number;
  moto: number;
  prestamoAsociadoId: number | null;
  prestamoAsociadoCliente: string | null;
  prestamoAsociadoCongelado: boolean;
  salario: number;
  salarioCorresponde: number;
  excedente: number;
  estado: 'NoCubreCostos' | 'SalarioParcial' | 'Rentable';
}

export interface BalanceEconomico {
  anio: number;
  mes: number;
  costoRuta: number;
  tasaCostoCapital: number;
  cobradores: BalanceCobrador[];
  costosOperativos: { id: number; nombre: string; montoMensual: number; cobradorIds: number[] }[];
  cobradoresOcultos: { cobradorId: number; cobradorNombre: string }[];
  negocio: {
    interesCobrado: number;
    moraCobrada: number;
    ingresos: number;
    costos: CostoBalance[];
    totalCostos: number;
    salariosCobradores: number;
    resultado: number;
  };
}

// Préstamo marcado Activo/Vencido sin nada pendiente (o sin cuotas)
export interface PrestamoSinSaldo {
  prestamoId: number;
  clienteNombre: string;
  cobradorNombre: string | null;
  estadoGuardado: string;
  tipo: 'SinSaldo' | 'SinCuotas';
  montoPrestado: number;
  fechaPrestamo: string;
  fechaVencimiento: string;
  numeroCuotas: number;
  cuotasRegistradas: number;
  cuotasPagadas: number;
  cuotasSaldoCeroOtroEstado: number;
  estadosOtrasCuotas: string;
  totalPagado: number;
  saldoPendiente: number;
}

// Dónde está el capital de cada cobrador, a hoy
export interface ComposicionCapital {
  cobradorId: number | null;
  cobradorNombre: string;
  prestamos: number;
  activos: number;
  vencidos: number;
  vencidosSinSaldo: number;
  sinCuotas: number;
  capitalPrestado: number;
  recuperado: number;
  atrasadoMesesPasados: number;
  pendienteEsteMes: number;
  mesesFuturos: number;
  congelados: number;
}

// Fondos: Sistema, Papelería, Renovación, Cobro de intereses y Cobro de mora
export interface MovimientoFondo {
  fecha: string;
  prestamoId: number;
  clienteNombre: string;
  cobradorNombre: string | null;
  monto: number;
  medioPago: string | null;
  observaciones: string | null;
}

export interface Fondo {
  clave: 'Sistema' | 'Papeleria' | 'Renovacion' | 'Intereses' | 'Mora';
  nombre: string;
  total: number;
  esteMes: number;
  cantidadMovimientos: number;
  movimientos: MovimientoFondo[];
}

// Préstamo cuyas cuotas eran todas de meses anteriores y todavía debe saldo
export interface PrestamoVencido {
  prestamoId: number;
  clienteNombre: string;
  cobradorId: number | null;
  cobradorNombre: string | null;
  esCongelado: boolean;
  ultimaFechaCobro: string;
  cuotaMasAntiguaSinPagar: string;
  diasVencido: number;
  cuotasPendientes: number;
  saldoPendiente: number;
  capitalPendiente: number;
  interesPendiente: number;
}

export interface SalarioCobrador {
  cobradorId: number;
  cobradorNombre: string;
  salarioMensual: number;
}

export interface InteresMensualPrestamo {
  prestamoId: number;
  clienteNombre: string;
  cobradorId?: number | null;
  cobradorNombre?: string | null;
  esCongelado: boolean;
  cuotasPagadas: number;
  montoPagado: number;
  capitalCobrado: number;
  interesCobrado: number;
}

export interface InteresMensual {
  mes: string;
  interesCobrado: number;
  prestamos: InteresMensualPrestamo[];
  programado: ProgramadoCobrador[];
  otrosPagos: OtrosPagosCobrador[];
}

// Pagos del mes que no se registran en cuotas, por cobrador
export interface OtrosPagosCobrador {
  cobradorId: number | null;
  cobradorNombre: string | null;
  prestamos: number;
  abonosCapital: number;
  mora: number;
  soloInteres: number;
}

// Cuotas con fecha de cobro dentro del mes (lo programado), por cobrador
export interface ProgramadoCobrador {
  cobradorId: number | null;
  cobradorNombre: string | null;
  prestamos: number;
  cuotas: number;
  cuotasPagadas: number;
  capitalProgramado: number;
  interesProgramado: number;
  totalProgramado: number;
  pagado: number;
  pendiente: number;
  terminados: number;
  saldadoSinPago: number;
}





// ── Tablero ──────────────────────────────────────────────
export interface NotaTablero {
  id: number;
  prestamoId: number;
  clienteNombre: string;
  clienteCedula: string;
  clienteTelefono?: string;
  cobradorId?: number;
  cobradorNombre?: string;
  estadoPrestamo: string;
  contenido: string;
  fechaCompromiso?: string; // yyyy-MM-dd
  montoCompromiso?: number;
  cumplida: boolean;
  fechaCumplida?: string;
  fechaCreacion: string;
  usuarioNombre: string;
}

export interface GuardarNotaPrestamoDto {
  prestamoId: number;
  contenido: string;
  fechaCompromiso?: string | null;
  montoCompromiso?: number | null;
}

/** saldo > 0: el cobrador le debe a la oficina; saldo < 0: la oficina le debe al cobrador */
export interface CuentaCobrador {
  cobradorId: number;
  cobradorNombre: string;
  activo: boolean;
  saldo: number;
  cantidadMovimientos: number;
  ultimoMovimiento?: string;
}

export type TipoMovimientoCuenta = 'CobradorDebe' | 'OficinaDebe';

export interface MovimientoCuentaCobrador {
  id: number;
  cobradorId: number;
  tipo: TipoMovimientoCuenta;
  monto: number;
  descripcion: string;
  fecha: string; // yyyy-MM-dd
  fechaCreacion: string;
  usuarioNombre: string;
  saldoAcumulado: number;
}
