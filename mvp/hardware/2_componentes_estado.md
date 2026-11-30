# 2. Componentes y Estado

**Estado al 19 de noviembre de 2026.**

> **Actualización (26 de noviembre de 2026):** la electrónica (ESP32, HX711 y celda) quedó **montada**, y se imprimieron en 3D el soporte de la balanza y un mini basurero de demostración. **Falta calibrar la balanza.** Ver [semana 16](../../bitácora/semana_16/3_avance_equipo.md).

> **Actualización (30 de noviembre de 2026):** se identificaron los cables de la celda, se completó el puente con dos resistencias de 1 kΩ y el ESP32 envió lecturas reales a la plataforma. La balanza **no se pudo calibrar** (no había masas de referencia) y su deriva sin carga es muy alta: ver [6.4](6_calibracion.md#64-resultados-del-30-de-noviembre).

## 2.1 Componentes del MVP

| Componente | Cantidad | Función | Estado |
| :-- | :-- | :-- | :-- |
| ESP32-WROOM-32D DevKit con shield y cable USB | 1 | Procesa las lecturas y las envía por Wi-Fi. | ✅ Envía lecturas por Wi-Fi a la plataforma publicada (30 nov). |
| Protoboard y cables Dupont | 1 set | Conexiones de prueba. | ✅ Recibido |
| **Celda de carga "50 kg"** | 1 | Mide el peso. | ✅ Conectada. **Medio puente de 3 cables**: el rojo es el punto medio (medido el 30 nov, ver 2.2). |
| **Módulo HX711** | 1 | Digitaliza la señal de la celda. | ✅ Soldado y conectado. Con las entradas unidas, su lectura es estable. |
| Resistencias de 1 kΩ | Varias | Completar el puente de la celda de 3 cables, si se elige esa opción (ver 2.2). | ✅ Pack surtido comprado en AFEL ($5.500). Se usan 2 de 1 kΩ para completar el puente. |
| Contenedor | 1 | Recipiente de residuos. | ✅ Disponible |
| Base y plataforma rígidas, tornillos y separadores | 1 set | Estructura de pesaje. | ✅ Disponible |
| Masas de referencia | 3–4 | Calibración (por ejemplo: 0,5 kg, 1 kg, 2 kg y 5 kg). | ❌ No disponibles al 30 nov: la calibración quedó pendiente. |
| Cargador USB de 5 V | 1 | Alimentación sin notebook (H6). | ✅ Disponible |

## 2.2 La celda recibida tiene 3 cables

Bajo el nombre "celda de carga de 50 kg" se venden dos productos distintos:

| Tipo | Cables | ¿Sirve sola con el HX711? |
| :-- | :-- | :-- |
| **Celda de barra** (bloque de aluminio rectangular) | 4 (rojo, negro, verde, blanco) | ✅ Sí. |
| **Celda de medio puente** (la de las balanzas de baño, se vende de a 4) | 3 | ❌ No directamente. Hay que completar el puente. |

La celda que llegó tiene **3 cables**, así que lo más probable es que sea de medio puente. Antes de conectarla:

1. **Medir con el multímetro** la resistencia entre cada par de cables, para identificar cuál es el central (la salida de señal).
2. Elegir cómo completar el puente:

| Opción | Ventaja | Desventaja |
| :-- | :-- | :-- |
| Completar con **2 resistencias iguales** (por ejemplo, 1 kΩ) | Se puede hacer con lo que ya se compró. | Menos precisión y más deriva por temperatura. Hay que comprobarlo con la calibración. |
| Comprar una **segunda celda igual** y armar el puente con las dos | Mejor precisión. | Requiere comprar y repartir el peso entre dos celdas. |
| Cambiarla por una **celda de barra de 4 cables** | Conexión directa con el HX711. | Requiere comprar otra celda. |

**Resultado (30 nov):** se midió con un multímetro Fluke 175: rojo–negro 1,002 kΩ, rojo–blanco 1,003 a 1,015 kΩ y negro–blanco 2,003 kΩ, así que el **rojo es el punto medio**. Se eligió completar el puente con **2 resistencias de 1 kΩ**. La deriva resultó muy alta y las resistencias son la causa probable ([6.4](6_calibracion.md#64-resultados-del-30-de-noviembre)), por lo que la siguiente versión debe usar una de las otras dos opciones.

El objetivo de capacidad del equipo es **50 kg**. La precisión real se conocerá solo con la [calibración](6_calibracion.md) y la prueba [H-P1](7_validacion.md).

## 2.3 Componentes del kit que no se usan

LCD 1602 I2C, DHT11, RTC DS3231, módulo RGB, buzzer, LEDs externos, pulsadores, sensor de inclinación, potenciómetro y batería de 9 V. Quedan reservados para la fase 2.

---

[← Volver al índice del MVP del hardware](README.md)
