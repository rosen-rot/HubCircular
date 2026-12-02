# 10. Pitch de 5 Minutos para la Feria

Pitch para la [Feria Capstone del 3 de diciembre](3_anuncios_feria.md#pitch-de-la-feria-5-minutos), presentado por **Fernanda López** y **Vicente Lizama**. Sigue los cinco bloques que pide el curso: problema, solución, demostración, resultados y cierre.

> 🔄 **Versión del 1 de diciembre de 2026.** Reemplaza las versiones del 18 y del 30 de noviembre. Cambios:
> * Dura **4:00** en vez de 5:00, para dejar un minuto de margen.
> * La demostración es un **video de la plataforma con datos simulados (DEMO)**, narrado en vivo. La demo en vivo queda para el stand.
> * Se usa el registro con el **peso del sensor** (30 nov).
> * Los resultados son los **reales del 30 de noviembre**, incluido lo que no cumple.

---

## A. Decisiones del equipo

| Decisión | Motivo |
| :-- | :-- |
| **Duración de 4:00**, ensayada entre 3:45 y 4:00. | El límite es 5:00. El minuto de margen absorbe los nervios, un cambio de turno lento o un clic que falla. |
| **Demostración en video, no en vivo.** | Una demo en vivo depende del Wi-Fi de la carpa y de una balanza que aún deriva. En el pitch no hay tiempo para explicar una falla; en el stand sí. |
| **Video, no GIF.** | El video se ve nítido en el proyector, se puede pausar y saltar con un clic. Los GIF se ven pixelados y no se controlan. |
| **Datos simulados (DEMO)**, dichos en voz alta. | La balanza no está calibrada: su peso aún no es confiable. La plataforma etiqueta DEMO todo lo simulado, y nunca se presenta como real algo simulado. |

## B. Mensaje central

> **"Cada bolsa, un dato. Trazable de punta a punta."**

*El Hub Providencia quiere reutilizar su plástico, pero hoy no sabe cuánto tiene. HubCircular le entrega ese dato, confirmado por una persona y trazable hasta su destino, con muy poco trabajo extra.*

---

## C. Guion (4:00)

Los tiempos siguen las proporciones del curso (0:40 / 1:00 / 1:40 / 1:00 / 0:40 sobre 5:00), ajustadas a 4:00.

| Bloque | Tiempo | Quién habla | Palabras |
| :-- | :-- | :-- | :-: |
| 1. Problema | 0:00–0:30 | 🟣 Fernanda | ≈ 55 |
| 2. Solución | 0:30–1:15 | 🟢 Vicente | ≈ 85 |
| 3. Demostración (video) | 1:15–2:35 | 🟢 Vicente | ≈ 120 |
| 4. Resultados | 2:35–3:25 | 🟣 Fernanda | ≈ 100 |
| 5a. Costo y próximos pasos | 3:25–3:42 | 🟢 Vicente | ≈ 30 |
| 5b. Cierre | 3:42–4:00 | 🟣 Fernanda | ≈ 35 |

**Total:** unas 430 palabras. A 125 palabras por minuto son unos 3:30 de voz; con las pausas y los cambios de turno llega a cerca de 4:00.

### Bloque 1 · Problema (0:00–0:30) · 🟣 Fernanda

*(Diapositiva 1. Fernanda da un paso al frente y espera dos segundos antes de hablar.)*

> ¿Cuántos kilos de plástico botó el Hub Providencia el mes pasado?
>
> *(pausa)*
>
> Nadie lo sabe. Porque nadie lo mide.
>
> *(Diapositiva 2)*
>
> Cuando visitamos el Hub, vimos que el plástico de las impresoras 3D se acumula sin registro y sin destino. Y el Hub quiere reutilizarlo.
>
> Pero nadie puede planificar con un material si no sabe cuánto tiene.

### Bloque 2 · Solución (0:30–1:15) · 🟢 Vicente

*(Diapositiva 3. Vicente toma el contenedor de demostración.)*

> Por eso creamos HubCircular: un contenedor con balanza, conectado a una plataforma web.
>
> Debajo hay una celda de carga, la misma pieza de una balanza digital. Una pequeña placa, un ESP32, lee el peso y lo envía por Wi-Fi.
>
> Quien bota la bolsa no hace nada distinto. El operador abre el contenedor en la plataforma, ve el peso que midió el sensor y lo confirma con un botón.
>
> Así, cada kilo que entra a los indicadores lo revisó una persona, y se puede seguir hasta su destino.

### Bloque 3 · Demostración en video (1:15–2:35) · 🟢 Vicente

*(Diapositiva 4. Empieza el video. Vicente lo narra mirando al público, no a la pantalla.)*

> Se lo mostramos en la plataforma, que está publicada en internet.
>
> Lo que van a ver son **datos simulados**, marcados como DEMO. Nuestra balanza todavía no está calibrada, y no queremos mostrarles un peso que no es confiable.
>
> *(Clip 1 · Dispositivos)* El contenedor está en línea y acaba de enviar una lectura por Wi-Fi.
>
> *(Clip 2 · Registro)* El operador elige el contenedor. El panel muestra el peso que midió el sensor. Nadie lo escribe: lo confirma, y listo.
>
> *(Clip 3 · Lote y Tablero)* Ese pesaje creó un lote, que ya suma a los kilos captados. Si después se despacha a un reciclador, el lote lo descuenta. Nada se cuenta dos veces.
>
> *(Clip 4 · Acumulación)* Y con las lecturas, la plataforma estima a qué hora y qué día se acumula más. Con eso, el Hub puede planificar sus retiros.

### Bloque 4 · Resultados (2:35–3:25) · 🟣 Fernanda

*(Diapositiva 5. Fernanda cuenta con los dedos: uno, dos, tres.)*

> ¿Y funciona? Lo probamos con criterios que definimos antes de construir.
>
> Uno: la plataforma pasó todas sus pruebas automáticas. Cuatrocientas sesenta y cinco de cuatrocientas sesenta y cinco.
>
> Dos: el ESP32 real envió ciento treinta y seis lecturas en un día, sin un solo duplicado.
>
> Tres: la balanza **no cumple**. Vacía, se movió más de un kilo en trece minutos, y nuestro límite era veinte gramos.
>
> Encontramos la causa: nuestra celda es de medio puente, y la completamos con resistencias que cambian con la temperatura. La solución es una celda de cuatro cables.
>
> Preferimos decírselo a mostrarles un número que no podemos respaldar.

### Bloque 5a · Costo y próximos pasos (3:25–3:42) · 🟢 Vicente

*(Diapositiva 6)*

> Los componentes de un contenedor cuestan cerca de cien mil pesos, y la plataforma ya funciona. Lo que sigue: cambiar la celda, calibrarla y hacer un piloto en el Hub.

### Bloque 5b · Cierre (3:42–4:00) · 🟣 Fernanda

*(Fernanda vuelve al centro. Ritmo más lento.)*

> Volvamos a la pregunta: ¿cuántos kilos de plástico botó el Hub el mes pasado?
>
> Hoy nadie lo sabe. Con HubCircular, la respuesta va a estar en esta pantalla.
>
> *(pausa)*
>
> **Cada bolsa, un dato. Trazable de punta a punta.**

> **Si falla el video:** Vicente dice *"Les cuento lo que muestra"*, narra los cuatro pasos sobre la diapositiva 4 (que tiene una captura de cada clip) e invita al público al stand para verlo en vivo.

---

## D. Diapositivas (6)

| # | Título | En pantalla | Tiempo |
| :-: | :-- | :-- | :-- |
| 1 | **¿Cuántos kilos?** | Fondo oscuro. Solo la pregunta y un **"? kg"** grande. | 0:00–0:12 |
| 2 | **Nadie lo mide** | Foto del equipo en la visita al Hub (24 sep) y una línea: "Plástico de impresión 3D: sin registro ni destino". | 0:12–0:30 |
| 3 | **Un contenedor conectado** | Foto **real** de la electrónica ([`mvp/img/hardware.jpg`](../../mvp/img/hardware.jpg)) y un diagrama de 4 pasos: **Balanza → Wi-Fi → Una persona confirma → Lote trazable**. No usar el render [prototipo_contenedor.png](../../mvp/hardware/assets/prototipo_contenedor.png): muestra un sensor que ya no existe. | 0:30–1:15 |
| 4 | **Así funciona** | El video (4 clips, ≈ 60 s, sin audio, se reproduce solo). Rótulo fijo en una esquina: **"Datos simulados (DEMO)"**. | 1:15–2:35 |
| 5 | **Lo probamos** | Tres números grandes: ✅ **465/465** pruebas automáticas · ✅ **136** lecturas reales, **0** duplicados · ❌ **1,2 kg** de deriva (límite: 20 g). Abajo: "Causa: celda de medio puente → cambiar a una de 4 cables". | 2:35–3:25 |
| 6 | **Cada bolsa, un dato.** | "≈ $100.000 por contenedor" · Próximo: nueva celda, calibración, piloto en el Hub. Al final, solo la frase de cierre. | 3:25–4:00 |

**Estilo:** colores naturales (verdes, madera, blanco), coherente con el stand. Máximo 12 palabras por diapositiva. Quedarse en la diapositiva 6 durante las preguntas.

## E. Grabación del video (datos simulados)

**Responsable sugerido:** Carlos Concha, que conoce el simulador. Grabar en la plataforma publicada (https://hub-circular.vercel.app), con el navegador a pantalla completa y la ventana a 1280 × 720 o más.

**Preparación:**

1. En **Dispositivos**, crear un dispositivo de prueba (por ejemplo `HUB-SIM-FERIA`) asociado a un contenedor **DEMO** y copiar su credencial. No usar el ESP32 real (HUB-ESP32-003).
2. Desde `mvp/software/app/`, con la credencial en `IOT_DEVICE_TOKEN`:
   ```
   IOT_BASE_URL=https://hub-circular.vercel.app npm run iot:simulate -- --scenario=deposito --allow-remote
   ```
   Envía 0 → 1.500 → 1.498 g. El servidor solo acepta el simulador en dispositivos DEMO.
3. Grabar **antes de 5 minutos** desde el envío: después, Registro ya no ofrece esa lectura.

**Clips:**

| # | Pantalla | Qué se ve | Duración |
| :-: | :-- | :-- | :-: |
| 1 | **Dispositivos** | El dispositivo «En línea», con la etiqueta DEMO y la lectura recién llegada. | 15 s |
| 2 | **Registro → «Peso del sensor»** | Elegir el contenedor, ver el peso en el panel y presionar «Registrar con el peso del sensor». | 20 s |
| 3 | **Lote → Tablero** | El lote creado y «Reciclable captado» con el nuevo peso. | 15 s |
| 4 | **Acumulación** (`?origin=demo`) | El mapa de calor por día y hora, con la etiqueta DEMO visible. | 10 s |

**Edición:** sin audio, sin música, cortes simples. Exportar en MP4 (H.264) y probarlo en el notebook de la feria. Sacar una captura de cada clip para el plan B de la diapositiva 4.

---

## F. Recomendaciones de oratoria

| Momento | Qué hacer |
| :-- | :-- |
| **Primera pregunta** | Decirla lento y quedarse callada 2 segundos. |
| **"Nadie lo mide"** | Bajar el volumen. Es una constatación, no un reproche al Hub. |
| **El contenedor** | Vicente lo levanta: que el público mire el objeto real. |
| **"Datos simulados"** | Decirlo con naturalidad y seguridad, no como disculpa. |
| **Durante el video** | Narrar mirando al público. Ensayar con el video para que cada frase calce con su clip. |
| **"La balanza no cumple"** | Decirlo con seguridad. Reconocer un límite con su causa da más credibilidad que esconderlo. |
| **Cambios de turno** | Quien termina mira a quien sigue. Practicar los cuatro cambios (0:30, 2:35, 3:25 y 3:42). |
| **Ensayo** | Cronometrar al menos 3 veces con el video. Si pasa de 4:10, recortar del bloque 2, nunca del video ni del cierre. |

## G. Preguntas difíciles

| # | Pregunta | Respuesta breve |
| :-: | :-- | :-- |
| 1 | **¿Lo que vimos era real?** | No: eran datos simulados, marcados DEMO, y lo dijimos al empezar. El ESP32 real sí envió 136 lecturas a la plataforma, pero su peso aún no es confiable. En el stand lo pueden ver funcionando. |
| 2 | **¿Por qué la balanza no funciona bien?** | La celda que recibimos es de medio puente (3 cables), y la completamos con dos resistencias. Lo diagnosticamos: al calentar una sola resistencia con el dedo, la lectura subió el equivalente a 25 kg. La solución es una celda de 4 cables. |
| 3 | **¿Por qué no compraron una balanza comercial?** | La comparamos. Mide bien, pero no está conectada: no deja el dato en la plataforma ni permite seguir cada lote. |
| 4 | **¿Qué pasa si se cae el Wi-Fi?** | La plataforma marca el sensor como «Dato desactualizado» a los 15 minutos sin lecturas, y el ESP32 intenta reconectarse. Los indicadores no se afectan: salen de los pesajes confirmados, no de las lecturas. |
| 5 | **¿Cuánto cuesta?** | Los componentes de un contenedor cuestan entre 86 y 99 mil pesos, más la estructura. La plataforma funciona hoy en planes gratuitos; para usarla en serio, unos 45 dólares al mes. |
| 6 | **¿Lo probaron en el Hub?** | Todavía no. Validamos el problema en la visita del 24 de septiembre. El piloto en el Hub es el siguiente paso, cuando la balanza esté calibrada. |
| 7 | **¿Cómo sabe qué material hay adentro?** | No lo reconoce. Cada contenedor se asocia a un material. Por eso el Hub nos pidió instrucciones de reciclaje con ejemplos en el contenedor. |
| 8 | **¿Y si alguien se apoya o saca algo?** | Las lecturas solas no suman a los indicadores. La captación sale del pesaje que confirma una persona, y cada lectura se puede usar una sola vez. |
| 9 | **¿Esto reduce los residuos?** | No directamente, y no queremos prometerlo. Entrega el dato que hoy no existe: cuánto se genera, cuándo y adónde va. Con eso, el Hub puede planificar. |

---

[← Volver al índice de la semana 14](README.md)
