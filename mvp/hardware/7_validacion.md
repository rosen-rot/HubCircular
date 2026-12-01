# 7. Validación

Se siguen los cinco pasos de validación vistos en la [clase 12](../../bitácora/semana_13/3_retroalimentacion_informes.md): función, indicador, criterio, prueba y evidencia.

| ID | Función | Indicador | Criterio de aceptación | Prueba | Evidencia |
| :-- | :-- | :-- | :-- | :-- | :-- |
| **H-P1** | Medir el peso | Error respecto a la masa de referencia | Error ≤ ±20 g o ±2 % (el mayor) en el 95 % de las mediciones | 4 masas conocidas × 5 repeticiones = 20 mediciones | Tabla: masa, lectura, error |
| **H-P2** | Lectura estable | Deriva sin carga | Variación < 20 g en 30 minutos | Plataforma vacía durante 30 minutos | Registro de lecturas |
| **H-P3** | Recuperarse de un reinicio | Calibración conservada y tiempo de reconexión | Peso igual al de antes del reinicio (±20 g) y reconexión < 30 s | 5 desconexiones de la alimentación | Tabla de tiempos |
| **H-P4** | Informar cada bolsa | Bolsas cuya lectura llega a **Dispositivos** con el peso esperado / bolsas depositadas | 100 % de bolsas ≥ 100 g, con error dentro del criterio de H-P1 | 20 bolsas de peso conocido | Tabla (peso real y peso del sensor) y captura de Dispositivos |

> La plataforma **no detecta bolsas por sí sola**: muestra cada lectura en Dispositivos, y el ingreso se registra con un pesaje en Registro ([regla vigente](../../bitácora/semana_16/6_regla_confirmacion.md)).

Las pruebas de transmisión por Wi-Fi (lecturas perdidas o duplicadas y tiempo de llegada) son compartidas con el software: ver [P1 y P4](../software/7_validacion.md). La prueba de conexión estable (P5) se omitió: con un envío cada 10 minutos (firmware 1.2.0), una hora deja muy pocas lecturas para que el porcentaje sea útil. La recepción sin pérdidas ni duplicados se evalúa con P1.

Los criterios son propuestos por el equipo y pueden ajustarse tras la primera prueba, justificando el cambio.

## 7.1 Resultados preliminares (30 de noviembre de 2026)

Pruebas hechas por Carlos Concha en el domicilio de un integrante del equipo y con una red Wi-Fi doméstica, **no en las condiciones del protocolo** (sala del campus y hotspot de la feria). No había masas de referencia, así que la balanza no se pudo calibrar.

| ID | Estado | Resultado medido |
| :-- | :-- | :-- |
| **H-P1** | ⏳ Pendiente | No había masas de referencia. |
| **H-P2** | ❌ No cumple (parcial: 13,6 de 30 min) | Deriva de 31.836 cuentas con la celda vacía, ≈ 1.220 g con un factor no verificado (26,016 cuentas/g). Ver [6.4](6_calibracion.md#64-resultados-del-30-de-noviembre). |
| **H-P3** | ⏳ Pendiente | Solo 1 reinicio, sin peso: Wi-Fi conectado a los 7,6 s y primer envío aceptado (HTTP 202) a los 27 s. El protocolo pide 5 reinicios con peso. |
| **H-P4** | ⏳ Pendiente | No había bolsas de peso conocido. |
| **P1** (recepción) | 🟡 Parcial | 136 lecturas de HUB-ESP32-003 guardadas en 24 h y **0 duplicados**. Los 60 envíos registrados en el monitor serie recibieron HTTP 202; el resto no quedó registrado, así que el porcentaje de guardadas sobre enviadas está pendiente. |
| **P4** (tiempo de llegada) | ⏳ Pendiente | Observación: el monitor serie registra el envío ≈ 1 s después de `measuredAt` (resolución de 1 s; relojes sin comparar). |

**Evidencia:** captura de **Dispositivos** del 30 de noviembre con HUB-ESP32-003 «En línea», asociado al contenedor DEMO-Z01-EST01-PET, última lectura 0,968 kg (inestable), 136 lecturas en 24 h y sus últimas 15 lecturas. Es el ESP32 físico, no el simulador; el contenedor es DEMO porque la balanza no está validada.

| Evidencia (30 nov) | Archivo |
| :-- | :-- |
| Electrónica conectada (ESP32, HX711, puente con resistencias y celda) | [hardware.jpg](../img/hardware.jpg) |
| Celda en su soporte impreso en 3D | [celda con soporte.jpg](<../img/celda con soporte.jpg>) |
| Dispositivos: HUB-ESP32-003 «En línea» y 136 lecturas en 24 h | [image.png](../img/image.png) |
| Últimas 15 lecturas del ESP32 real (13:12 a 13:17) | [image1.png](../img/image1.png) |

---

[← Volver al índice del MVP del hardware](README.md)
