import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { Pool } from "pg";
import { counts, createTestDb, type TestDb } from "../helpers/db";
import { hashDeviceToken, newDeviceToken } from "../../src/modules/devices/token";
import type { Actor } from "../../src/modules/identity/types";

/** Vista «Acumulación»: solo lee lecturas (RLS por zona), no mezcla real con DEMO y no crea nada. PostgreSQL local. */
let db: TestDb;
let q: typeof import("../../src/modules/sensor-analytics/queries");
let operator: Actor, admin: Actor;

async function device(code: string, containerCode: string) {
  const r = await db.admin.query(
    `insert into hc.devices (device_code, name, container_id, token_hash, token_prefix, data_origin, created_by)
     select $1, $1, c.id, $2, 'hcd_test', c.data_origin, $3 from hc.containers c where c.code = $4 returning id`,
    [code, hashDeviceToken(newDeviceToken()), db.ids.admin, containerCode],
  );
  return r.rows[0].id as string;
}

/** Lecturas de hace `minsAgo` minutos (hora del servidor). */
async function readings(deviceId: string, series: [minsAgo: number, grams: number, quality?: string][]) {
  for (const [m, g, quality] of series) {
    await db.admin.query(
      `insert into hc.sensor_readings (device_id, container_id, message_id, schema_version, measured_at, received_at, clock_ok, effective_at,
                                       weight_g, quality, firmware_version, data_origin)
       select d.id, d.container_id, gen_random_uuid(), 1, now() - make_interval(mins => $2), now() - make_interval(mins => $2), true,
              now() - make_interval(mins => $2), $3, $4, 'test', d.data_origin from hc.devices d where d.id = $1`,
      [deviceId, m, g, quality ?? "stable"],
    );
  }
}

beforeAll(async () => {
  db = await createTestDb();
  process.env.DATABASE_URL = db.url;
  process.env.DB_APP_ROLE = "hc_app";
  q = await import("../../src/modules/sensor-analytics/queries");
  operator = { userId: db.ids.operator, email: "x@x.test", displayName: "op", roles: [{ role: "operador", zoneId: db.ids.zoneCowork }] };
  admin = { userId: db.ids.admin, email: "x@x.test", displayName: "ad", roles: [{ role: "administrador", zoneId: null }] };

  const cowork = await device("ACU-COWORK", "DEMO-Z01-EST01-PET");
  await readings(cowork, [[50, 0], [40, 300], [35, 900, "unstable"], [30, 500], [20, 40]]); // +300, +200, vaciado
  const lab = await device("ACU-LAB", "DEMO-Z02-EST01-ALUMINIO");
  await readings(lab, [[50, 0], [40, 1000]]);
  await db.admin.query(
    "insert into hc.containers (station_id, material_id, code, data_origin) select station_id, material_id, 'REAL-ACU', 'real' from hc.containers where code = 'DEMO-Z01-EST01-PET'",
  );
  const real = await device("ACU-REAL", "REAL-ACU");
  await readings(real, [[50, 0], [40, 700]]);
});

afterAll(async () => {
  const g = globalThis as unknown as { __hcPool?: Pool };
  await g.__hcPool?.end().catch(() => undefined);
  delete g.__hcPool;
  await db.drop();
});

describe("acumulación estimada desde lecturas", () => {
  it("DEMO del administrador: suma depósitos de todas las zonas e ignora lecturas inestables", async () => {
    const r = await q.getAccumulation(admin, { origin: "demo", days: 7, container: null });
    expect(r.summary.totalG).toBe(300 + 200 + 1000);
    expect(r.summary.deposits).toBe(3);
    expect(r.summary.emptyings).toBe(1);
    expect(r.readings).toBe(6); // 4 + 2 estables; la inestable no entra
  });

  it("el operador solo ve su zona (RLS) y el filtro por contenedor funciona", async () => {
    const r = await q.getAccumulation(operator, { origin: "demo", days: 7, container: null });
    expect(r.summary.totalG).toBe(500);
    expect(r.containers.map((c) => c.code)).toEqual(["DEMO-Z01-EST01-PET"]);
    const lab = await q.getAccumulation(admin, { origin: "demo", days: 7, container: "DEMO-Z02-EST01-ALUMINIO" });
    expect(lab.summary.totalG).toBe(1000);
  });

  it("real y DEMO nunca se mezclan, y consultar no crea pesajes ni lotes", async () => {
    const before = await counts(db);
    const real = await q.getAccumulation(admin, { origin: "real", days: 7, container: null });
    expect(real.summary.totalG).toBe(700);
    expect(real.containers.map((c) => c.code)).toEqual(["REAL-ACU"]);
    expect(await counts(db)).toEqual(before);
  });

  it("filtros: período y origen inválidos vuelven a los valores por defecto", () => {
    expect(q.parseAccumulationFilters({ dias: "999", origin: "x", contenedor: " demo-z01-est01-pet " })).toEqual({
      origin: "real",
      days: 28,
      container: "DEMO-Z01-EST01-PET",
    });
  });
});
