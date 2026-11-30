import { NextResponse, type NextRequest } from "next/server";
import { DomainError } from "@/lib/errors";
import { getStationSensorReading } from "@/modules/devices/queries";
import { getCurrentActor } from "@/modules/identity/service";
import { assertCan } from "@/modules/identity/permissions";

// GET /api/weighings/sensor?container=CODE · Lectura del sensor de la estación del contenedor, para Registro.
// Solo lectura y con sesión: proponer un peso NO crea nada. El pesaje se crea al confirmar (acción del formulario),
// y la BD vuelve a validar la lectura (estable, reciente, misma estación, mismo origen, no usada).

export const dynamic = "force-dynamic";

const fail = (e: DomainError) =>
  NextResponse.json({ error: { code: e.code, message: e.userMessage } }, { status: e.status, headers: { "cache-control": "no-store" } });

export async function GET(req: NextRequest) {
  try {
    const actor = await getCurrentActor();
    assertCan(actor, "weighing:create");
    const code = (req.nextUrl.searchParams.get("container") ?? "").trim();
    if (!code || code.length > 64) return fail(new DomainError("container_required"));
    const now = new Date();
    const s = await getStationSensorReading(actor, code, now);
    return NextResponse.json(
      s
        ? {
            sensor: {
              deviceCode: s.deviceCode,
              deviceState: s.deviceState,
              dataOrigin: s.dataOrigin,
              latest: s.latest && { ...s.latest, receivedAt: s.latest.receivedAt.toISOString() },
              stable: s.stable && { ...s.stable, receivedAt: s.stable.receivedAt.toISOString() },
              usable: s.usable,
            },
            serverTime: now.toISOString(),
          }
        : { sensor: null, serverTime: now.toISOString() },
      { headers: { "cache-control": "no-store" } },
    );
  } catch (err) {
    if (err instanceof DomainError) return fail(err);
    console.error("[api/weighings/sensor] error inesperado", (err as Error).message);
    return fail(new DomainError("unexpected"));
  }
}
