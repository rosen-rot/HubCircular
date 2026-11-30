import type { Metadata } from "next";
import Link from "next/link";
import { CalendarClock, CalendarDays, Clock, Scale, Trash2 } from "lucide-react";
import { BarChart, Heatmap } from "@/components/acumulacion/charts";
import { Forbidden } from "@/components/forbidden";
import { Button } from "@/components/ui/button";
import { Alert, Card, DemoBadge } from "@/components/ui/card";
import { Field, Select } from "@/components/ui/field";
import { KpiCard } from "@/components/ui/kpi-card";
import { PageHeader } from "@/components/ui/page-header";
import { requireActorWith } from "@/modules/identity/guards";
import { can } from "@/modules/identity/permissions";
import { DEPOSIT_MIN_G, EMPTY_MAX_G, WEEKDAY_LABELS, WEEKDAY_SHORT } from "@/modules/sensor-analytics/accumulation";
import { PERIOD_DAYS, getAccumulation, parseAccumulationFilters } from "@/modules/sensor-analytics/queries";
import { formatKg } from "@/modules/weighing/units";

export const metadata: Metadata = { title: "Acumulación por hora y día" };
export const dynamic = "force-dynamic";

type SP = Record<string, string | string[] | undefined>;

const kg = (g: number) => formatKg(Math.round(g));
const hh = (h: number) => `${String(h).padStart(2, "0")}:00`;
const dm = (d: string) => `${d.slice(8, 10)}/${d.slice(5, 7)}`;

