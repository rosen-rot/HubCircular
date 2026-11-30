import { describe, expect, it } from "vitest";
import { detectEvents, santiagoParts, summarize, weekdayOfDate, type SensorPoint } from "../../src/modules/sensor-analytics/accumulation";
import { depositRate, simulateHistory } from "../../src/modules/sensor-analytics/simulate";

const at = (iso: string) => new Date(iso);
const pts = (dev: string, series: [string, number][]): SensorPoint[] => series.map(([t, w]) => ({ deviceId: dev, at: at(t), weightG: w }));

describe("detección de depósitos desde lecturas", () => {
  it("cuenta subidas ≥ 50 g, ignora ruido y separa vaciado de retiro parcial", () => {
    const ev = detectEvents(
      pts("a", [
        ["2026-11-02T13:00:00Z", 0],
        ["2026-11-02T13:10:00Z", 8], // ruido
        ["2026-11-02T13:20:00Z", 300], // depósito 300
        ["2026-11-02T13:30:00Z", 290], // ruido
        ["2026-11-02T13:40:00Z", 120], // retiro parcial 180
        ["2026-11-02T13:50:00Z", 20], // vaciado (queda < 100 g)
      ]),
    );
    expect(ev.map((e) => [e.kind, e.grams])).toEqual([
      ["deposito", 300],
      ["retiro", 180],
      ["vaciado", 100],
    ]);
  });

  it("una acumulación lenta se cuenta una vez al superar el umbral (no se pierde ni se duplica)", () => {
    const ev = detectEvents(pts("a", [["2026-11-02T13:00:00Z", 0], ["2026-11-02T13:10:00Z", 30], ["2026-11-02T13:20:00Z", 60], ["2026-11-02T13:30:00Z", 90]]));
    expect(ev).toHaveLength(1);
    expect(ev[0]).toMatchObject({ kind: "deposito", grams: 60 });
  });

  it("cada dispositivo tiene su propio nivel (no se restan lecturas de contenedores distintos)", () => {
    const ev = detectEvents([...pts("a", [["2026-11-02T13:00:00Z", 1000], ["2026-11-02T13:10:00Z", 1100]]), ...pts("b", [["2026-11-02T13:05:00Z", 0], ["2026-11-02T13:15:00Z", 200]])]);
    expect(ev.map((e) => [e.deviceId, e.grams])).toEqual([["a", 100], ["b", 200]]);
  });
});

describe("resumen por hora y día (hora de Chile)", () => {
  it("convierte a hora local y día de la semana (0 = lunes)", () => {
    expect(santiagoParts(at("2026-11-02T16:30:00Z"))).toEqual({ date: "2026-11-02", hour: 13, weekday: 0 }); // UTC−3 en noviembre
    expect(weekdayOfDate("2026-11-29")).toBe(6); // domingo
  });

  it("promedia por cantidad de días y por cada día de la semana del período", () => {
    const ev = detectEvents(
      pts("a", [
        ["2026-11-02T15:00:00Z", 0], // lunes 12:00 local
        ["2026-11-02T16:10:00Z", 400], // lunes 13:10 → 400 g
        ["2026-11-09T16:00:00Z", 1000], // lunes siguiente 13:00 → 600 g
      ]),
    );
    const s = summarize(ev, "2026-11-02", "2026-11-15"); // 14 días: 2 lunes
    expect(s.days).toBe(14);
    expect(s.totalG).toBe(1000);
    expect(s.byHour[13]).toMatchObject({ totalG: 1000, count: 2 });
    expect(s.byHour[13]!.avgG).toBeCloseTo(1000 / 14);
    expect(s.byWeekday[0]).toMatchObject({ occurrences: 2, avgG: 500 });
    expect(s.heat[0]![13]).toBe(500);
    expect(s.peakHour).toBe(13);
    expect(s.peakWeekday).toBe(0);
    expect(s.peakCell).toEqual({ weekday: 0, hour: 13, avgG: 500 });
    expect(s.byDay.find((d) => d.date === "2026-11-09")).toMatchObject({ totalG: 600, count: 1 });
  });

  it("sin depósitos: todo en cero y sin picos", () => {
    const s = summarize([], "2026-11-01", "2026-11-07");
    expect(s).toMatchObject({ totalG: 0, deposits: 0, peakHour: null, peakWeekday: null, peakCell: null });
  });
});

describe("historial simulado (solo DEMO)", () => {
  const sim = simulateHistory({ lastDay: "2026-11-29", days: 28 });

  it("una lectura cada 10 minutos, determinista y sin pesos negativos", () => {
    expect(sim).toHaveLength(28 * 144);
    expect(simulateHistory({ lastDay: "2026-11-29", days: 28 })).toEqual(sim);
    expect(sim.every((r) => r.weightG >= 0)).toBe(true);
    expect(sim[1]!.at.getTime() - sim[0]!.at.getTime()).toBe(10 * 60_000);
  });

  it("produce el patrón esperado: pico al almuerzo en días hábiles y casi nada de noche ni el domingo", () => {
    const s = summarize(
      detectEvents(sim.filter((r) => r.quality === "stable").map((r) => ({ deviceId: "sim", at: r.at, weightG: r.weightG }))),
      "2026-11-02",
      "2026-11-29",
    );
    expect(s.peakHour).toBe(13);
    expect(s.byWeekday[6]!.avgG).toBeLessThan(s.byWeekday[3]!.avgG / 4);
    expect(s.byHour[3]!.avgG).toBeLessThan(s.byHour[13]!.avgG / 10);
    expect(s.emptyings).toBeGreaterThanOrEqual(20); // al menos un vaciado por día hábil
    expect(depositRate(6, 3)).toBeLessThan(depositRate(3, 13));
  });
});
