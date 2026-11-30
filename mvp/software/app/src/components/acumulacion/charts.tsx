import { niceAxisMax } from "@/modules/indicators/weeks";
import { formatKg } from "@/modules/weighing/units";

/** Gráficos de la vista Acumulación (SVG propios, sin dependencias). Animados al cargar (clases hc-anim-* de globals.css). */

const BAR = "#2a78d6";
const BAR_PEAK = "#eb6834";
const GRID = "#e2e2de";
const AXIS = "#8b8b86";
const TEXT = "#52514e";

const kg = (g: number) => formatKg(Math.round(g));

export interface BarDatum {
  key: string;
  label: string;
  value: number; // gramos
  title: string;
}

/** Columnas simples (gramos), con la mayor destacada, ejes en kg y tabla equivalente. */
export function BarChart({
  data,
  summary,
  xLabel,
  tableCaption,
  labelEvery = 1,
  height = 260,
}: {
  data: BarDatum[];
  summary: string;
  xLabel: string;
  tableCaption: string;
  labelEvery?: number;
  height?: number;
}) {
  const W = 760;
  const H = height;
  const M = { top: 12, right: 12, bottom: 44, left: 56 };
  const innerW = W - M.left - M.right;
  const innerH = H - M.top - M.bottom;
  const maxKg = Math.max(0, ...data.map((d) => d.value)) / 1000;
  const { max, step } = niceAxisMax(maxKg);
  const y = (k: number) => M.top + innerH - (max > 0 ? (k / max) * innerH : 0);
  const band = innerW / Math.max(1, data.length);
  const barW = Math.min(46, Math.max(4, band * 0.66));
  const ticks: number[] = [];
  for (let t = 0; t <= max + 1e-9 && step > 0; t += step) ticks.push(Number(t.toFixed(6)));
  const peak = Math.max(...data.map((d) => d.value));

  return (
    <figure className="space-y-2">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={summary} className="h-auto w-full max-w-full" focusable="false">
        <title>{summary}</title>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={M.left} x2={W - M.right} y1={y(t)} y2={y(t)} stroke={GRID} strokeWidth={1} />
            <text x={M.left - 8} y={y(t)} textAnchor="end" dominantBaseline="middle" fontSize={12} fill={TEXT}>
              {new Intl.NumberFormat("es-CL").format(t)}
            </text>
          </g>
        ))}
        <text x={14} y={M.top + innerH / 2} transform={`rotate(-90 14 ${M.top + innerH / 2})`} textAnchor="middle" fontSize={12} fill={TEXT}>
          kilogramos
        </text>
        {data.map((d, i) => {
          const x = M.left + band * i + (band - barW) / 2;
          const top = y(d.value / 1000);
          return (
            <g key={d.key}>
              {d.value > 0 ? (
                <rect
                  x={x}
                  y={top}
                  width={barW}
                  height={Math.max(0, y(0) - top)}
                  rx={2}
                  fill={d.value === peak ? BAR_PEAK : BAR}
                  className="hc-anim-bar"
                  style={{ animationDelay: `${Math.min(i, 30) * 35}ms` }}
                >
                  <title>{d.title}</title>
                </rect>
              ) : null}
              {i % labelEvery === 0 ? (
                <text x={x + barW / 2} y={H - M.bottom + 16} textAnchor="middle" fontSize={12} fill={TEXT}>
                  {d.label}
                </text>
              ) : null}
            </g>
          );
        })}
        <line x1={M.left} x2={W - M.right} y1={y(0)} y2={y(0)} stroke={AXIS} strokeWidth={1} />
        <text x={M.left + innerW / 2} y={H - 6} textAnchor="middle" fontSize={12} fill={TEXT}>
          {xLabel}
        </text>
      </svg>
      <details className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
        <summary className="cursor-pointer text-sm font-semibold text-brand-900">Ver tabla de datos</summary>
        <div className="relative mt-2 max-h-64 overflow-auto" tabIndex={0} role="region" aria-label={`${tableCaption} (se desplaza)`}>
          <table className="w-full text-left text-sm">
            <caption className="sr-only">{tableCaption}</caption>
            <thead>
              <tr>
                <th scope="col" className="px-2 py-1">{xLabel}</th>
                <th scope="col" className="px-2 py-1 text-right">Depositado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {data.map((d) => (
                <tr key={d.key}>
                  <th scope="row" className="px-2 py-1 font-normal">{d.label}</th>
                  <td className="px-2 py-1 text-right tabular-nums">{kg(d.value)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </figure>
  );
}

/** Escala secuencial de un solo tono (más oscuro = más depositado). */
function heatColor(t: number): string {
  if (t <= 0) return "#f1f5f9";
  const a = [0xdc, 0xe9, 0xf8];
  const b = [0x1b, 0x4f, 0x9c];
  const c = a.map((v, i) => Math.round(v + (b[i]! - v) * Math.min(1, Math.max(0, t))));
  return `rgb(${c[0]}, ${c[1]}, ${c[2]})`;
}

/** Mapa de calor día de la semana × hora (promedio de gramos depositados). */
export function Heatmap({ heat, rows, summary }: { heat: number[][]; rows: readonly string[]; summary: string }) {
  const cell = 28;
  const gap = 3;
  const left = 44;
  const top = 22;
  const W = left + 24 * (cell + gap);
  const H = top + rows.length * (cell + gap) + 4;
  const max = Math.max(0, ...heat.flat());

  return (
    <figure className="space-y-2">
      <div className="relative overflow-x-auto" tabIndex={0} role="region" aria-label="Mapa de calor por día y hora (se desplaza horizontalmente)">
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={summary} className="h-auto w-full min-w-[640px]" focusable="false">
          <title>{summary}</title>
          {Array.from({ length: 24 }, (_, h) =>
            h % 2 === 0 ? (
              <text key={h} x={left + h * (cell + gap) + cell / 2} y={14} textAnchor="middle" fontSize={11} fill={TEXT}>
                {String(h).padStart(2, "0")}
              </text>
            ) : null,
          )}
          {heat.map((row, wd) => (
            <g key={wd}>
              <text x={left - 8} y={top + wd * (cell + gap) + cell / 2} textAnchor="end" dominantBaseline="middle" fontSize={12} fill={TEXT}>
                {rows[wd]}
              </text>
              {row.map((g, h) => (
                <rect
                  key={h}
                  x={left + h * (cell + gap)}
                  y={top + wd * (cell + gap)}
                  width={cell}
                  height={cell}
                  rx={4}
                  fill={heatColor(max > 0 ? g / max : 0)}
                  className="hc-anim-fade"
                  style={{ animationDelay: `${(wd * 24 + h) * 6}ms` }}
                >
                  <title>{`${rows[wd]} ${String(h).padStart(2, "0")}:00–${String(h).padStart(2, "0")}:59 · ${kg(g)} en promedio`}</title>
                </rect>
              ))}
            </g>
          ))}
        </svg>
      </div>
      <div className="flex items-center gap-2 text-xs text-slate-700" aria-hidden="true">
        <span>Menos</span>
        {[0.05, 0.25, 0.5, 0.75, 1].map((t) => (
          <span key={t} className="inline-block h-3 w-6 rounded-sm" style={{ backgroundColor: heatColor(t) }} />
        ))}
        <span>Más</span>
        <span className="ml-2">(máximo: {kg(max)} por hora)</span>
      </div>
      <details className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
        <summary className="cursor-pointer text-sm font-semibold text-brand-900">Ver tabla de datos</summary>
        <div className="relative mt-2 max-h-72 overflow-auto" tabIndex={0} role="region" aria-label="Tabla del mapa de calor (se desplaza)">
          <table className="w-full min-w-[900px] text-right text-xs">
            <caption className="sr-only">Promedio de kilogramos depositados por día de la semana y hora</caption>
            <thead>
              <tr>
                <th scope="col" className="px-1 py-1 text-left">Día</th>
                {Array.from({ length: 24 }, (_, h) => (
                  <th key={h} scope="col" className="px-1 py-1">{String(h).padStart(2, "0")}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {heat.map((row, wd) => (
                <tr key={wd}>
                  <th scope="row" className="px-1 py-1 text-left font-normal">{rows[wd]}</th>
                  {row.map((g, h) => (
                    <td key={h} className="px-1 py-1 tabular-nums">{g > 0 ? (g / 1000).toFixed(2).replace(".", ",") : "—"}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </figure>
  );
}
