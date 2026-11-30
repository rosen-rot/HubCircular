import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { Pool } from "pg";
import { createTestDb, type TestDb } from "../helpers/db";
import { hashDeviceToken } from "../../src/modules/devices/token";
import type { Actor } from "../../src/modules/identity/types";

/**
 * Estado del sensor por contenedor (`listContainerSensors`, Inicio y Contenedores) con datos simulados.
 * Todo contra PostgreSQL local; nada toca Supabase.
 */
let db: TestDb;
let cartonId: string; // DEMO, Cowork
let aluminioId: string; // DEMO, Laboratorio
let realId: string; // REAL, Cowork
let admin: Actor, operator: Actor;
let dev: typeof import("../../src/modules/devices/service");
let q: typeof import("../../src/modules/devices/queries");

const actor = (id: string, role: Actor["roles"][number]["role"], zone: string | null): Actor => ({ userId: id, email: "x@x.test", displayName: role, roles: [{ role, zoneId: zone }] });

async function ingest(token: string, deviceCode: string, over: { quality?: string; weight?: number | null } = {}) {
  const c = await db.appClient();
  try {
    await c.query("begin");
    await c.query("select * from hc.iot_ingest_reading($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)", [
      hashDeviceToken(token), deviceCode, crypto.randomUUID(), 1, new Date().toISOString(),
      over.weight === undefined ? 4250 : over.weight, null, null, over.quality ?? "stable", "sim-0.1.0",
    ]);
    await c.query("commit");
  } finally {
    await c.end();
  }
}

const businessCounts = async () =>
  (await db.admin.query(
    "select (select count(*) from hc.weighings)::int w, (select count(*) from hc.batches)::int b, (select count(*) from hc.movements)::int m",
  )).rows[0] as { w: number; b: number; m: number };

beforeAll(async () => {
  db = await createTestDb();
  process.env.DATABASE_URL = db.url;
  process.env.DB_APP_ROLE = "hc_app";
  [dev, q] = await Promise.all([
    import("../../src/modules/devices/service"),
    import("../../src/modules/devices/queries"),
  ]);
  admin = actor(db.ids.admin, "administrador", null);
  operator = actor(db.ids.operator, "operador", db.ids.zoneCowork);
  cartonId = (await db.admin.query("select id from hc.containers where code = 'DEMO-Z01-EST01-CARTON'")).rows[0].id;
  aluminioId = (await db.admin.query("select id from hc.containers where code = 'DEMO-Z02-EST01-ALUMINIO'")).rows[0].id;
  realId = (
    await db.admin.query(
      "insert into hc.containers (station_id, material_id, code, data_origin) select station_id, material_id, 'REAL-CAP-TEST', 'real' from hc.containers where id = $1 returning id",
      [cartonId],
    )
  ).rows[0].id;
});

afterAll(async () => {
  const g = globalThis as unknown as { __hcPool?: Pool };
  await g.__hcPool?.end().catch(() => undefined);
  delete g.__hcPool;
  await db.drop();
});

describe("estado del sensor por contenedor", () => {
  let token: string;

  it("sin sensor: el contenedor aparece con sensor nulo", async () => {
    const list = await q.listContainerSensors(admin);
    const carton = list.items.find((i) => i.containerId === cartonId)!;
    expect(carton.sensor).toBeNull();
  });

  it("al crear el dispositivo queda «sin datos»; con una lectura, «en línea» (y nunca crea captación)", async () => {
    const before = await businessCounts();
    ({ token } = await dev.createDevice(admin, { code: "HUB-CAP-001", name: "Sensor cartón", containerId: cartonId, staleAfterMinutes: 15 }));
    let carton = (await q.listContainerSensors(admin)).items.find((i) => i.containerId === cartonId)!;
    expect(carton.sensor?.state).toBe("sin_datos");
    await ingest(token, "HUB-CAP-001", { weight: 4250 });
    carton = (await q.listContainerSensors(admin)).items.find((i) => i.containerId === cartonId)!;
    expect(carton.sensor?.state).toBe("en_linea");
    expect(carton.sensor?.last).toMatchObject({ weightG: 4250, quality: "stable" });
    expect(await businessCounts()).toEqual(before);
  });

  it("pasada la tolerancia: desactualizado", async () => {
    const later = new Date(Date.now() + 2 * 60 * 60_000);
    const carton = (await q.listContainerSensors(admin, { now: later })).items.find((i) => i.containerId === cartonId)!;
    expect(carton.sensor?.state).toBe("desactualizado");
  });

  it("error de sensor: la última lectura no trae peso (nunca un cero inventado)", async () => {
    await ingest(token, "HUB-CAP-001", { weight: null, quality: "sensor_error" });
    const carton = (await q.listContainerSensors(admin)).items.find((i) => i.containerId === cartonId)!;
    expect(carton.sensor?.last).toMatchObject({ weightG: null, quality: "sensor_error" });
  });

  it("DEMO y real nunca se mezclan: el filtro por origen separa los contenedores", async () => {
    const real = await q.listContainerSensors(admin, { origin: "real" });
    const demo = await q.listContainerSensors(admin, { origin: "demo" });
    expect(real.items.map((i) => i.containerId)).toEqual([realId]);
    expect(real.items.every((i) => i.dataOrigin === "real" && i.sensor === null)).toBe(true);
    expect(demo.items.length).toBeGreaterThan(0);
    expect(demo.items.every((i) => i.dataOrigin === "demo")).toBe(true);
  });

  it("ámbito: el operador de Cowork no ve el contenedor de Laboratorio", async () => {
    const list = await q.listContainerSensors(operator);
    expect(list.items.some((i) => i.containerId === aluminioId)).toBe(false);
    expect(list.items.some((i) => i.containerId === cartonId)).toBe(true);
  });

  it("revocado: el estado lo dice; un dispositivo vigente nuevo tiene prioridad", async () => {
    const devId = (await db.admin.query("select id from hc.devices where device_code = 'HUB-CAP-001'")).rows[0].id;
    await dev.revokeDevice(admin, devId);
    let carton = (await q.listContainerSensors(admin)).items.find((i) => i.containerId === cartonId)!;
    expect(carton.sensor?.state).toBe("revocado");
    const second = await dev.createDevice(admin, { code: "HUB-CAP-002", name: "Sensor cartón 2", containerId: cartonId, staleAfterMinutes: 15 });
    await ingest(second.token, "HUB-CAP-002", { weight: 1200 });
    carton = (await q.listContainerSensors(admin)).items.find((i) => i.containerId === cartonId)!;
    expect(carton.sensor?.deviceCode).toBe("HUB-CAP-002");
    expect(carton.sensor?.state).toBe("en_linea");
  });
});
