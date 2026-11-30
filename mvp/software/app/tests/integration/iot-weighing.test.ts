import { randomUUID } from "node:crypto";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { Pool } from "pg";
import { counts, createTestDb, type TestDb } from "../helpers/db";
import { hashDeviceToken, newDeviceToken } from "../../src/modules/devices/token";
import type { Actor } from "../../src/modules/identity/types";

/**
 * Feria · pesaje confirmado desde una lectura del sensor (migración 0013).
 * La lectura sigue sin crear captación sola: la persona elige el contenedor y confirma; la BD toma el bruto de la
 * lectura y garantiza que cada lectura se use una sola vez. Todo contra PostgreSQL local.
 */
let db: TestDb;
let petId: string; // DEMO-Z01-EST01-PET: contenedor del sensor (estación EST01, Cowork)
let deviceId: string;
let q: typeof import("../../src/modules/devices/queries");
let operator: Actor;

const CARTON = "DEMO-Z01-EST01-CARTON"; // misma estación que el sensor, otro material
const PET = "DEMO-Z01-EST01-PET";
const ALUMINIO = "DEMO-Z02-EST01-ALUMINIO"; // otra estación (Laboratorio)

async function addDevice(code: string, containerId: string) {
  const token = newDeviceToken();
  const r = await db.admin.query(
    `insert into hc.devices (device_code, name, container_id, token_hash, token_prefix, data_origin, created_by)
     select $1, $1, c.id, $2, 'hcd_test', c.data_origin, $3 from hc.containers c where c.id = $4 returning id`,
    [code, hashDeviceToken(token), db.ids.admin, containerId],
  );
  return r.rows[0].id as string;
}

/** Inserta una lectura como si la hubiera recibido el servidor hace `agoMin` minutos. */
async function addReading(p: { weight?: number | null; quality?: string; agoMin?: number; device?: string } = {}) {
  const dev = p.device ?? deviceId;
  const r = await db.admin.query(
    `insert into hc.sensor_readings (device_id, container_id, message_id, schema_version, measured_at, received_at, clock_ok,
                                     effective_at, weight_g, quality, firmware_version, data_origin)
     select d.id, d.container_id, gen_random_uuid(), 1, now() - make_interval(mins => $2), now() - make_interval(mins => $2), true,
            now() - make_interval(mins => $2), $3, $4, '1.1.0', d.data_origin
       from hc.devices d where d.id = $1
     returning id`,
    [dev, p.agoMin ?? 0, p.weight === undefined ? 494 : p.weight, p.quality ?? "stable"],
  );
  await db.admin.query("update hc.devices set last_seen_at = now(), last_reading_id = $2 where id = $1", [dev, r.rows[0].id]);
  return r.rows[0].id as string;
}

interface Row { o_weighing_id: string; o_batch_id: string; o_net_g: number; o_duplicate: boolean }

const confirm = (actorId: string, p: { code?: string; reading: string; tare?: number; key?: string; notes?: string | null }) =>
  db.asActor(actorId, async (c) => {
    const r = await c.query<Row>("select * from hc.register_weighing_from_reading($1,$2,$3,$4,$5,$6,$7)", [
      actorId, p.code ?? CARTON, p.reading, p.tare ?? 0, p.notes ?? null, false, p.key ?? randomUUID(),
    ]);
    return r.rows[0]!;
  });

beforeAll(async () => {
  db = await createTestDb();
  process.env.DATABASE_URL = db.url;
  process.env.DB_APP_ROLE = "hc_app";
  q = await import("../../src/modules/devices/queries");
  operator = { userId: db.ids.operator, email: "x@x.test", displayName: "op", roles: [{ role: "operador", zoneId: db.ids.zoneCowork }] };
  petId = (await db.admin.query("select id from hc.containers where code = $1", [PET])).rows[0].id;
  deviceId = await addDevice("HUB-ESP32-FERIA", petId);
});

afterAll(async () => {
  const g = globalThis as unknown as { __hcPool?: Pool };
  await g.__hcPool?.end().catch(() => undefined);
  delete g.__hcPool;
  await db.drop();
});

