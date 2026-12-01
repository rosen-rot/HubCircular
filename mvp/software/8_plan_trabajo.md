# 8. Plan de Trabajo

Alineado con el [plan del curso para las últimas semanas](../../bitácora/semana_14/3_anuncios_feria.md#34-plan-para-las-próximas-semanas) y con el [plan del hardware](../hardware/8_plan_trabajo.md).

| Fecha | Hito del curso | Entregable del software | Estado |
| :-- | :-- | :-- | :-- |
| **12 nov** | Primer avance concreto | Definición del MVP del software. | ✅ Solo documentación; el código partió el 18 de noviembre |
| **19 nov** | Segundo avance | Plataforma web: sesión y roles, registro de pesajes, lotes, trazabilidad, tablero, descarga de datos y ayuda. Probada con datos ficticios. | ✅ Cumplido |
| **26 nov** | Tercer avance | S7, S9 y S10: recepción de lecturas, pantalla Dispositivos con el estado del sensor, y simulador. Oportunidades de mejora. Publicación en Vercel. | ✅ Cumplido con datos simulados. S8 (ingresos automáticos) no se implementa, por decisión. Falta la prueba con el ESP32 real. |
| **1 dic** | Antes de la feria | Conexión del ESP32 real con la balanza calibrada. Pruebas P1 a P4 (P4 en el hotspot de la feria; P5 se omitió). Ensayo del plan B (simulador y PostgreSQL local). Grabar el video fechado. | ⏳ |
| **3 dic** | Ensayo del pitch (mañana) y Feria Capstone (14:00–16:30) | Versión congelada: sin cambios el día de la feria. | ⏳ |
| **7 dic** | Informe final | Resultados de las pruebas, capturas y datos descargados de la feria. | ⏳ |
| **10 dic** | Evaluación ante comisión | Demo de la plataforma y del contenedor. | ⏳ |

## 8.1 Responsables

**Responsable del software:** Carlos Concha.

| Tarea | Responsable |
| :-- | :-- |
| Plataforma web, API y base de datos | Carlos Concha |
| Recepción de lecturas y pantalla Dispositivos | Carlos Concha |
| Simulador y pruebas | Carlos Concha |
| Integración con el ESP32 | Carlos Concha y Vicente Lizama |

## 8.2 Riesgos

| Riesgo | Mitigación |
| :-- | :-- |
| El hardware se atrasa | El simulador permite probar y demostrar la recepción de lecturas. |
| No hay internet en la feria para llegar a Vercel y Supabase | Plataforma y PostgreSQL local en el notebook, probados antes del 1 de diciembre. |
| La red del lugar no permite la conexión | Hotspot propio en 2,4 GHz, probado en el campus antes de la feria. |
| El firewall de Windows bloquea al ESP32 (solo en el plan B local) | Abrir el puerto 3000 y probarlo antes de la feria. |
| La balanza no se alcanza a calibrar | El firmware envía «Sin calibrar» sin peso. La demo muestra la conexión (estado «En línea» y calidad «Sin calibrar»), y el pesaje se registra a mano en Registro. |
| Algo falla en el notebook de la feria | Las pruebas completas ya pasaron en Windows (Vitest 452/452 y Playwright 97/97); repetir una prueba manual en ese notebook antes de la feria. |

---

[← Volver al índice del MVP del software](README.md)
