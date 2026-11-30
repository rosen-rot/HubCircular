# 1. Objetivo y Alcance

## 1.1 Objetivo

Construir un **contenedor inteligente** que mida el peso de los residuos y envíe esa medición por **Wi-Fi** al [software de HubCircular](../software/README.md).

## 1.2 Qué incluye el MVP (debe estar listo)

| ID | Función | Descripción |
| :-- | :-- | :-- |
| **H1** | Medir el peso | Celda de carga + HX711, calibrada con masas conocidas. |
| **H2** | Estabilizar la lectura | El ESP32 solo informa el peso cuando la lectura se mantiene estable. |
| **H3** | ~~Estimar el llenado~~ | **Descartado (30 nov 2026).** El prototipo no usa sensor de llenado; el firmware envía `distanceMm` y `fillPercent` en `null`. |
| **H4** | Enviar por Wi-Fi | `POST` a la [API de lecturas](../software/3_api_datos.md) cada vez que cambia el peso, más un latido cada 30 s. Sin calibrar, el peso se envía vacío y la lectura aparece como «Sin calibrar». |
| **H5** | Contenedor físico | Contenedor sobre una plataforma rígida que transmite el peso a la celda. |

## 1.3 Qué incluye si queda tiempo

| ID | Función |
| :-- | :-- |
| **H6** | LED de estado (el LED integrado del ESP32 basta): conectado, enviando o sin Wi-Fi. |
| **H7** | Alimentación con un cargador USB de 5 V, sin depender del notebook. |

## 1.4 Qué queda fuera (fase 2)

* Pantalla LCD 1602, DHT11, RTC DS3231, módulo RGB, buzzer, sensor de inclinación y potenciómetro.
* Batería de 9 V (dura poco con el ESP32 conectado a Wi-Fi; se usa USB).
* HTTPS y varios contenedores.

## 1.5 Decisiones compartidas con el software

| Tema | Decisión |
| :-- | :-- |
| **Plataforma web** | **Next.js + PostgreSQL (Supabase)**, publicada en Vercel: https://hub-circular.vercel.app (ver [Arquitectura](../software/2_arquitectura.md)). El notebook con base de datos local queda como plan B sin internet. La propuesta del 10 de noviembre con FastAPI + SQLite se reemplazó por la plataforma que desarrolló Carlos. |
| **Envío de lecturas** | `POST /api/iot/v1/readings` por HTTPS a la plataforma publicada, con una credencial propia del dispositivo (ver [API](../software/3_api_datos.md)). |
| **Ingresos y retiros** | El ESP32 envía el **peso estable**. El servidor los guarda como **telemetría informativa** (pantalla Dispositivos): **no decide ingresos ni retiros** y no crea lotes. Los ingresos los registra una persona en **Registro** (pesaje) y los retiros, en **Movimientos** (despacho, traslado, etc.). Ver [Regla de confirmación](../../bitácora/semana_16/6_regla_confirmacion.md). |
| **Fecha y hora** | Las asigna el servidor, por lo que el RTC no es necesario. |
| **Tara del contenedor** | La guarda el servidor. El ESP32 **no hace tara al encender** (ver [Firmware](4_firmware.md)). |

---

[← Volver al índice del MVP del hardware](README.md)
