import { createHash, randomBytes } from "node:crypto";
import { Client } from "pg";
import { addDays, santiagoToday } from "../src/lib/time";
import { buildClientConfig, describeTarget, parseTarget } from "../src/lib/db-config";
import { detectEvents, summarize } from "../src/modules/sensor-analytics/accumulation";
import { simulateHistory } from "../src/modules/sensor-analytics/simulate";
import { loadEnv } from "./env";

/**
 * Historial SIMULADO de lecturas (DEMO) para la vista «Acumulación» en la presentación.
 *
 *   npm run iot:history                                   → simulación: muestra qué cargaría (no escribe)
 *   npm run iot:history -- --apply                        → carga en la base LOCAL
 *   CONFIRM_REMOTE_SEED=<host> npm run iot:history -- --apply   → carga en un proyecto remoto de DESARROLLO
 *
 * Opciones: --days=28 (días hasta AYER), --container=DEMO-Z01-EST01-PET (debe ser DEMO).
 * Reglas:
 *   · Crea (o reutiliza) un dispositivo propio «HUB-SIM-HISTORIAL», REVOCADO desde el inicio: nadie puede enviar con él,
 *     no aparece en Registro y no se confunde con el ESP32 real. Su token se genera y se descarta (solo se guarda el hash).
 *   · Lecturas con firmware «sim-historial-1» y data_origin = 'demo' (el del contenedor). Termina AYER a las 23:50: nunca
 *     sirve para confirmar un pesaje (la BD exige lecturas de menos de 5 minutos).
 *   · Idempotente: el messageId sale de un hash (dispositivo + hora), así repetir la carga no duplica lecturas.
 *   · No crea pesajes, lotes ni movimientos.
 */
const DEVICE_CODE = "HUB-SIM-HISTORIAL";
const FIRMWARE = "sim-historial-1";

function arg(name: string): string | undefined {
  const a = process.argv.find((x) => x === `--${name}` || x.startsWith(`--${name}=`));
  if (!a) return undefined;
  return a.includes("=") ? a.slice(a.indexOf("=") + 1) : "true";
}

/** UUID determinista (formato v4) a partir de un texto. */
function stableUuid(text: string): string {
  const h = createHash("sha256").update(text).digest("hex");
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-4${h.slice(13, 16)}-${((parseInt(h[16]!, 16) & 0x3) | 0x8).toString(16)}${h.slice(17, 20)}-${h.slice(20, 32)}`;
}

async function main() {
  loadEnv();
  const apply = arg("apply") === "true";
  const days = Math.min(120, Math.max(1, Number(arg("days") ?? 28) || 28));
  const containerCode = (arg("container") ?? "DEMO-Z01-EST01-PET").toUpperCase();
  const url = process.env.MIGRATION_DATABASE_URL || process.env.DATABASE_URL;
  if (!url) throw new Error("Defina MIGRATION_DATABASE_URL o DATABASE_URL (ver .env.example).");
  const target = parseTarget(url);
  console.log(`Destino: ${describeTarget(target)}`);
  if (apply && !target.local && process.env.CONFIRM_REMOTE_SEED !== target.host) {
    throw new Error(`Destino remoto: para cargar el historial DEMO defina CONFIRM_REMOTE_SEED=${target.host} (confirmación explícita).`);
  }

  const lastDay = addDays(santiagoToday(), -1);
  const readings = simulateHistory({ lastDay, days });
  const s = summarize(
    detectEvents(readings.filter((r) => r.quality === "stable").map((r) => ({ deviceId: "sim", at: r.at, weightG: r.weightG }))),
    addDays(lastDay, -(days - 1)),
    lastDay,
  );
  console.log(
    `Historial: ${days} días (${addDays(lastDay, -(days - 1))} a ${lastDay}) · ${readings.length} lecturas · ` +
      `${s.deposits} depósitos · ${(s.totalG / 1000).toFixed(1)} kg · ${s.emptyings} vaciados · contenedor ${containerCode}`,
  );
  if (!apply) {
    console.log("Simulación: no se escribió nada. Agregue --apply para cargarlo.");
    return;
  }

  const client = new Client(buildClientConfig(url));
  await client.connect();
  try {
    await client.query("begin");
    const c = (
      await client.query<{ id: string; data_origin: string }>("select id, data_origin from hc.containers where code = $1", [containerCode])
    ).rows[0];
    if (!c) throw new Error(`No existe el contenedor ${containerCode}.`);
    if (c.data_origin !== "demo") throw new Error(`El contenedor ${containerCode} no es DEMO: el historial simulado solo va en contenedores DEMO.`);

    let dev = (await client.query<{ id: string; container_id: string }>("select id, container_id from hc.devices where device_code = $1", [DEVICE_CODE])).rows[0];
    if (!dev) {
      const adminId = (
        await client.query<{ id: string }>(
          `select p.id from hc.profiles p join hc.user_roles r on r.user_id = p.id
            where r.role = 'administrador' and p.active order by p.created_at limit 1`,
        )
      ).rows[0]?.id;
      if (!adminId) throw new Error("No hay un administrador activo para registrar el dispositivo simulado.");
      const token = "hcd_" + randomBytes(32).toString("base64url"); // se descarta: el dispositivo nace revocado
      dev = (
        await client.query<{ id: string; container_id: string }>(
          `insert into hc.devices (device_code, name, container_id, token_hash, token_prefix, data_origin, created_by, revoked_at, revoked_by)
           values ($1, 'Historial simulado (DEMO, solo presentación)', $2, $3, 'hcd_sim', 'demo', $4, now(), $4)
           returning id, container_id`,
          [DEVICE_CODE, c.id, createHash("sha256").update(token).digest("hex"), adminId],
        )
      ).rows[0]!;
      await client.query(
        "insert into hc.audit_logs (actor_id, entity, entity_id, action, new_summary) values ($1, 'device', $2, 'create', $3)",
        [adminId, dev.id, JSON.stringify({ deviceCode: DEVICE_CODE, simulated: true, revoked: true })],
      );
      console.log(`Dispositivo ${DEVICE_CODE} creado (revocado, solo para el historial).`);
    } else if (dev.container_id !== c.id) {
      throw new Error(`${DEVICE_CODE} ya existe en otro contenedor; use ese contenedor con --container.`);
    }

    let inserted = 0;
    const CHUNK = 500;
    for (let i = 0; i < readings.length; i += CHUNK) {
      const part = readings.slice(i, i + CHUNK);
      const r = await client.query(
        `insert into hc.sensor_readings (device_id, container_id, message_id, schema_version, measured_at, received_at, clock_ok,
                                         effective_at, weight_g, quality, firmware_version, data_origin)
         select $1, $2, m, 1, t, t, true, t, w, q, $3, 'demo'
           from unnest($4::uuid[], $5::timestamptz[], $6::bigint[], $7::text[]) as x(m, t, w, q)
         on conflict (device_id, message_id) do nothing`,
        [
          dev.id,
          c.id,
          FIRMWARE,
          part.map((p) => stableUuid(`${DEVICE_CODE}|${p.at.toISOString()}`)),
          part.map((p) => p.at.toISOString()),
          part.map((p) => p.weightG),
          part.map((p) => p.quality),
        ],
      );
      inserted += r.rowCount ?? 0;
    }
    await client.query("commit");
    console.log(`Lecturas nuevas: ${inserted} (ya existían: ${readings.length - inserted}). No se crearon pesajes ni lotes.`);
  } catch (e) {
    await client.query("rollback").catch(() => undefined);
    throw e;
  } finally {
    await client.end();
  }
}

main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
