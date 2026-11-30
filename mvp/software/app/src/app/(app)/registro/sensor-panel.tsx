"use client";

import { useEffect, useState } from "react";
import { Alert, Badge, DemoBadge } from "@/components/ui/card";
import { formatGrams, formatKg } from "@/modules/weighing/units";

/** Respuesta de GET /api/weighings/sensor (fechas como texto ISO). */
export interface SensorSnapshot {
  deviceCode: string;
  deviceState: "en_linea" | "desactualizado" | "sin_datos" | "revocado";
  dataOrigin: "real" | "demo";
  latest: { quality: string; weightG: number | null; receivedAt: string } | null;
  stable: { id: string; weightG: number | null; receivedAt: string; used: boolean } | null;
  usable: boolean;
}

export type SensorStatus =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "none" }
  | { kind: "error"; message: string }
  | { kind: "ok"; sensor: SensorSnapshot; serverTime: string };

const STATE_LABEL: Record<SensorSnapshot["deviceState"], string> = {
  en_linea: "En línea",
  desactualizado: "Dato desactualizado",
  sin_datos: "Sin datos aún",
  revocado: "Revocado",
};

const POLL_MS = 2_000;

/** Consulta la lectura del sensor de la estación cada 2 s mientras el contenedor está elegido. Solo lee: no crea nada. */
export function useStationSensor(containerCode: string, enabled: boolean): SensorStatus {
  // El resultado se guarda junto al contenedor consultado: si cambia el contenedor, se muestra «cargando» sin
  // reiniciar el estado dentro del efecto.
  const [result, setResult] = useState<{ code: string; status: SensorStatus } | null>(null);
  const active = enabled && containerCode !== "";
  useEffect(() => {
    if (!active) return;
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const setStatus = (status: SensorStatus) => setResult({ code: containerCode, status });
    const tick = async () => {
      try {
        const res = await fetch(`/api/weighings/sensor?container=${encodeURIComponent(containerCode)}`, { cache: "no-store" });
        const json = (await res.json()) as { sensor?: SensorSnapshot | null; serverTime?: string; error?: { message: string } };
        if (cancelled) return;
        if (!res.ok) setStatus({ kind: "error", message: json.error?.message ?? "No se pudo leer el sensor." });
        else if (!json.sensor) setStatus({ kind: "none" });
        else setStatus({ kind: "ok", sensor: json.sensor, serverTime: json.serverTime ?? new Date().toISOString() });
      } catch {
        if (!cancelled) setStatus({ kind: "error", message: "Sin conexión con la plataforma. Reintentando…" });
      }
      if (!cancelled) timer = setTimeout(tick, POLL_MS);
    };
    void tick();
    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
    };
  }, [containerCode, active]);
  if (!active) return { kind: "idle" };
  if (!result || result.code !== containerCode) return { kind: "loading" };
  return result.status;
}

const ageText = (iso: string, serverTime: string) => {
  const s = Math.max(0, Math.round((new Date(serverTime).getTime() - new Date(iso).getTime()) / 1000));
  return s < 60 ? `hace ${s} s` : `hace ${Math.floor(s / 60)} min`;
};

export function SensorPanel({ status }: { status: SensorStatus }) {
  if (status.kind === "idle") return <p className="text-sm text-slate-700">Seleccione un contenedor para ver el peso del sensor de su estación.</p>;
  if (status.kind === "loading") return <p className="text-sm text-slate-700">Buscando el sensor de la estación…</p>;
  if (status.kind === "none")
    return (
      <Alert tone="warning">
        La estación de este contenedor no tiene un sensor registrado. Use «Peso manual» o elija un contenedor de la estación con sensor.
      </Alert>
    );
  if (status.kind === "error") return <Alert tone="error">{status.message}</Alert>;

  const { sensor: s, serverTime } = status;
  const moving = s.latest && s.latest.quality === "unstable";
  const weight = s.stable?.weightG ?? null;

  return (
    <div className="space-y-3" data-testid="sensor-panel">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <span className="font-semibold">Sensor {s.deviceCode}</span>
        <Badge tone={s.deviceState === "en_linea" ? "ok" : "warn"}>{STATE_LABEL[s.deviceState]}</Badge>
        {s.dataOrigin === "demo" ? <DemoBadge /> : null}
      </div>

      <div className="rounded-lg border border-slate-300 bg-white p-4" aria-live="polite">
        <div className="text-sm text-slate-700">Peso detectado por el sensor (última lectura estable)</div>
        {s.stable && weight !== null ? (
          <>
            <p className="text-3xl font-bold text-brand-900" data-testid="sensor-weight">
              {formatKg(weight)} <span className="text-base font-normal text-slate-600">({formatGrams(weight)})</span>
            </p>
            <p className="mt-1 text-xs text-slate-600">Recibida {ageText(s.stable.receivedAt, serverTime)} · calidad: estable</p>
          </>
        ) : (
          <p className="text-slate-700">Todavía no hay una lectura estable.</p>
        )}
        {moving ? <p className="mt-2 text-sm font-semibold text-amber-900">La balanza se está moviendo: espere a que se estabilice.</p> : null}
      </div>

      {s.stable?.used ? (
        <Alert tone="info">Esta lectura ya se registró. Retire el objeto, espere a que el peso vuelva a cero y coloque el siguiente.</Alert>
      ) : s.stable && (weight ?? 0) <= 0 ? (
        <Alert tone="info">El sensor marca cero. Coloque el residuo en el contenedor y espere unos segundos.</Alert>
      ) : s.stable && !s.usable ? (
        <Alert tone="warning">La lectura tiene más de 5 minutos. Espere una lectura nueva del sensor.</Alert>
      ) : null}

      {s.dataOrigin === "demo" ? (
        <Alert tone="warning">
          Prototipo DEMO: la balanza aún no tiene calibración verificada con una masa de referencia. El peso es referencial y el
          pesaje queda como dato de demostración.
        </Alert>
      ) : null}
    </div>
  );
}
