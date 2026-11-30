import "server-only";
import { withActor } from "@/lib/db";
import { addDays, santiagoDayRangeToUtc, santiagoToday } from "@/lib/time";
import type { Actor } from "@/modules/identity/types";
import type { DataOrigin } from "@/modules/indicators/filters";
import { detectEvents, summarize, type AccumulationSummary, type SensorPoint } from "./accumulation";

export const PERIOD_DAYS = [7, 14, 28, 56] as const;
export type PeriodDays = (typeof PERIOD_DAYS)[number];

export interface AccumulationFilters {
  origin: DataOrigin;
  days: PeriodDays;
  container: string | null; // código del contenedor; null = todos los visibles
}

type SP = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export function parseAccumulationFilters(raw: SP): AccumulationFilters {
  const origin: DataOrigin = one(raw.origin) === "demo" ? "demo" : "real";
  const n = Number(one(raw.dias));
  const days = (PERIOD_DAYS as readonly number[]).includes(n) ? (n as PeriodDays) : 28;
  const c = (one(raw.contenedor) ?? "").trim().toUpperCase();
  return { origin, days, container: c && c.length <= 64 ? c : null };
}

export interface SensorContainerOption {
  code: string;
  label: string;
}

export interface AccumulationResult {
  summary: AccumulationSummary;
  readings: number;
  containers: SensorContainerOption[];
}

/**
 * Lecturas ESTABLES del período (RLS: solo contenedores visibles para el actor) y su resumen por hora y día.
 * Solo lectura: no crea ni modifica nada. Termina en el día de hoy (hora de Chile).
 */
export async function getAccumulation(actor: Actor, f: AccumulationFilters, now: Date = new Date()): Promise<AccumulationResult> {
  const to = santiagoToday(now);
  const from = addDays(to, -(f.days - 1));
  const range = santiagoDayRangeToUtc(from, to);
  return withActor(
    actor.userId,
    async (db) => {
      const params: unknown[] = [f.origin, range.from, range.to];
      let containerSql = "";
      if (f.container) {
        params.push(f.container);
        containerSql = `and c.code = $${params.length}`;
      }
      const { rows } = await db.query<{ device_id: string; effective_at: Date; weight_g: number }>(
        `select r.device_id, r.effective_at, r.weight_g
           from hc.sensor_readings r
           join hc.containers c on c.id = r.container_id
          where r.data_origin = $1 and r.quality = 'stable' and r.weight_g is not null
            and r.effective_at >= $2 and r.effective_at < $3 ${containerSql}
          order by r.device_id, r.effective_at`,
        params,
      );
      const opts = await db.query<{ code: string; material_name: string; zone_name: string }>(
        `select distinct c.code, m.name as material_name, z.name as zone_name
           from hc.devices d
           join hc.containers c on c.id = d.container_id
           join hc.stations s on s.id = c.station_id
           join hc.zones z on z.id = s.zone_id
           join hc.materials m on m.id = c.material_id
          where c.data_origin = $1
          order by c.code`,
        [f.origin],
      );
      const points: SensorPoint[] = rows.map((r) => ({ deviceId: r.device_id, at: r.effective_at, weightG: Number(r.weight_g) }));
      return {
        summary: summarize(detectEvents(points), from, to),
        readings: rows.length,
        containers: opts.rows.map((o) => ({ code: o.code, label: `${o.code} — ${o.material_name} — ${o.zone_name}` })),
      };
    },
    { readOnly: true },
  );
}
