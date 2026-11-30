import { addDays, santiagoLocalToUtc } from "@/lib/time";
import { weekdayOfDate } from "./accumulation";

/**
 * Historial SIMULADO de un contenedor con sensor (solo DEMO, para la presentación): una lectura cada 10 minutos con el
 * peso acumulado. Es determinista (misma semilla → mismos datos) para poder repetir la carga sin duplicar.
 *
 * Supuestos del modelo (inventados, NO son mediciones; sirven para mostrar cómo se ven los patrones):
 *   · Hub con actividad de lunes a viernes entre 08:00 y 20:59, con más depósitos a media mañana, al almuerzo
 *     (13–14 h) y al final de la tarde; sábado bajo y domingo casi nulo. En el modelo, el jueves tiene la mayor intensidad (los datos generados pueden variar).
 *   · Cada depósito es de 1 a 4 envases (≈ 15–400 g en total).
 *   · El contenedor se vacía a las 19:40 de lunes a viernes, y antes si supera 6 kg.
 */
export interface SimulatedReading {
  at: Date;
  weightG: number;
  quality: "stable" | "unstable";
}

export interface SimulationOptions {
  /** Último día simulado (AAAA-MM-DD, hora de Chile), incluido. */
  lastDay: string;
  days: number;
  seed?: number;
}

/** Generador pseudoaleatorio con semilla (mulberry32). */
function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const DAY_FACTOR = [1.0, 1.1, 1.15, 1.3, 0.9, 0.35, 0.1]; // lunes … domingo

/** Intensidad de depósitos (promedio por bloque de 10 min) según día de la semana y hora. */
export function depositRate(weekday: number, hour: number): number {
  const weekend = weekday >= 5;
  const open = weekend ? hour >= 10 && hour <= 16 : hour >= 8 && hour <= 20;
  if (!open) return 0.01;
  let f = 0.32;
  if (hour === 10 || hour === 11) f *= 1.6;
  if (hour === 13) f *= 2.6;
  if (hour === 14) f *= 1.9;
  if (hour === 17 || hour === 18) f *= 1.5;
  if (hour === 8 || hour === 20) f *= 0.5;
  return f * DAY_FACTOR[weekday]!;
}

export function simulateHistory(opts: SimulationOptions): SimulatedReading[] {
  const rand = rng(opts.seed ?? 20261130);
  const gauss = () => {
    const u = Math.max(1e-9, rand());
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rand());
  };
  const poisson = (lambda: number) => {
    const l = Math.exp(-lambda);
    let k = 0;
    let p = 1;
    do {
      k++;
      p *= rand();
    } while (p > l);
    return k - 1;
  };

  const out: SimulatedReading[] = [];
  let level = 0;
  const firstDay = addDays(opts.lastDay, -(opts.days - 1));
  for (let i = 0; i < opts.days; i++) {
    const day = addDays(firstDay, i);
    const wd = weekdayOfDate(day);
    for (let slot = 0; slot < 144; slot++) {
      const h = Math.floor(slot / 6);
      const m = (slot % 6) * 10;
      const local = `${day}T${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
      const utc = santiagoLocalToUtc(local);
      if (!utc.ok) continue; // hora inexistente por cambio de horario

      const n = poisson(depositRate(wd, h));
      for (let k = 0; k < n; k++) {
        const items = 1 + Math.floor(rand() * 4);
        level += Math.min(400, Math.max(15, Math.round(items * (28 + rand() * 22) * (1 + 0.25 * gauss()))));
      }
      const emptyNow = (wd < 5 && h === 19 && m === 40 && level > 0) || level > 6000;
      if (emptyNow) level = 0;

      const unstable = n > 0 && rand() < 0.04; // alguien está depositando justo al medir
      out.push({
        at: utc.date,
        weightG: Math.max(0, Math.round(level + 4 * gauss() + (unstable ? 60 * rand() : 0))),
        quality: unstable ? "unstable" : "stable",
      });
    }
  }
  return out;
}