describe("pesaje confirmado desde el sensor", () => {
  it("crea pesaje (iot_confirmed), lote y saldo con el peso de la LECTURA, en el material elegido de la misma estación", async () => {
    const reading = await addReading({ weight: 494 });
    const before = await counts(db);
    const r = await confirm(db.ids.operator, { reading, notes: "  vaso  " });
    expect(r.o_net_g).toBe(494);
    expect(r.o_duplicate).toBe(false);
    expect(await counts(db)).toEqual({ weighings: before.weighings + 1, batches: before.batches + 1, balances: before.balances + 1 });

    const w = (
      await db.admin.query(
        "select w.*, c.code from hc.weighings w join hc.containers c on c.id = w.container_id where w.id = $1",
        [r.o_weighing_id],
      )
    ).rows[0];
    expect(w).toMatchObject({ code: CARTON, gross_g: 494, tare_g: 0, net_g: 494, source: "iot_confirmed", sensor_reading_id: reading, data_origin: "demo", notes: "vaso" });
    const audit = (await db.admin.query("select new_summary from hc.audit_logs where entity = 'weighing' and entity_id = $1", [r.o_weighing_id])).rows[0];
    expect(audit.new_summary).toMatchObject({ source: "iot_confirmed", sensorReadingId: reading, deviceCode: "HUB-ESP32-FERIA", grossG: 494 });
  });

  it("una lectura se usa una sola vez; repetir con la misma clave devuelve el original sin crear nada", async () => {
    const reading = await addReading({ weight: 800 });
    const key = randomUUID();
    const first = await confirm(db.ids.operator, { reading, key });
    const before = await counts(db);
    const again = await confirm(db.ids.operator, { reading, key });
    expect(again).toMatchObject({ o_weighing_id: first.o_weighing_id, o_duplicate: true });
    await expect(confirm(db.ids.operator, { reading })).rejects.toMatchObject({ code: "HC409", message: "reading_already_used" });
    await expect(confirm(db.ids.admin, { reading, code: PET })).rejects.toMatchObject({ code: "HC409", message: "reading_already_used" });
    await expect(confirm(db.ids.operator, { reading, key, code: PET })).rejects.toMatchObject({ code: "HC409", message: "idempotency_conflict" });
    expect(await counts(db)).toEqual(before);
  });

  it("dos confirmaciones simultáneas de la misma lectura: solo una crea el pesaje", async () => {
    const reading = await addReading({ weight: 650 });
    const before = await counts(db);
    const results = await Promise.allSettled([confirm(db.ids.operator, { reading }), confirm(db.ids.admin, { reading })]);
    expect(results.filter((r) => r.status === "fulfilled")).toHaveLength(1);
    const rejected = results.find((r) => r.status === "rejected") as PromiseRejectedResult;
    expect(rejected.reason).toMatchObject({ message: "reading_already_used" });
    expect((await counts(db)).weighings).toBe(before.weighings + 1);
  });

  const invalid: [string, () => Promise<string>, string, string][] = [
    ["lectura inestable", () => addReading({ quality: "unstable", weight: 500 }), "HC422", "reading_not_usable"],
    ["lectura estable en cero", () => addReading({ weight: 0 }), "HC422", "reading_not_usable"],
    ["lectura sin calibrar (sin peso)", () => addReading({ quality: "uncalibrated", weight: null }), "HC422", "reading_not_usable"],
    ["lectura con error del sensor", () => addReading({ quality: "sensor_error", weight: null }), "HC422", "reading_not_usable"],
    ["lectura de hace más de 5 minutos", () => addReading({ agoMin: 6 }), "HC422", "reading_expired"],
    ["lectura inexistente", async () => randomUUID(), "HC404", "reading_not_found"],
  ];
  it.each(invalid)("%s → error y ninguna fila nueva", async (_n, mk, code, message) => {
    const reading = await mk();
    const before = await counts(db);
    await expect(confirm(db.ids.operator, { reading })).rejects.toMatchObject({ code, message });
    expect(await counts(db)).toEqual(before);
  });

  it("rechaza un contenedor de otra estación, de otro origen de datos y una tara mayor o igual al peso", async () => {
    const reading = await addReading({ weight: 300 });
    await expect(confirm(db.ids.admin, { reading, code: ALUMINIO })).rejects.toMatchObject({ code: "HC422", message: "reading_other_station" });
    await db.admin.query(
      "insert into hc.containers (station_id, material_id, code, data_origin) select station_id, material_id, 'REAL-EST01-FERIA', 'real' from hc.containers where code = $1",
      [CARTON],
    );
    await expect(confirm(db.ids.admin, { reading, code: "REAL-EST01-FERIA" })).rejects.toMatchObject({ code: "HC422", message: "reading_origin_mismatch" });
    await expect(confirm(db.ids.operator, { reading, tare: 300 })).rejects.toMatchObject({ code: "HC422", message: "tare_not_less_than_gross" });
    await expect(confirm(db.ids.operator, { reading, tare: -1 })).rejects.toMatchObject({ code: "HC422", message: "invalid_mass" });
    // Sigue disponible: ningún intento fallido la consumió.
    await expect(confirm(db.ids.operator, { reading })).resolves.toMatchObject({ o_net_g: 300 });
  });

  it("permisos: el lector no registra, el operador no sale de su zona y un dispositivo revocado no sirve", async () => {
    const reading = await addReading({ weight: 400 });
    await expect(confirm(db.ids.reader, { reading })).rejects.toMatchObject({ code: "HC403", message: "forbidden" });
    await expect(confirm(db.ids.operator, { reading, code: ALUMINIO })).rejects.toMatchObject({ code: "HC403", message: "forbidden" });
    const other = await addDevice("HUB-ESP32-REVOCADO", petId);
    const r2 = await addReading({ device: other, weight: 400 });
    await db.admin.query("update hc.devices set revoked_at = now(), revoked_by = $2 where id = $1", [other, db.ids.admin]);
    await expect(confirm(db.ids.operator, { reading: r2 })).rejects.toMatchObject({ code: "HC403", message: "device_revoked" });
  });

  it("la BD exige que iot_confirmed tenga lectura (y que manual no la tenga); hc_app no puede ejecutar nada nuevo sin la función", async () => {
    await expect(
      db.admin.query(
        `insert into hc.weighings (container_id, material_id, zone_id, gross_g, tare_g, source, occurred_at, created_by, idempotency_key, data_origin)
         select c.id, c.material_id, s.zone_id, 100, 0, 'iot_confirmed', now(), $1, gen_random_uuid(), 'demo'
           from hc.containers c join hc.stations s on s.id = c.station_id where c.code = $2`,
        [db.ids.admin, CARTON],
      ),
    ).rejects.toMatchObject({ code: "23514" });
    const grants = (
      await db.admin.query(
        `select grantee from information_schema.routine_privileges
          where routine_schema = 'hc' and routine_name = 'register_weighing_from_reading' and privilege_type = 'EXECUTE'`,
      )
    ).rows.map((r) => r.grantee);
    expect(grants).toContain("hc_app");
    expect(grants).not.toContain("PUBLIC");
  });
});

describe("consulta del sensor para Registro (solo lectura)", () => {
  it("propone la última lectura estable de la estación; deja de ser utilizable al usarse", async () => {
    await addReading({ weight: 1200 });
    const stableId = await addReading({ weight: 777 });
    await addReading({ quality: "unstable", weight: 790 }); // alguien mueve el contenedor: la última es inestable
    const s1 = await q.getStationSensorReading(operator, CARTON);
    expect(s1).toMatchObject({ deviceCode: "HUB-ESP32-FERIA", dataOrigin: "demo", usable: true, latest: { quality: "unstable" } });
    expect(s1?.stable).toMatchObject({ id: stableId, weightG: 777, used: false });

    await confirm(db.ids.operator, { reading: stableId });
    const s2 = await q.getStationSensorReading(operator, CARTON);
    expect(s2?.stable).toMatchObject({ id: stableId, used: true });
    expect(s2?.usable).toBe(false);
  });

  it("estación sin sensor → null; contenedor fuera del ámbito del operador → null", async () => {
    expect(await q.getStationSensorReading(operator, "DEMO-Z01-GLOBAL-MIXTO")).toBeNull();
    expect(await q.getStationSensorReading(operator, ALUMINIO)).toBeNull();
  });
});
