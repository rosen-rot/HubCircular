# 6. Pruebas y Avances de la Semana

## 6.1 Registro de avances

| Fecha | Avance | Responsable |
| :-- | :-- | :-- |
| 30 nov | Pruebas preliminares del hardware: identificación de los cables de la celda, deriva sin carga (H-P2 parcial), diagnóstico de la deriva y recepción de lecturas del ESP32 real. | Carlos Concha |
| 30 nov | Registro con el **peso del sensor** (migración 0013), firmware 1.1.0 (tara al encender) y 1.2.0 (envío cada 10 minutos), y vista **Acumulación** con historial simulado DEMO. | Carlos Concha |
| 1 dic | Decisión del equipo: el ESP32 envía solo el **peso del contenido** (con la tara hecha al encender). Pruebas de punta a punta corregidas: 102 de 102. | Todo el equipo / Carlos Concha |
| 1 dic | Se omite la prueba P5 (conexión estable 1 hora): con un envío cada 10 minutos, una hora deja muy pocas lecturas para que el porcentaje sea útil. La recepción sin pérdidas ni duplicados se evalúa con P1. | Todo el equipo |
| 1–2 dic | Pitch reescrito en tono de venta y reducido a 2 minutos. | Débora Cáceres |
| 3 dic | **Feria Capstone:** pitch y demostración con datos DEMO. | Todo el equipo |
| 4 dic | Prueba **P3** de registro de pesajes: 10 de 10 coinciden. | Carlos Concha |
| 4 dic | Foto del contenedor de demostración armado. | Equipo |

## 6.2 Pruebas preliminares del hardware (30 de noviembre)

Se hicieron en el domicilio de un integrante y con una red doméstica, **no en las condiciones del protocolo** (sala del campus y hotspot de la feria).

| Prueba | Resultado | ¿Cumple? |
| :-- | :-- | :-- |
| Cables de la celda (multímetro) | Blanco = E+, negro = E−, rojo = punto medio (A−). El puente se completa con 2 resistencias de 1 kΩ hacia A+. | ✅ Identificados |
| H-P2 parcial: deriva de la balanza vacía | ≈ 1.220 g de deriva en 13,6 minutos (criterio: 20 g). Un vaso de 334,2 g no se distinguió de la deriva. | ❌ No cumple |
| Diagnóstico de la deriva | El HX711 solo es estable; calentar una resistencia del puente con el dedo mueve la lectura ≈ 25 kg. La causa probable son las **resistencias fijas del medio puente**. | — |
| P1 parcial: recepción de lecturas | El ESP32 real (HUB-ESP32-003) quedó «En línea»: **136 lecturas en 24 horas, 0 duplicados**. | 🟡 Parcial |
| H-P1, H-P3, H-P4 y P4 | Pendientes: falta una celda estable y masas de referencia para calibrar. | ⏳ |

## 6.3 Prueba P3: registro de pesajes (4 de diciembre)

| Aspecto | Detalle |
| :-- | :-- |
| Método | Script en el navegador que completa el formulario de Registro, sobre una copia local del código publicado (commit 49400ff) y una base PostgreSQL nueva, con datos DEMO. |
| Resultado | **10 de 10** pesajes con **0 g** de diferencia entre lo ingresado, lo guardado y el CSV exportado del Tablero. |
| ¿Cumple? | ✅ Sí |

## 6.4 Contenedor de demostración

![Contenedor de demostración con la electrónica conectada](assets/contenedor_demostracion.jpg)

*Mini basurero impreso en 3D con la celda de carga en su soporte, conectada al HX711, al puente de resistencias en la protoboard y al ESP32 (4 de diciembre de 2026).*

## 6.5 Pruebas del software

| Prueba | Resultado |
| :-- | :-- |
| Unitarias y de integración (Vitest, 30 nov) | 465 de 465 |
| De punta a punta (Playwright, 1 dic) | 102 de 102, incluida Acumulación |

---

[← Volver al índice de la semana 17](README.md)
