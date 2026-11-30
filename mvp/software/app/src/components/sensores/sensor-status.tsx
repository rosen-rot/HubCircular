import { Clock } from "lucide-react";
import { Badge } from "@/components/ui/card";
import { DEVICE_STATE_LABEL, relativeAge, type DeviceState } from "@/modules/devices/schema";

const STATE_TONE: Record<DeviceState, "ok" | "warn" | "neutral" | "demo"> = {
  en_linea: "ok",
  desactualizado: "demo",
  sin_datos: "neutral",
  revocado: "warn",
};

/** Estado del sensor de un contenedor. Sin dispositivo: «Sin sensor». El texto siempre acompaña al color. */
export function SensorStateBadge({
  sensor,
  now,
}: {
  sensor: { state: DeviceState; lastSeenAt: Date | null; deviceCode: string } | null;
  now: Date;
}) {
  if (!sensor) {
    return (
      <span className="text-sm text-slate-700" data-testid="estado-sensor" data-state="sin_sensor">
        Sin sensor
      </span>
    );
  }
  return (
    <span className="inline-flex flex-col gap-0.5" data-testid="estado-sensor" data-state={sensor.state}>
      <Badge tone={STATE_TONE[sensor.state]} className="w-fit gap-1">
        {sensor.state === "desactualizado" ? <Clock className="h-3 w-3" aria-hidden="true" /> : null}
        {DEVICE_STATE_LABEL[sensor.state]}
      </Badge>
      <span className="text-xs text-slate-700">
        {sensor.deviceCode} · último contacto {relativeAge(sensor.lastSeenAt, now)}
      </span>
    </span>
  );
}
