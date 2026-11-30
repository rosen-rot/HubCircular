# 4. Reglas de Medición

**Estado (30 de noviembre):** la regla vigente es la de la sección 4.1, y es la que implementa la plataforma. El cálculo automático de ingresos y retiros de la sección 4.3 se **diseñó, pero no se implementó, por decisión del equipo** (ver la [bitácora de la semana 16](../../bitácora/semana_16/6_regla_confirmacion.md)).

## 4.1 Regla vigente: el sensor informa y la persona registra

| Nivel | Qué es | Dónde se ve | ¿Suma a los indicadores? |
| :-- | :-- | :-- | :-- |
| **Lectura del sensor** | Lo que envía el ESP32: peso total sobre la balanza y calidad. Se guarda tal como llega. | **Dispositivos** (estado, último contacto, última lectura y últimas 15 lecturas). En Inicio y Contenedores aparece el estado del sensor. | **No.** No crea pesajes, lotes ni movimientos. |
| **Pesaje** | Lo registra una persona (administrador u operador) en **Registro**: bruto y tara; el neto lo calcula el servidor. | Historial, Lotes, Inicio y Tablero. | **Sí.** Crea un lote y suma a "Reciclable captado". |
| **Pesaje con el peso del sensor** *(migración 0013, aplicada en Supabase el 30-11)* | En **Registro → «Peso del sensor»**, la persona elige el contenedor (material) de la estación del sensor y presiona «Registrar con el peso del sensor». El peso **no se escribe**: la base de datos lo toma de la última lectura estable. | Igual que un pesaje; en su detalle aparece «Confirmación de lectura IoT». | **Sí**, igual que un pesaje. La lectura sola sigue sin sumar nada. |
| **Movimiento** | Traslado, despacho, reutilización, rechazo, ajuste (solo administrador) o corrección, registrado por una persona. | Lotes, Movimientos y Tablero. | Descuenta o traslada saldo. Nunca vuelve a sumar captación. |

La propia pantalla Dispositivos lo indica: *"Las lecturas de los sensores son datos informativos: no suman captación ni crean lotes. La captación cambia solo cuando una persona confirma un pesaje en Registro."*

**Por qué:** una variación de peso no siempre es una bolsa nueva (alguien puede apoyarse en el contenedor o sacar algo). Si los indicadores sumaran cada variación, podrían contar dos veces la misma masa o registrar ruido. Además, mientras la balanza no está calibrada, el firmware envía `quality = "uncalibrated"` sin peso, y la pantalla muestra "—".

### Reglas del pesaje con el peso del sensor (0013)

* Solo sirve una lectura `stable`, con peso mayor que 0, recibida hace **menos de 5 minutos**, de un dispositivo vigente de la **misma estación** y del **mismo origen** (real o DEMO) que el contenedor elegido.
* **Cada lectura se usa una sola vez** (índice único en `weighings.sensor_reading_id`). Para pesar otro objeto: retirar el anterior, esperar el cero y colocar el nuevo. El firmware solo envía una lectura nueva cuando el peso cambia en 50 g o más, o con el latido de cada 30 s.
* La **tara es 0**: desde el firmware 1.1.0, la balanza se tara con el contenedor vacío, así que el peso del sensor ya es solo el material.
* Mientras la balanza **no esté validada con una masa de referencia** (H-P1), el dispositivo se mantiene asociado a un contenedor **DEMO**. Así, sus pesajes quedan como DEMO y la pantalla avisa que el peso es referencial.
* Medición recibida ≠ depósito confirmado: si el ESP32 envía muchas lecturas del mismo objeto, se crea **un** pesaje solo cuando la persona confirma.

## 4.2 Reparto de responsabilidades (vigente)

| Hardware (ESP32) | Software (servidor) |
| :-- | :-- |
| Leer la celda de carga y esperar a que la lectura se **estabilice**. | Validar el mensaje y la credencial del dispositivo. |
| Enviar el peso solo si cambió, más un latido cada 30 s. | Guardar la lectura sin modificarla y actualizar el último contacto. |
| — | Calcular el estado del sensor (en línea, desactualizado, sin datos o revocado). |

## 4.3 Diseño no implementado: ingresos y retiros detectados

Se conserva como referencia de las [reglas definidas para la solución 3](../../bitácora/semana_10/propuestas_de_solucion/solucion_3/4_registro_reglas.md). **Nada de esta sección existe en la plataforma**: no hay cálculo de diferencias, ni umbrales, ni "ingreso detectado" pendiente de confirmación, ni retiro automático.

```
acumulado = peso_total − tara
delta     = peso_total − peso de la última lectura válida
```

| Condición | Resultado que se había diseñado |
| :-- | :-- |
| `messageId` ya recibido | duplicado: se ignora (esto **sí** está implementado en la recepción de lecturas). |
| \|delta\| < `UMBRAL_RUIDO_G` (50 g) | ninguno. |
| acumulado < `UMBRAL_VACIO_G` (100 g) y el anterior era mayor | retiro detectado. |
| delta ≥ `UMBRAL_RUIDO_G` | ingreso detectado, pendiente de confirmación. |
| delta ≤ −`UMBRAL_RUIDO_G` sin quedar vacío | ajuste para revisión. |

Si en el futuro se implementa, las lecturas ya guardadas en `sensor_readings` permiten probarlo con datos reales.

## 4.4 Tara

* La **tara de referencia** está en la ficha del contenedor y se ve en Contenedores.
* En cada pesaje, Registro propone la tara de referencia del contenedor elegido; el operador puede corregirla si el recipiente es distinto. El neto (bruto − tara) es lo que entra a los indicadores.

---

[← Volver al índice del MVP del software](README.md)
