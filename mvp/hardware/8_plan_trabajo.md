# 8. Plan de Trabajo y Riesgos

Alineado con el [plan del curso para las últimas semanas](../../bitácora/semana_14/3_anuncios_feria.md#34-plan-para-las-próximas-semanas) y con el [plan del software](../software/8_plan_trabajo.md).

Al 26 de noviembre la **electrónica está montada** y están impresos el soporte y el mini basurero de demostración; **falta calibrar la balanza** ([semana 16](../../bitácora/semana_16/README.md)). El 30 de noviembre se hicieron pruebas preliminares: el ESP32 envía lecturas reales a la plataforma, pero la balanza deriva demasiado por el medio puente completado con resistencias ([resultados](7_validacion.md#71-resultados-preliminares-30-de-noviembre-de-2026)).

| Fecha | Hito del curso | Entregable del hardware | Estado |
| :-- | :-- | :-- | :-- |
| **12 nov** | Primer avance concreto | Definición del MVP del hardware y compra de componentes. | ✅ Solo documentación y compras |
| **19 nov** | Segundo avance | Componentes recibidos. ESP32 con programa de prueba funcionando por USB. | ✅ Cumplido (sin montaje) |
| **26 nov** | Tercer avance | HX711 soldado, celda de 3 cables identificada y puente completado, balanza calibrada (H-P1, H-P2). ESP32 enviando lecturas por Wi-Fi a la plataforma. Montaje en el contenedor. | 🟡 Montado; calibración pendiente |
| **30 nov** | — | Pruebas preliminares: cables identificados, puente completado, ESP32 enviando lecturas reales, deriva medida (H-P2 parcial). | 🟡 H-P2 no cumple; sin masas de referencia para calibrar |
| **1 dic** | Antes de la feria | Reinicios (H-P3) y 20 bolsas (H-P4). Alimentación USB sin notebook. Video fechado de una prueba real. | ⏳ |
| **3 dic** | Ensayo del pitch (mañana) y Feria Capstone (14:00–16:30) | Contenedor terminado y firmware congelado. | ⏳ |
| **7 dic** | Informe final | Tablas de calibración y pruebas, fotos del montaje. | ⏳ |
| **10 dic** | Evaluación ante comisión | Demo del contenedor. | ⏳ |

Mientras la balanza no esté calibrada, los envíos de prueba se hacen con un **dispositivo asociado a un contenedor DEMO**. La plataforma hereda el origen del contenedor y etiqueta esos datos como **DEMO**, para que no se confundan con mediciones reales. Además, el firmware no envía peso mientras la balanza esté sin calibrar.

## 8.1 Responsables

**Responsable del hardware:** Vicente Lizama.

| Tarea | Responsable |
| :-- | :-- |
| Circuito y conexiones | Vicente Lizama |
| Firmware | Vicente Lizama |
| Estructura y montaje | Vicente Lizama |
| Calibración y pruebas | Vicente Lizama (pruebas preliminares del 30 nov: Carlos Concha) |
| Integración con la API | Vicente Lizama y Carlos Concha |

## 8.2 Riesgos

| Riesgo | Mitigación |
| :-- | :-- |
| El montaje se atrasa | Fecha límite: balanza funcionando el 26 de noviembre. Si no, plan B con el simulador. |
| La celda recibida es de medio puente (3 cables) | **Se materializó (30 nov):** con 2 resistencias la deriva es muy alta. Comprar una segunda celda igual o una de barra de 4 cables (ver [Componentes](2_componentes_estado.md#22-la-celda-recibida-tiene-3-cables)). |
| Precisión insuficiente | Ajustar la estructura (que el peso pase solo por la celda) y repetir la calibración. |
| El hotspot está en 5 GHz | Configurarlo en 2,4 GHz. |
| Falso contacto en la protoboard durante la feria | Soldar las conexiones o usar una placa perforada para la versión final. |

---

[← Volver al índice del MVP del hardware](README.md)
