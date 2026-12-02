# 10. Pitch de 5 Minutos para la Feria

Pitch para la [Feria Capstone del 3 de diciembre](3_anuncios_feria.md#pitch-de-la-feria-5-minutos), presentado por **Fernanda López** y **Vicente Lizama**. Sigue los cinco bloques que pide el curso: problema, solución, demostración, resultados y cierre.

> 🔄 **Versión del 1 de diciembre de 2026.** Reemplaza las versiones del 18 y del 30 de noviembre. Cambios:
> * Dura **4:00** en vez de 5:00, para dejar un minuto de margen.
> * Responde la **pregunta del desafío**: todos los residuos reciclables del edificio, no solo el PLA. El PLA queda como ejemplo y como flujo propuesto para el piloto.
> * La solución se presenta con las **tres piezas del producto mínimo** del desafío, y los resultados con sus **tres criterios de éxito**.
> * La demostración es un **video de la plataforma con datos simulados (DEMO)**, narrado en vivo. La demo en vivo queda para el stand.
> * Los resultados son los **reales del 30 de noviembre**, incluido lo que no cumple.

---

## A. Lo que debemos responder (Desafío 04, Sostenibilidad)

**Pregunta orientadora:** ¿Cómo podríamos facilitar la gestión y medición de los residuos reciclables generados en el edificio del Hub Providencia?

| El desafío pide | Cómo lo responde HubCircular | Dónde aparece en el pitch |
| :-- | :-- | :-- |
| **Usuarios:** equipo de gestión del Hub, laboratorios y personas usuarias | El equipo de gestión usa el panel; el operador registra; quien bota la bolsa no hace nada distinto. | Bloques 1 y 2 |
| **Producto 1:** prototipo de registro y seguimiento | Contenedor con balanza conectado, y lotes que se siguen hasta su destino. | Bloque 2, clips 1 y 2 |
| **Producto 2:** metodología de medición para un flujo piloto | Un contenedor por material; cada pesaje lo confirma una persona y crea un lote; cada traslado, despacho o reutilización se registra como movimiento del lote. | Bloque 2 |
| **Producto 3:** panel de indicadores de generación, recuperación y destino | Tablero (captado, despachado, valorizado, reutilizado, rechazado, inventario), Oportunidades y Acumulación. | Clips 2, 3 y 4 |
| **Criterio 1:** datos periódicos y comparables | Por semana y por material, exportables a Excel o CSV. | Bloque 4 |
| **Criterio 2:** indicadores que detectan oportunidades | Tres reglas: acumulación prolongada, mediciones omitidas y contaminación frecuente. | Clip 3 y bloque 4 |
| **Criterio 3:** operación sencilla para el equipo del Hub | Registrar un pesaje es elegir el contenedor y confirmar. Falta validarlo con el personal. | Clip 1 y bloque 4 |

## B. Decisiones del equipo

| Decisión | Motivo |
| :-- | :-- |
| **Duración de 4:00**, ensayada entre 3:45 y 4:00. | El límite es 5:00. El minuto de margen absorbe los nervios, un cambio de turno lento o un clic que falla. |
| **Demostración en video, no en vivo.** | Una demo en vivo depende del Wi-Fi de la carpa y de una balanza que aún deriva. En el pitch no hay tiempo para explicar una falla; en el stand sí. |
| **Video, no GIF.** | El video se ve nítido en el proyector, se puede pausar y saltar con un clic. Los GIF se ven pixelados y no se controlan. |
| **Datos simulados (DEMO)**, dichos en voz alta. | La balanza no está calibrada: su peso aún no es confiable. La plataforma etiqueta DEMO todo lo simulado, y nunca se presenta como real algo simulado. |

## C. Mensaje central

> **"Cada bolsa, un dato. Trazable de punta a punta."**

*El Hub Providencia genera residuos reciclables de distintos tipos, pero no sabe cuánto genera, cuánto recupera ni adónde va. HubCircular le entrega ese dato, confirmado por una persona y trazable hasta su destino, y lo convierte en indicadores para decidir.*

---

## D. Guion (4:00)

Los tiempos siguen las proporciones del curso (0:40 / 1:00 / 1:40 / 1:00 / 0:40 sobre 5:00), ajustadas a 4:00.

| Bloque | Tiempo | Quién habla | Palabras |
| :-- | :-- | :-- | :-: |
| 1. Problema | 0:00–0:30 | 🟣 Fernanda | ≈ 60 |
| 2. Solución | 0:30–1:15 | 🟢 Vicente | ≈ 85 |
| 3. Demostración (video) | 1:15–2:35 | 🟢 Vicente | ≈ 115 |
| 4. Resultados | 2:35–3:25 | 🟣 Fernanda | ≈ 105 |
| 5a. Costo y próximos pasos | 3:25–3:42 | 🟢 Vicente | ≈ 40 |
| 5b. Cierre | 3:42–4:00 | 🟣 Fernanda | ≈ 45 |

**Total:** unas 450 palabras. A 125 palabras por minuto son unos 3:35 de voz; con las pausas y los cambios de turno llega a cerca de 4:00.

### Bloque 1 · Problema (0:00–0:30) · 🟣 Fernanda

*(Diapositiva 1. Fernanda da un paso al frente y espera dos segundos antes de hablar.)*

> ¿Cuántos kilos de residuos reciclables genera el Hub Providencia en un mes? ¿Y cuántos se reciclan de verdad?
>
> *(pausa)*
>
> Nadie lo sabe.
>
> *(Diapositiva 2)*
>
> El edificio separa papel y cartón, vidrio y envases, y en sus laboratorios quedan restos de impresión 3D. Pero no tiene un sistema que registre cuánto se genera, cuánto se recupera ni adónde va.
>
> Y sin ese dato, el Hub no puede decidir cómo mejorar.

### Bloque 2 · Solución (0:30–1:15) · 🟢 Vicente

*(Diapositiva 3. Vicente toma el contenedor de demostración.)*

> HubCircular responde con tres piezas.
>
> Primero, un contenedor con balanza: una celda de carga mide el peso y una pequeña placa, un ESP32, lo envía por Wi-Fi.
>
> Segundo, un registro simple: el operador ve el peso que midió el sensor y lo confirma con un botón. Cada pesaje crea un lote, que se sigue hasta su destino: reciclaje, reutilización o rechazo.
>
> Tercero, un panel de indicadores para el equipo de gestión: cuánto se capta, cuánto se recupera y dónde se puede mejorar.

### Bloque 3 · Demostración en video (1:15–2:35) · 🟢 Vicente

*(Diapositiva 4. Empieza el video. Vicente lo narra mirando al público, no a la pantalla.)*

> Se lo mostramos en la plataforma, que está publicada en internet. Son **datos simulados**, marcados como DEMO: nuestra balanza todavía no está calibrada, y no queremos mostrarles un peso que no es confiable.
>
> *(Clip 1 · Registro)* El operador elige el contenedor de PET. El panel muestra el peso del sensor. Lo confirma con un botón: nadie escribe nada.
>
> *(Clip 2 · Tablero)* Ese pesaje ya está en el tablero: kilos captados, despachados y reutilizados, por semana y por material. Todo se puede descargar en Excel.
>
> *(Clip 3 · Oportunidades)* Y la plataforma sugiere mejoras: un contenedor que lleva días sin retirarse, mediciones que se omitieron o un material que llega contaminado.
>
> *(Clip 4 · Acumulación)* Con las lecturas del sensor, además estima a qué hora y qué día se acumula más, para planificar los retiros.

### Bloque 4 · Resultados (2:35–3:25) · 🟣 Fernanda

*(Diapositiva 5. Fernanda cuenta con los dedos: uno, dos, tres.)*

> El desafío ponía tres criterios de éxito. ¿Los cumplimos?
>
> Uno, datos periódicos y comparables: sí. La plataforma los ordena por semana y por material, y pasó sus cuatrocientas sesenta y cinco pruebas automáticas. El ESP32 real envió ciento treinta y seis lecturas en un día, sin un solo duplicado.
>
> Dos, indicadores que detecten oportunidades: sí, con tres reglas, probadas con datos de prueba.
>
> Tres, que el equipo del Hub lo opere fácil: registrar es un botón, pero todavía no lo probamos con su personal.
>
> Y un límite claro: nuestra balanza **no cumple**. Vacía, se movió más de un kilo en trece minutos. La causa es la celda, y la solución es una de cuatro cables.

### Bloque 5a · Costo y próximos pasos (3:25–3:42) · 🟢 Vicente

*(Diapositiva 6)*

> Cada contenedor cuesta cerca de cien mil pesos en componentes, y la plataforma ya funciona. Lo que sigue: cambiar la celda y hacer un piloto en el Hub con un flujo, por ejemplo, el plástico de sus laboratorios.

### Bloque 5b · Cierre (3:42–4:00) · 🟣 Fernanda

*(Fernanda vuelve al centro. Ritmo más lento.)*

> Volvamos a la pregunta: ¿cuántos kilos de reciclables genera el Hub en un mes?
>
> Hoy nadie lo sabe. Con HubCircular, el equipo del Hub va a tener ese dato, y lo va a usar para decidir.
>
> *(pausa)*
>
> **Cada bolsa, un dato. Trazable de punta a punta.**

> **Si falla el video:** Vicente dice *"Les cuento lo que muestra"*, narra los cuatro pasos sobre la diapositiva 4 e invita al público al stand para verlo en vivo.

---

## E. Diapositivas (6)

Enlace: https://claude.ai/artifact/JRLJTGpqsoZiYDXpAguveW (cada diapositiva lleva el texto en las notas del orador).

| # | Título | En pantalla | Tiempo |
| :-: | :-- | :-- | :-- |
| 1 | **¿Cuántos kilos?** | Fondo oscuro. La pregunta y un **"? kg"** grande. | 0:00–0:12 |
| 2 | **Nadie lo mide** | Foto del equipo en la visita al Hub (24 sep). "Papel y cartón, vidrio, envases y restos de impresión 3D: sin registro de cuánto se genera, se recupera ni adónde va." (Tipos de residuo según el [diagnóstico de la semana 4](../semana_4/4_que_sabemos.md) y la visita.) | 0:12–0:30 |
| 3 | **Tres piezas** | Las tres piezas del producto mínimo: contenedor con balanza, registro y seguimiento, panel de indicadores. Foto **real** de la electrónica ([`mvp/img/hardware.jpg`](../../mvp/img/hardware.jpg)). No usar el render [prototipo_contenedor.png](../../mvp/hardware/assets/prototipo_contenedor.png): muestra un sensor que ya no existe. | 0:30–1:15 |
| 4 | **Así funciona** | El video (4 clips, ≈ 60 s, sin audio, se reproduce solo). Rótulo fijo: **"Datos simulados (DEMO)"**. | 1:15–2:35 |
| 5 | **¿Cumple el desafío?** | Los tres criterios de éxito con su estado: ✅ datos periódicos y comparables · ✅ detecta oportunidades (con datos de prueba) · ⏳ operación sencilla (por validar). Abajo, el límite: la balanza no cumple (1,2 kg de deriva; límite 20 g). | 2:35–3:25 |
| 6 | **Cada bolsa, un dato.** | "≈ $100.000 por contenedor" · Nueva celda · Piloto con un flujo del Hub. Al final, solo la frase de cierre. | 3:25–4:00 |

**Estilo:** colores naturales (verdes, madera, blanco), coherente con el stand. Máximo 12 palabras por bloque de texto. Quedarse en la diapositiva 6 durante las preguntas.

## F. Grabación del video (datos simulados)

**Responsable sugerido:** Carlos Concha, que conoce el simulador. Grabar en la plataforma publicada (https://hub-circular.vercel.app), con el navegador a pantalla completa y la ventana a 1280 × 720 o más.

**Preparación:**

1. En **Dispositivos**, crear un dispositivo de prueba (por ejemplo `HUB-SIM-FERIA`) asociado a un contenedor **DEMO de PET** y copiar su credencial. No usar el ESP32 real (HUB-ESP32-003).
2. Desde `mvp/software/app/`, con la credencial en `IOT_DEVICE_TOKEN`:
   ```
   IOT_BASE_URL=https://hub-circular.vercel.app npm run iot:simulate -- --scenario=deposito --allow-remote
   ```
   Envía 0 → 1.500 → 1.498 g. El servidor solo acepta el simulador en dispositivos DEMO.
3. Grabar el clip 1 **antes de 5 minutos** desde el envío: después, Registro ya no ofrece esa lectura.
4. Antes de grabar el clip 3, revisar que **Oportunidades** muestre al menos una sugerencia con los datos DEMO.

**Clips:**

| # | Pantalla | Qué se ve | Duración |
| :-: | :-- | :-- | :-: |
| 1 | **Registro → «Peso del sensor»** | Elegir el contenedor de PET, ver el peso en el panel y presionar «Registrar con el peso del sensor». | 15 s |
| 2 | **Tablero** (`?origin=demo`) | Los indicadores (captado, despachado, reutilizado) y la captación semanal por material; al final, el botón de descarga. | 20 s |
| 3 | **Oportunidades** | Una o dos sugerencias, por ejemplo acumulación prolongada o contaminación frecuente. | 15 s |
| 4 | **Acumulación** (`?origin=demo`) | El mapa de calor por día y hora, con la etiqueta DEMO visible. | 10 s |

**Edición:** sin audio, sin música, cortes simples. Exportar en MP4 (H.264), de 20 MB o menos, y probarlo en el notebook de la feria. Sacar una captura de cada clip para el plan B.

---

## G. Recomendaciones de oratoria

| Momento | Qué hacer |
| :-- | :-- |
| **Primera pregunta** | Decirla lento y quedarse callada 2 segundos. |
| **"Nadie lo sabe"** | Bajar el volumen. Es una constatación, no un reproche al Hub. |
| **"Tres piezas"** | Contarlas con los dedos. Son las tres del producto mínimo del desafío: que el jurado las reconozca. |
| **"Datos simulados"** | Decirlo con naturalidad y seguridad, no como disculpa. |
| **Durante el video** | Narrar mirando al público. Ensayar con el video para que cada frase calce con su clip. |
| **"Tres criterios de éxito"** | Nombrarlos igual que el desafío. Decir "todavía no lo probamos" y "no cumple" con seguridad: da más credibilidad que esconderlo. |
| **Cambios de turno** | Quien termina mira a quien sigue. Practicar los cuatro cambios (0:30, 2:35, 3:25 y 3:42). |
| **Ensayo** | Cronometrar al menos 3 veces con el video. Si pasa de 4:10, recortar del bloque 2, nunca del video ni del cierre. |

## H. Preguntas difíciles

| # | Pregunta | Respuesta breve |
| :-: | :-- | :-- |
| 1 | **¿Lo que vimos era real?** | No: eran datos simulados, marcados DEMO, y lo dijimos al empezar. El ESP32 real sí envió 136 lecturas a la plataforma, pero su peso aún no es confiable. En el stand lo pueden ver funcionando. |
| 2 | **¿Cuál es la metodología de medición?** | Un contenedor por material en el flujo piloto. Cada pesaje lo confirma una persona y crea un lote; cada traslado, despacho o reutilización se registra como movimiento de ese lote, con su evidencia. Así nada se cuenta dos veces y cada kilo tiene su destino. |
| 3 | **¿Qué flujo usarían en el piloto?** | Uno solo para empezar. Proponemos el plástico de los laboratorios de impresión 3D, porque el Hub quiere reutilizarlo, pero la plataforma sirve para cualquier material. |
| 4 | **¿Por qué la balanza no funciona bien?** | La celda que recibimos es de medio puente (3 cables), y la completamos con dos resistencias. Lo diagnosticamos: al calentar una sola resistencia con el dedo, la lectura subió el equivalente a 25 kg. La solución es una celda de 4 cables. |
| 5 | **¿Por qué no compraron una balanza comercial?** | La comparamos. Mide bien, pero no está conectada: no deja el dato en la plataforma ni permite seguir cada lote. |
| 6 | **¿Qué pasa si se cae el Wi-Fi?** | La plataforma marca el sensor como «Dato desactualizado» a los 15 minutos sin lecturas, y el ESP32 intenta reconectarse. Los indicadores no se afectan: salen de los pesajes confirmados, no de las lecturas. |
| 7 | **¿Cuánto cuesta?** | Los componentes de un contenedor cuestan entre 86 y 99 mil pesos, más la estructura. La plataforma funciona hoy en planes gratuitos; para usarla en serio, unos 45 dólares al mes. |
| 8 | **¿Lo probaron en el Hub?** | Todavía no. Validamos el problema en la visita del 24 de septiembre. El piloto en el Hub es el siguiente paso, cuando la balanza esté calibrada. |
| 9 | **¿Cómo sabe qué material hay adentro?** | No lo reconoce. Cada contenedor se asocia a un material. Por eso el Hub nos pidió instrucciones de reciclaje con ejemplos en el contenedor, y la plataforma registra cuándo un material llega contaminado. |
| 10 | **¿Esto reduce los residuos?** | No directamente, y no queremos prometerlo. Entrega el dato que hoy no existe y sugiere dónde mejorar. Con eso, el equipo del Hub puede decidir y sensibilizar a las personas usuarias. |

---

[← Volver al índice de la semana 14](README.md)
