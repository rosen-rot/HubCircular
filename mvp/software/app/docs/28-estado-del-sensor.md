# 28 · Estado del sensor en Inicio y Contenedores

**Estado (2026-11-30):** implementado y verificado en Windows + PostgreSQL 18 local temporal (pruebas unitarias y de integración). Las pruebas de punta a punta de estas pantallas se reescribieron, pero no se ejecutaron el 30 de noviembre (falta Chromium en el equipo).

## 1. Qué se muestra
| Dónde | Qué |
|---|---|
| `listContainerSensors` (`src/modules/devices/queries.ts`) | Un renglón por contenedor visible (RLS por zona). Si el contenedor tiene varios dispositivos, usa el vigente (no revocado) con el contacto más reciente. Filtra por origen real o DEMO. |
| `/contenedores` | Columna «Sensor»: estado, código del dispositivo y último contacto. Aviso de que es un dato de sensor y no suma captación. Sin dispositivo: «Sin sensor». |
| `/inicio` | Tarjeta «Sensores de contenedores»: resumen por estado y lista por contenedor (desactualizados primero). Respeta el origen elegido: real y DEMO nunca se mezclan. |
| Glosario | «Lectura de sensor» y «Estado del dispositivo», con iconos (i). |

Estados: **En línea**, **Dato desactualizado** (sin contacto durante más minutos que la tolerancia del dispositivo), **Sin datos aún** y **Revocado**.

## 2. Reglas
- El estado del sensor es un dato de **sensor**: no suma captación, no entra en indicadores ni en la descarga.
- Un dato ausente se muestra como «—», nunca como cero.

## 3. Verificación (2026-11-30)
- `tsc` y `eslint` sin errores.
- **Vitest 439/439** (37 archivos), incluido `tests/integration/container-sensors.test.ts`: sin sensor, «sin datos» al crear, «en línea» con una lectura, desactualizado tras la tolerancia, error de sensor sin peso, separación real/DEMO, ámbito por zona y prioridad del dispositivo vigente sobre uno revocado. La telemetría no crea pesajes, lotes ni movimientos.
- `tests/e2e/sensores.spec.ts` reescrito (6 pruebas, con axe-core a 1280 y 390 px). **No ejecutado** el 30 de noviembre.

## 4. Pendiente
- Ejecutar Playwright después de `npx playwright install chromium`.
- Sin alertas automáticas por sensor desactualizado.
