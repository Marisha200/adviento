export const BUENOS_AIRES_TZ = 'America/Argentina/Buenos_Aires';
export const ADVENT_YEAR = 2026;
export const ADVENT_MONTH = 12; // December (1-indexed)

/**
 * Configuracion de modo de demostracion:
 * Se habilita unicamente en entorno de desarrollo o cuando VITE_ENABLE_DEMO_MODE === 'true'.
 * En produccion estatica se puede desactivar cambiando ALLOW_DEMO_IN_BUILD a false o mediante variable de entorno.
 */
export const IS_DEMO_AVAILABLE =
  import.meta.env.DEV || import.meta.env.VITE_ENABLE_DEMO_MODE !== 'false';

export interface ArgentinaDateInfo {
  year: number;
  month: number;
  day: number;
  formattedDate: string;
  formattedTime: string;
}

export function getBuenosAiresDateInfo(now: Date = new Date()): ArgentinaDateInfo {
  const partsFormatter = new Intl.DateTimeFormat('es-AR', {
    timeZone: BUENOS_AIRES_TZ,
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  });

  const parts = partsFormatter.formatToParts(now);
  const partMap: Record<string, string> = {};
  for (const part of parts) {
    partMap[part.type] = part.value;
  }

  const year = parseInt(partMap.year || '2026', 10);
  const month = parseInt(partMap.month || '12', 10);
  const day = parseInt(partMap.day || '1', 10);

  const longDateFormatter = new Intl.DateTimeFormat('es-AR', {
    timeZone: BUENOS_AIRES_TZ,
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  const rawFormatted = longDateFormatter.format(now);
  const formattedDate = rawFormatted.charAt(0).toUpperCase() + rawFormatted.slice(1);
  const formattedTime = `${partMap.hour || '00'}:${partMap.minute || '00'} hs (ARG)`;

  return {
    year,
    month,
    day,
    formattedDate,
    formattedTime
  };
}

export type DoorStatus = 'locked' | 'available' | 'discovered';

/**
 * Determina si una puerta (1..25) está desbloqueada según la fecha en America/Argentina/Buenos_Aires
 * o si el modo demostración está activo.
 *
 * Reglas:
 * - Si demoMode es true -> todas las puertas (1..25) están habilitadas.
 * - Si la fecha en Buenos Aires es posterior al 25 de diciembre de 2026 (o cualquier año > 2026) -> todas las puertas disponibles.
 * - Durante diciembre de 2026 (1 al 25): se habilita cada puerta a partir de las 00:00 del día correspondiente,
 *   permitiendo abrir también todas las de fechas anteriores (doorDay <= currentDay).
 * - Si la fecha es anterior al 1 de diciembre de 2026 -> en modo normal están bloqueadas hasta que llegue cada día.
 */
export function isDoorUnlockedByDate(
  doorDay: number,
  dateInfo: ArgentinaDateInfo,
  demoMode: boolean,
  simulatedDay: number | null
): boolean {
  if (demoMode) {
    if (simulatedDay !== null) {
      return doorDay <= simulatedDay;
    }
    return true;
  }

  // Después del 25 de diciembre de 2026, mantener todas las puertas disponibles
  if (dateInfo.year > ADVENT_YEAR) {
    return true;
  }
  if (dateInfo.year === ADVENT_YEAR && dateInfo.month === ADVENT_MONTH && dateInfo.day > 25) {
    return true;
  }

  // Durante diciembre de 2026
  if (dateInfo.year === ADVENT_YEAR && dateInfo.month === ADVENT_MONTH) {
    return doorDay <= dateInfo.day;
  }

  // Antes de diciembre de 2026
  return false;
}

export function getDoorStatus(
  doorDay: number,
  discoveredDays: number[],
  dateInfo: ArgentinaDateInfo,
  demoMode: boolean,
  simulatedDay: number | null
): DoorStatus {
  const unlocked = isDoorUnlockedByDate(doorDay, dateInfo, demoMode, simulatedDay);
  if (!unlocked) {
    return 'locked';
  }
  if (discoveredDays.includes(doorDay)) {
    return 'discovered';
  }
  return 'available';
}
