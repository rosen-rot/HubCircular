# 3. Conexiones

> Antes de conectar, confirmar el modelo de cada módulo y que los pines estén disponibles en el shield. **Todos los módulos comparten GND.**

![Diagrama de conexiones del MVP: celda de carga, HX711 y ESP32](assets/diagrama_conexiones.png)

## 3.1 HX711 → ESP32

| Pin HX711 | Pin ESP32 |
| :-- | :-- |
| VCC | 3V3 (verificar que el módulo acepte 3,3 V) |
| GND | GND |
| DT / DOUT | GPIO 19 |
| SCK / CLK | GPIO 18 |

## 3.2 Celda de carga → HX711

| Cable (colores habituales) | Pin HX711 |
| :-- | :-- |
| Rojo | E+ |
| Negro | E− |
| Verde | A+ |
| Blanco | A− |

Esta tabla corresponde a una celda de **4 cables**. La celda recibida tiene **3 cables**: antes de conectarla hay que identificar sus cables y completar el puente (ver [Componentes y Estado](2_componentes_estado.md#22-la-celda-recibida-tiene-3-cables)).

Los colores pueden variar según el fabricante: hay que confirmarlos con la hoja de datos de la celda recibida. Si el peso aumenta en negativo al cargar la celda, se invierten A+ y A− (o el signo del factor de calibración).

## 3.3 Resumen de pines

| GPIO | Uso |
| :-- | :-- |
| 2 | LED integrado (estado, H5) |
| 18 | SCK del HX711 |
| 19 | DT del HX711 |

## 3.4 Alimentación

* **Desarrollo:** cable USB al notebook.
* **Feria:** cargador USB de 5 V (H6). No se usa la batería de 9 V.

---

[← Volver al índice del MVP del hardware](README.md)
