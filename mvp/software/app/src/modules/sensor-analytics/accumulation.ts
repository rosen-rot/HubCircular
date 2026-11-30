import { TIME_ZONE, addDays, daysBetween } from "@/lib/time";

/**
 * Acumulación estimada a partir de las LECTURAS del sensor (no son pesajes ni captación).
 *
 * El ESP32 envía el peso del contenedor cada 10 minutos (y cuando cambia). Recorriendo las lecturas estables de cada
 * dispositivo en orden se detectan:
 *   · depósito: el peso sube al menos DEPOSIT_MIN_G respecto del último nivel contado (se cuenta la subida);
 *   · vaciado:  el peso baja al menos DEPOSIT_MIN_G y queda bajo EMPTY_MAX_G (alguien vació el contenedor);
 *   · retiro:   el peso baja al menos DEPOSIT_MIN_G sin quedar vacío.
 * Las variaciones menores que el umbral se consideran ruido y no mueven el nivel, así una acumulación lenta se cuenta
 * una sola vez cuando supera el umbral. Es una ESTIMACIÓN para ver patrones (hora y día); los indicadores oficiales
 * siguen siendo los pesajes confirmados por una persona.
 */
export const DEPOSIT_MIN_G = 50;
export const EMPTY_MAX_G = 100;

export interface SensorPoint {
  deviceId: string;
  at: Date;
  weightG: number;
}

export type EventKind = "deposito" | "vaciado" | "retiro";

export interface AccumulationEvent {
  deviceId: string;
  at: Date;
  grams: number;
  kind: EventKind;
}

export function detectEvents(points: SensorPoint[]): AccumulationEvent[] {
  const byDevice = new Map<string, SensorPoint[]>();
  for (const p of points) {
    const list = byDevice.get(p.deviceId) ?? [];
    list.push(p);
    byDevice.set(p.deviceId, list);
  }
  const events: AccumulationEvent[] = [];
  for (const [deviceId, list] of byDevice) {
    list.sort((a, b) => a.at.getTime() - b.at.getTime());
    let level = list[0]!.weightG; // la primera lectura es la referencia: no se sabe qué pasó antes
    for (const p of list.slice(1)) {
      const d = p.weightG - level;
      if (d >= DEPOSIT_MIN_G) {
        events.push({ deviceId, at: p.at, grams: d, kind: "deposito" });
        level = p.weightG;
      } else if (d <= -DEPOSIT_MIN_G) {
        events.push({ deviceId, at: p.at, grams: -d, kind: p.weightG < EMPTY_MAX_G ? "vaciado" : "retiro" });
        level = p.weightG;
      }
    }
  }
  return events.sort((a, b) => a.at.getTime() - b.at.getTime());
}

/** 0 = lunes … 6 = domingo (semana chilena). */
export const WEEKDAY_LABELS = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"] as const;
export const WEEKDAY_SHORT = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"] as const;

const partsFmt = new Intl.DateTimeFormat("en-US", {
  timeZone: TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  hourCycle: "h23",
  weekday: "short",
});
const WD: Record<string, number> = { Mon: 0, Tue: 1, Wed: 2, Thu: 3, Fri: 4, Sat: 5, Sun: 6 };

/** Fecha (AAAA-MM-DD), hora (0–23) y día de la semana (0 = lunes) en hora de Chile. */
export function santiagoParts(d: Date): { date: string; hour: number; weekday: number } {
  const p = Object.fromEntries(partsFmt.formatToParts(d).map((x) => [x.type, x.value]));
  return { date: `${p.year}-${p.month}-${p.day}`, hour: Number(p.hour) % 24, weekday: WD[p.weekday!] ?? 0 };
}

/** Día de la semana (0 = lunes) de una fecha AAAA-MM-DD (calendario, sin zona horaria). */
export function weekdayOfDate(date: string): number {
  const [y, m, d] = date.split("-").map(Number);
  return (new Date(Date.UTC(y!, m! - 1, d!)).getUTCDay() + 6) % 7;
}

