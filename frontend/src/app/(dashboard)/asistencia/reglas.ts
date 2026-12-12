import { EstatusAsistencia, ReglasAsistencia } from "./tipos";

export const REGLAS_DEFAULT: ReglasAsistencia = {
  toleranciaEntradaMin: 10,  // Hasta 10 min de tolerancia por RIT
  retardoMenorMaxMin: 30,    // 11 a 30 min = retardo menor
  retardoMayorMin: 31,       // > 30 min = retardo mayor
  extraMinimoMin: 15,        // Comienza a contar extra tras 15 min
  maxHorasExtraDia: 3        // LFT Art. 66
};

/**
 * Convierte un string "HH:MM" a minutos transcurridos desde medianoche
 */
export function timeStringToMinutes(timeStr: string): number {
  const parts = timeStr.trim().split(":");
  if (parts.length < 2) return 0;
  const hours = parseInt(parts[0], 10);
  const minutes = parseInt(parts[1], 10);
  return hours * 60 + minutes;
}

/**
 * Clasifica la entrada de un colaborador según la tolerancia oficial
 */
export function clasificarEntrada(
  checkIn: string | null,
  horarioOficial: string,
  reglas: ReglasAsistencia
): { estatus: EstatusAsistencia; retrasoMin: number } {
  if (!checkIn) {
    return { estatus: "falta", retrasoMin: 0 };
  }

  const minCheckIn = timeStringToMinutes(checkIn);
  const minOficial = timeStringToMinutes(horarioOficial);
  const retraso = minCheckIn - minOficial;

  if (retraso <= 0) {
    // Llegó antes o exacto a la hora
    return { estatus: "a-tiempo", retrasoMin: 0 };
  }

  if (retraso <= reglas.toleranciaEntradaMin) {
    // Dentro de la tolerancia de RIT (ej: 1 a 10 min)
    return { estatus: "a-tiempo", retrasoMin: retraso };
  }

  if (retraso <= reglas.retardoMenorMaxMin) {
    // Retardo menor
    return { estatus: "retardo", retrasoMin: retraso };
  }

  // Más de 30 minutos tarde: considerado falta por retardo mayor si no hay pase
  return { estatus: "falta", retrasoMin: retraso };
}