export default async function AcumulacionPage({ searchParams }: { searchParams: Promise<SP> }) {
  const { actor, allowed } = await requireActorWith("indicators:read", "/acumulacion");
  if (!allowed || !can(actor, "device:read")) return <Forbidden what="el análisis de acumulación" />;

  const filters = parseAccumulationFilters(await searchParams);
  const { summary: s, readings, containers } = await getAccumulation(actor, filters);
  const demo = filters.origin === "demo";
  const peakCell = s.peakCell;
  const demoHref = `/acumulacion?origin=demo&dias=${filters.days}`;

  return (
    <div className="space-y-6">
      <PageHeader
        icon={CalendarClock}
        title={<>Acumulación por hora y día {demo ? <DemoBadge /> : null}</>}
        subtitle="Cuánto se deposita en los contenedores con sensor, según las lecturas de peso (una cada 10 minutos)."
      />

      <Alert tone="info">
        Es una <strong>estimación a partir de las lecturas del sensor</strong>: cuenta como depósito cada aumento de peso de al menos{" "}
        {DEPOSIT_MIN_G} g. No suma a «Reciclable captado» ni crea lotes; los indicadores oficiales siguen siendo los pesajes
        confirmados en Registro.
      </Alert>

      <Card>
        <form method="get" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-label="Filtros de acumulación">
          <Field id="dias" label="Período">
            <Select id="dias" name="dias" defaultValue={String(filters.days)}>
              {PERIOD_DAYS.map((d) => (
                <option key={d} value={d}>{d === 7 ? "Última semana" : `Últimas ${d / 7} semanas`}</option>
              ))}
            </Select>
          </Field>
          <Field id="contenedor" label="Contenedor con sensor">
            <Select id="contenedor" name="contenedor" defaultValue={filters.container ?? ""}>
              <option value="">Todos</option>
              {containers.map((c) => (
                <option key={c.code} value={c.code}>{c.label}</option>
              ))}
            </Select>
          </Field>
          <Field id="origin" label="Origen de los datos" help="origen_datos">
            <Select id="origin" name="origin" defaultValue={filters.origin}>
              <option value="real">Reales</option>
              <option value="demo">DEMO (demostración)</option>
            </Select>
          </Field>
          <div className="flex items-end gap-3">
            <Button type="submit">Aplicar</Button>
            <Button asChild variant="ghost"><Link href="/acumulacion">Restablecer</Link></Button>
          </div>
        </form>
      </Card>

      {s.deposits === 0 ? (
        <Alert tone="warning">
          No hay depósitos detectados {demo ? "en los datos DEMO" : "en lecturas reales"} de este período ({readings} lecturas estables).{" "}
          {!demo ? (
            <>
              Para la demostración, vea los <Link className="font-semibold underline" href={demoHref}>datos DEMO</Link>.
            </>
          ) : null}
        </Alert>
      ) : null}

      <section aria-labelledby="h-resumen" className="space-y-3">
        <h2 id="h-resumen" className="text-xl font-bold text-brand-900">
          Resumen: {dm(s.from)} al {dm(s.to)} ({s.days} días)
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
          <KpiCard icon={Scale} label="Depositado (estimado)" value={kg(s.totalG)} tone="mint">
            {s.deposits} depósitos · {kg(s.totalG / s.days)} por día
          </KpiCard>
          <KpiCard icon={Clock} label="Hora con más depósitos" value={s.peakHour === null ? "—" : hh(s.peakHour)} tone="sky">
            {s.peakHour === null ? "Sin datos" : `De ${hh(s.peakHour)} a ${String(s.peakHour).padStart(2, "0")}:59 · ${kg(s.byHour[s.peakHour]!.avgG)} por día en promedio`}
          </KpiCard>
          <KpiCard icon={CalendarDays} label="Día con más depósitos" value={s.peakWeekday === null ? "—" : WEEKDAY_LABELS[s.peakWeekday]!} tone="amber">
            {s.peakWeekday === null ? "Sin datos" : `${kg(s.byWeekday[s.peakWeekday]!.avgG)} por ${WEEKDAY_LABELS[s.peakWeekday]!.toLowerCase()} en promedio`}
          </KpiCard>
          <KpiCard icon={Trash2} label="Vaciados detectados" value={String(s.emptyings)} tone="lilac">
            El peso bajó a menos de {EMPTY_MAX_G} g{s.removals > 0 ? ` · ${s.removals} retiros parciales` : ""}
          </KpiCard>
        </div>
        {peakCell ? (
          <p className="text-sm text-slate-700">
            Momento de mayor acumulación: <strong>{WEEKDAY_LABELS[peakCell.weekday]} entre {hh(peakCell.hour)} y {String(peakCell.hour).padStart(2, "0")}:59</strong>, con{" "}
            {kg(peakCell.avgG)} en promedio. Lecturas estables analizadas: {readings}.
          </p>
        ) : null}
      </section>

      <Card>
        <section aria-labelledby="h-calor" className="space-y-3">
          <h2 id="h-calor" className="text-lg font-bold text-brand-900">¿Qué día y a qué hora se deposita más?</h2>
          <p className="text-sm text-slate-700">Promedio de kilogramos depositados en cada hora de cada día de la semana (hora de Chile).</p>
          <Heatmap
            heat={s.heat}
            rows={WEEKDAY_SHORT}
            summary={`Mapa de calor de depósitos por día de la semana y hora.${peakCell ? ` Máximo: ${WEEKDAY_LABELS[peakCell.weekday]} a las ${hh(peakCell.hour)}, ${kg(peakCell.avgG)} en promedio.` : ""}`}
          />
        </section>
      </Card>

      <div className="grid gap-6 xl:grid-cols-2">
        <Card>
          <section aria-labelledby="h-hora" className="space-y-3">
            <h2 id="h-hora" className="text-lg font-bold text-brand-900">Por hora del día</h2>
            <p className="text-sm text-slate-700">Promedio diario de kilogramos depositados en cada hora. En naranjo, la hora más alta.</p>
            <BarChart
              data={s.byHour.map((h) => ({ key: String(h.hour), label: String(h.hour).padStart(2, "0"), value: h.avgG, title: `${hh(h.hour)}: ${kg(h.avgG)} por día (${h.count} depósitos en el período)` }))}
              summary={`Depósitos promedio por hora del día.${s.peakHour !== null ? ` Hora más alta: ${hh(s.peakHour)}.` : ""}`}
              xLabel="Hora del día"
              tableCaption="Promedio diario de kilogramos depositados por hora"
              labelEvery={2}
            />
          </section>
        </Card>
        <Card>
          <section aria-labelledby="h-dia" className="space-y-3">
            <h2 id="h-dia" className="text-lg font-bold text-brand-900">Por día de la semana</h2>
            <p className="text-sm text-slate-700">Promedio de kilogramos depositados por cada lunes, martes, etc. del período.</p>
            <BarChart
              data={s.byWeekday.map((w) => ({ key: String(w.weekday), label: WEEKDAY_SHORT[w.weekday]!, value: w.avgG, title: `${WEEKDAY_LABELS[w.weekday]}: ${kg(w.avgG)} en promedio (${w.occurrences} ${w.occurrences === 1 ? "día" : "días"} en el período)` }))}
              summary={`Depósitos promedio por día de la semana.${s.peakWeekday !== null ? ` Día más alto: ${WEEKDAY_LABELS[s.peakWeekday]}.` : ""}`}
              xLabel="Día de la semana"
              tableCaption="Promedio de kilogramos depositados por día de la semana"
            />
          </section>
        </Card>
      </div>

      <Card>
        <section aria-labelledby="h-diario" className="space-y-3">
          <h2 id="h-diario" className="text-lg font-bold text-brand-900">Día a día</h2>
          <p className="text-sm text-slate-700">Kilogramos depositados cada día del período.</p>
          <BarChart
            data={s.byDay.map((d) => ({ key: d.date, label: dm(d.date), value: d.totalG, title: `${WEEKDAY_LABELS[d.weekday]} ${dm(d.date)}: ${kg(d.totalG)} (${d.count} depósitos)` }))}
            summary={`Kilogramos depositados por día, del ${dm(s.from)} al ${dm(s.to)}.`}
            xLabel="Día (dd/mm)"
            tableCaption="Kilogramos depositados por día"
            labelEvery={Math.ceil(s.byDay.length / 14)}
          />
        </section>
      </Card>
    </div>
  );
}
