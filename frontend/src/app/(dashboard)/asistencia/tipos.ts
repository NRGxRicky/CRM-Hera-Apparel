export type EstatusAsistencia = "a-tiempo" | "retardo" | "falta" | "vacaciones" | "incapacidad";
export type TurnoTipo = "Matutino" | "Vespertino" | "Mixto" | "Administrativo";

export interface RegistroChecada {
  id: string;
  empleadoId: string;
  nombre: string;
  puesto: string;
  depto: string;
  turno: TurnoTipo;
  horarioOficialEntrada: string; // ej: "07:00"
  horarioOficialSalida: string;  // ej: "15:00"
  checkIn: string | null;        // ej: "07:08" o null si no checó
  checkOut: string | null;       // ej: "15:04"
  minutosRetraso: number;        // Diferencia contra hora oficial
  dispositivoOrigen: string;     // ej: "Torniquete Entrada Principal"
  estatus: EstatusAsistencia;
}

export interface RelojBiometrico {
  id: string;
  nombre: string;
  ubicacion: string;
  ip: string;
  puerto: number;
  protocolo: string;
  estado: "online" | "offline" | "standby";
  ultimaSincronizacion: string;
  checadasHoy: number;
  modelo: string;
  latencia?: string;
}

export interface ReglasAsistencia {
  toleranciaEntradaMin: number;   // RIT: típicamente 10 min
  retardoMenorMaxMin: number;     // RIT: 11 a 30 min
  retardoMayorMin: number;        // RIT: > 30 min
  extraMinimoMin: number;         // Minutos después del turno para contar extra (15 min)
  maxHorasExtraDia: number;       // LFT Art. 66: máx 3 hrs/día
}