export interface AccumulationSummary {
  from: string;
  to: string;
  days: number;
  totalG: number;
  deposits: number;
  emptyings: number;
  removals: number;
  /** Promedio diario de gramos depositados en cada hora (0–23). */
  byHour: { hour: number; avgG: number; totalG: number; count: number }[];
  /** Promedio de gramos depositados por cada lunes, martes, … del período. */
  byWeekday: { weekday: number; avgG: number; totalG: number; count: number; occurrences: number }[];
  /** heat[weekday][hour]: promedio de gramos depositados en esa hora de ese día de la semana. */
  heat: number[][];
  byDay: { date: string; weekday: number; totalG: number; count: number }[];
  peakHour: number | null;
  peakWeekday: number | null;
  peakCell: { weekday: number; hour: number; avgG: number } | null;
}

/** Resume los depósitos del período [from, to] (fechas locales de Chile, ambas incluidas). */
export function summarize(events: AccumulationEvent[], from: string, to: string): AccumulationSummary {
  const days = daysBetween(from, to) + 1;
  const dates = Array.from({ length: days }, (_, i) => addDays(from, i));
  const occurrences = Array.from({ length: 7 }, () => 0);
  for (const d of dates) occurrences[weekdayOfDate(d)]!++;

  const hourTotal = Array.from({ length: 24 }, () => ({ g: 0, n: 0 }));
  const wdTotal = Array.from({ length: 7 }, () => ({ g: 0, n: 0 }));
  const heatTotal = Array.from({ length: 7 }, () => Array.from({ length: 24 }, () => 0));
  const dayTotal = new Map(dates.map((d) => [d, { g: 0, n: 0 }]));
  let totalG = 0;
  let deposits = 0;
  let emptyings = 0;
  let removals = 0;

  for (const e of events) {
    const p = santiagoParts(e.at);
    if (p.date < from || p.date > to) continue;
    if (e.kind === "vaciado") emptyings++;
    if (e.kind === "retiro") removals++;
    if (e.kind !== "deposito") continue;
    deposits++;
    totalG += e.grams;
    hourTotal[p.hour]!.g += e.grams;
    hourTotal[p.hour]!.n++;
    wdTotal[p.weekday]!.g += e.grams;
    wdTotal[p.weekday]!.n++;
    heatTotal[p.weekday]![p.hour]! += e.grams;
    const dt = dayTotal.get(p.date);
    if (dt) {
      dt.g += e.grams;
      dt.n++;
    }
  }

  const byHour = hourTotal.map((h, hour) => ({ hour, avgG: h.g / days, totalG: h.g, count: h.n }));
  const byWeekday = wdTotal.map((w, weekday) => ({
    weekday,
    avgG: occurrences[weekday]! > 0 ? w.g / occurrences[weekday]! : 0,
    totalG: w.g,
    count: w.n,
    occurrences: occurrences[weekday]!,
  }));
  const heat = heatTotal.map((row, wd) => row.map((g) => (occurrences[wd]! > 0 ? g / occurrences[wd]! : 0)));

  const argmax = <T>(xs: T[], v: (x: T) => number): T | null => {
    let best: T | null = null;
    for (const x of xs) if (v(x) > 0 && (best === null || v(x) > v(best))) best = x;
    return best;
  };
  let peakCell: AccumulationSummary["peakCell"] = null;
  heat.forEach((row, weekday) =>
    row.forEach((avgG, hour) => {
      if (avgG > 0 && (!peakCell || avgG > peakCell.avgG)) peakCell = { weekday, hour, avgG };
    }),
  );

  return {
    from,
    to,
    days,
    totalG,
    deposits,
    emptyings,
    removals,
    byHour,
    byWeekday,
    heat,
    byDay: dates.map((date) => ({ date, weekday: weekdayOfDate(date), totalG: dayTotal.get(date)!.g, count: dayTotal.get(date)!.n })),
    peakHour: argmax(byHour, (h) => h.avgG)?.hour ?? null,
    peakWeekday: argmax(byWeekday, (w) => w.avgG)?.weekday ?? null,
    peakCell,
  };
}
