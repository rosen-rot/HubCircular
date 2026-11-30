# 4. Pruebas, Datos y Fallas

## 4.1 Datos obtenidos

| Prueba | Resultado | Entorno |
| :-- | :-- | :-- |
| Pruebas de punta a punta (Playwright) | ✅ 97 de 97 aprobadas (24 nov) | Windows 11 + PostgreSQL 18 local |
| Simulador IoT enviando lecturas a la plataforma | ✅ 53 de 53 verificaciones aprobadas (24 nov) | Supabase |
| Migraciones de la base de datos | ✅ 12 de 12 aplicadas, con respaldo previo | Supabase |
| Despliegue de la plataforma | ✅ Publicada en https://hub-circular.vercel.app (región São Paulo, junto a la base de datos) | Vercel |
| Montaje de la electrónica (ESP32 + HX711 + celda) | ✅ Montada; primeras pruebas realizadas | Prototipo |
| Calibración de la balanza (H-P1, H-P2) | ❌ No realizada | — |
| Envío real por Wi-Fi del ESP32 a la plataforma (P4, P5) | ⏳ Resultados por registrar | — |

> Las pruebas del software usan **datos simulados** (etiquetados DEMO). Mientras la balanza no esté calibrada, los pesos del prototipo **no son mediciones válidas** y no se informan como datos de residuos.

## 4.2 Fallas y problemas encontrados

| Problema | Impacto | Qué haremos |
| :-- | :-- | :-- |
| **La balanza no está calibrada.** | Sin calibración, el firmware envía la lectura como «Sin calibrar» y sin peso. En Dispositivos, el peso del sensor aparece como «—». | Calibrar con masas conocidas ([guía de calibración](../../mvp/hardware/6_calibracion.md)) y registrar H-P1 y H-P2 antes de la feria. |
| Las primeras pruebas no quedaron registradas en tablas. | No hay evidencia para el informe final. | Desde ahora, cada prueba se anota en su tabla (fecha, responsable, resultado) y se guarda en `assets/`. |
| El ESP32 aún no se prueba en el hotspot que se usará en la feria. | Podría no conectarse el día de la feria. | Probar en el hotspot que se usará (P4 y P5); el firmware ya reintenta la conexión cada 15 s. |
| No hay fotografías ni videos de la sesión. | Falta evidencia del prototipo montado. | Grabar un video fechado de una prueba real antes de la feria. |

---

[← Volver al índice de la semana 16](README.md)
