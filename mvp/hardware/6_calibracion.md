# 6. Calibración

> Los datos de peso **no se usan como mediciones oficiales** hasta comprobar la precisión del prototipo ([prueba H-P1](7_validacion.md)).

## 6.1 Peso

1. Montar la celda en la estructura definitiva (calibrar sobre la protoboard no sirve).
2. Cargar el programa `calibracion.ino`.
3. Con la plataforma vacía, registrar la lectura en reposo: es el **cero**.
4. Colocar una masa conocida (por ejemplo, 1 kg) y calcular el **factor de calibración** = (lectura − cero) / masa.
5. Guardar el cero y el factor en la memoria del ESP32.
6. Verificar con las demás masas (0,5 kg, 2 kg, 5 kg), cinco veces cada una.
7. Si es posible, comparar con una balanza comercial o masas verificadas del laboratorio.

## 6.2 Ruido de la celda

Con la plataforma vacía, registrar lecturas durante 10 minutos. La variación máxima define:

* La ventana de estabilidad del firmware (valor inicial: 20 g).
* `UMBRAL_RUIDO_G` del servidor (valor inicial: 50 g), que debe ser claramente mayor que el ruido.

## 6.3 Tara del contenedor

Desde el firmware 1.1.0, el ESP32 descuenta el contenedor: toma el cero al encender con el contenedor vacío y envía solo el peso del contenido (decisión del 1-12). La tara de referencia sigue sirviendo para el registro manual: con el contenedor vacío sobre la balanza, anotar su peso. En la plataforma, cada contenedor tiene una **tara de referencia** (pantalla Contenedores) que se propone al registrar un pesaje en **Registro**, donde el operador la confirma o corrige.

## 6.4 Resultados del 30 de noviembre

**Factor de calibración:** pendiente. No había masas de referencia. El ESP32 tenía guardado un factor de 26,016 cuentas/g que **no está verificado** con una masa conocida.

**Deriva con la celda vacía (H-P2 parcial)**, con las resistencias cubiertas, de 13:29:31 a 13:43:07 (13,6 min), en cuentas del HX711:

| Lectura inicial | Lectura final | Máxima | Mínima | Variación | Equivalente aproximado |
| :-- | :-- | :-- | :-- | :-- | :-- |
| −1.061.481 | −1.093.317 | −1.061.481 | −1.093.317 | 31.836 cuentas | ≈ 1.220 g (factor no verificado) |

Criterio: menos de 20 g en 30 minutos → **no cumple**.

**Diagnóstico de la deriva:**

| Medición | Resultado |
| :-- | :-- |
| Celda vacía sobre apoyos rígidos, 3 min | ≈ 17.000 cuentas de deriva |
| HX711 solo (A+ y A− unidas), unos 7 min | ≈ 700 cuentas de punta a punta, sin tendencia: **la electrónica no causa la deriva** |
| Calentar con el dedo una sola resistencia del puente (≈ 20 s) | +655.000 cuentas (≈ 25 kg) |
| Calentar las dos resistencias a la vez | +50.000 a 80.000 cuentas |
| Cubrir las resistencias | Bajó el ruido rápido; la deriva lenta siguió |

**Causa probable:** la celda es de medio puente y se completó con dos resistencias fijas, que no compensan la temperatura como lo haría una segunda celda igual. A eso se suma un montaje sin validar: estuvo apoyada sobre un mousepad de espuma y la carga podía no pasar por las galgas.

**Siguiente paso:** reemplazarla por una celda de barra de 4 cables (puente completo) o por dos celdas de medio puente iguales, montarla sobre una base rígida y calibrar con masas de referencia.

---

[← Volver al índice del MVP del hardware](README.md)
