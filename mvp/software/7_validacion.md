# 7. Validación

Se siguen los cinco pasos de validación vistos en la [clase 12](../../bitácora/semana_13/3_retroalimentacion_informes.md): función, indicador, criterio, prueba y evidencia.

## 7.1 Pruebas ya realizadas (con datos ficticios)

| Prueba | Resultado | Entorno | Evidencia |
| :-- | :-- | :-- | :-- |
| Pruebas unitarias y de integración (Vitest) | ✅ 465 de 465 (40 archivos) | Windows + PostgreSQL 18 local, 30 nov | `app/docs/15` (30 nov) |
| Pruebas de punta a punta, con revisión de accesibilidad (Playwright + axe) | ✅ 103 de 103, incluidas pantallas a 390 px de ancho | Windows 11, 24 nov | `app/docs/15` (24 nov) |
| Pruebas de punta a punta, con revisión de accesibilidad (Playwright + axe), después de los cambios del 30 nov | ✅ 102 de 102, incluida la pantalla Acumulación a 1280 y 390 px | Windows 11 + PostgreSQL 18 local, 1 dic | `app/docs/15` (1 dic) |
| Registro con el peso del sensor (revisión en el navegador) | ✅ Una lectura estable de 494 g creó el pesaje P-000001 con 494 g netos; la misma lectura no se pudo usar de nuevo | Aplicación y base locales, dispositivo de prueba, 30 nov | `app/docs/15` (30 nov) |
| Simulador enviando lecturas por HTTP (todos los escenarios) | ✅ 53 de 53 envíos con la respuesta esperada; 0 pesajes, lotes o movimientos creados | Aplicación local conectada a Supabase, 24 nov | `app/docs/27` §8 |
| Mensajes con el formato exacto del firmware | ✅ 8 de 8 aceptados (estable, en movimiento, sin calibrar, error del HX711, reintento duplicado) | Windows + PostgreSQL local, 26 nov | `app/docs/15` (26 nov) |
| Migraciones en Supabase | ✅ 0001–0013 aplicadas, con respaldo previo | Supabase, 24–30 nov | `app/docs/14` y `app/docs/15` |
| Respaldo y restauración de la base | ✅ Respaldo real de Supabase restaurado en una base local | 19 nov | `app/docs/24` |

**Límite:** ninguna de estas pruebas usa mediciones reales del Hub ni del contenedor. El firmware 1.0.0 ya envió lecturas desde el ESP32 real (ver 7.2); las versiones 1.1.0 y 1.2.0 compilan, pero no se han probado en el ESP32.

## 7.2 Pruebas pendientes con el ESP32 real

Las lecturas por sí solas **no crean pesajes** (ver [Reglas](4_reglas_medicion.md)), así que las pruebas miden lo que sí hace la plataforma: recibir las lecturas, mostrarlas bien y registrar pesajes correctos.

| ID | Función | Indicador | Criterio de aceptación | Prueba | Evidencia |
| :-- | :-- | :-- | :-- | :-- | :-- |
| **P1** | Recibir lecturas sin perder ni duplicar | Lecturas guardadas / lecturas enviadas, y duplicados guardados | 100 % guardadas y 0 duplicados | Escenarios `duplicado`, `alterado` y `todos` del simulador, más 20 envíos del ESP32 real | Salida del simulador y conteo en Dispositivos |
| **P2** | Mostrar el peso del sensor correcto | Diferencia entre el peso del sensor en Dispositivos y la masa de referencia | Mismo criterio que H-P1 del [hardware](../hardware/7_validacion.md) | Masas conocidas sobre la balanza **calibrada** | Tabla: masa, peso mostrado, error, y captura |
| **P3** | Registrar pesajes correctos | Diferencia entre el neto registrado y la masa de referencia | 0 g de diferencia entre lo ingresado y lo guardado; neto = bruto − tara | 10 pesajes en Registro con masas conocidas | Tabla y exportación del Tablero |
| **P4** | Que la lectura llegue a tiempo | Segundos entre la hora de la lectura (`measured_at`, del ESP32) y la hora de llegada al servidor (`received_at`), guardadas en `sensor_readings` | < 10 s en el 95 % de los casos | 20 envíos con el ESP32 real | Consulta a `sensor_readings` (la pantalla muestra un solo "Momento" por lectura) |

Los criterios son propuestos por el equipo y pueden ajustarse tras la primera prueba, justificando el cambio. La prueba de conexión estable (P5) se omitió: con un envío cada 10 minutos (firmware 1.2.0), una hora deja muy pocas lecturas para que el porcentaje sea útil. La recepción sin pérdidas ni duplicados se evalúa con P1.

> **Primeras pruebas con el ESP32 real (30 de noviembre de 2026, preliminares):** P1 parcial, con 136 lecturas guardadas en 24 h y 0 duplicados; P4 pendiente. Se hicieron en una red doméstica, no en el hotspot de la feria. Detalle en la [validación del hardware](../hardware/7_validacion.md#71-resultados-preliminares-30-de-noviembre-de-2026).

## 7.3 Registro mínimo por prueba

* **Antes:** objetivo, procedimiento y materiales, criterio de aceptación.
* **Durante:** fecha, responsable, condiciones (red usada, distancia al hotspot) y resultados.
* **Después:** cálculo del indicador, fallas, cambios realizados y nueva prueba.

Las tablas y capturas se guardan en `assets/` de la semana en que se realiza cada prueba.

---

[← Volver al índice del MVP del software](README.md)
