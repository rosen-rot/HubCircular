# 4. Registro y Reglas de Medición

> **Nota (30 de noviembre de 2026):** esta es la propuesta original de la semana 10 y se conserva como registro histórico. En la [plataforma publicada](https://hub-circular.vercel.app) el sensor envía lecturas **informativas** (pantalla Dispositivos) que no crean registros por sí solas: cada ingreso se registra con un **pesaje** (bruto y tara) en Registro y los retiros como **movimientos** (despacho, traslado, reutilización, rechazo o ajuste). Las reglas de ingreso diario, ingreso final y retiro por caída de peso no se implementaron. Lo más cercano al «ingreso diario» son los calendarios de medición y la cobertura del Tablero. Ver la [regla vigente](../../../semana_16/6_regla_confirmacion.md).

## Datos de cada registro

| Dato | Ejemplo |
| :-- | :-- |
| Contenedor y ubicación | Contenedor PLA, piso 2 |
| Material | PLA |
| Peso de la bolsa | 1,4 kg |
| Peso acumulado | 6,8 kg |
| Volumen ocupado | 55 % |
| Fecha y hora | 22-10-2026 15:20 |

## Reglas para una medición confiable

* **Estabilización:** el peso se registra solo cuando la lectura se mantiene estable durante unos segundos, para no contar el movimiento al depositar la bolsa.
* **Sin doble conteo:** cada registro guarda solo la **diferencia** de peso respecto a la lectura anterior, de modo que un mismo residuo no se cuente varias veces.
* **Umbral mínimo:** variaciones muy pequeñas (ruido de la celda) no se registran como ingreso.
* **Retiro:** una caída grande de peso se interpreta como retiro; se guarda el ingreso final y se toma una nueva tara.
* **Calibración periódica:** la balanza se verifica con pesos de referencia antes del piloto y de forma periódica.

---

[← Volver al índice de la solución 3](README.md)
