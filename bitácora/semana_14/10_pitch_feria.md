# 10. Pitch de 5 Minutos para la Feria

Pitch para la [Feria Capstone del 3 de diciembre](3_anuncios_feria.md#pitch-de-la-feria-5-minutos), presentado por **Fernanda López** y **Vicente Lizama**. Se construyó solo con información de este repositorio y sigue los cinco bloques que pide el curso: problema, solución, demostración, resultados y cierre.

> 🔄 **Actualizado el 30 de noviembre de 2026 para que coincida con la plataforma publicada** (https://hub-circular.vercel.app). Revisar en el ensayo (Fernanda y Vicente). Cambio principal: las lecturas del sensor son **informativas** y la captación la registra una persona en **Registro** ([regla de confirmación](../semana_16/6_regla_confirmacion.md)). Por eso se retiraron las frases "sin que nadie escriba nada", "registro automático" y "detecta el retiro solo".
>
> ⚠️ **Antes de presentar:** la electrónica está montada, pero **la balanza aún no está calibrada** ([semana 16](../semana_16/4_pruebas_datos_fallas.md)). Sin calibrar, Dispositivos muestra el peso del sensor como «—». Todo lo que aparece entre **[corchetes]** debe reemplazarse por los datos reales de las pruebas. Si un resultado no cumple el criterio, se dice tal cual: no se maquilla.

---

## A. Diagnóstico estratégico

### Qué es HubCircular

Un **contenedor con balanza y sensores, conectado a una plataforma web**. El sensor envía por wifi el peso y el llenado del contenedor, que se ven en la pantalla **Dispositivos**. El operador escanea el QR del contenedor, registra el peso bruto y la tara en **Registro**, y ese pesaje crea un **lote trazable** que suma a «Reciclable captado» en los indicadores.

### Lo que sabemos (y de dónde viene)

| Tema | Qué dice el repositorio | Fuente | Estado |
| :-- | :-- | :-- | :-- |
| Problema | No existe un sistema para medir los residuos reciclables del Hub; los registros son inexistentes o están dispersos. | [Semana 4](../semana_4/1_que_esta_ocurriendo.md) | Diagnóstico del equipo |
| Caso concreto | El PLA de las impresoras 3D y los desechos de resina **no se gestionan**: se acumulan sin registro ni destino. | [Visita al Hub, semana 7](../semana_7/3_informacion_recopilada.md) | ✅ Fuente primaria |
| Oportunidad | El Hub quiere reutilizar ese plástico, por ejemplo en **planchas de plástico reciclado**. | [Visita al Hub, semana 7](../semana_7/3_informacion_recopilada.md) | ✅ Fuente primaria |
| Afectados | Administración del Hub (sin datos para presupuestos ni directrices municipales) y personal de aseo (sin procedimientos, teme más carga). | [Semana 4](../semana_4/2_a_quien_le_ocurre.md) | Diagnóstico del equipo |
| Solución | Celda de carga + HX711 + ESP32 + sensor ultrasónico → wifi → plataforma web (Next.js + PostgreSQL) → pantalla Dispositivos (lecturas informativas) + Registro, Lotes, Tablero y Oportunidades. | [MVP](../../mvp/README.md) | 🟡 Plataforma publicada; electrónica montada; balanza sin calibrar |
| Decisión | Se compararon 3 alternativas (pesaje manual con QR, sensor de conteo, pesaje automático). | [Semana 10](../semana_10/propuestas_de_solucion/README.md) | ✅ Documentado |
| Reglas | Las lecturas del sensor no suman captación: solo cuenta el pesaje que registra una persona. Cada pesaje crea un lote, y los despachos descuentan su saldo, así que no hay doble conteo. Las reglas automáticas (diferencias, umbral de 50 g, retiro automático) **no se implementaron**. | [Regla de confirmación](../semana_16/6_regla_confirmacion.md) | ✅ Implementado |
| Pruebas | Criterios definidos: error ≤ ±20 g o ±2 % y < 10 s hasta que la lectura llega a la plataforma. | [Hardware](../../mvp/hardware/7_validacion.md) · [Software](../../mvp/software/7_validacion.md) | ⏳ Sin ejecutar |
| Costo | Lo único por comprar es la celda ($2.500) y el HX711 ($2.300); el resto viene en el kit. | [Materiales](5_materiales_faltantes.md) | 💲 Cotizado |
| Prototipo | Electrónica montada; soporte y mini basurero de demostración impresos en 3D. Falta calibrar la balanza. | [Semana 16](../semana_16/3_avance_equipo.md) | 🟡 En calibración |

### Las 3 fortalezas más convincentes

1. **Un problema real, visto en terreno.** El PLA del Hub se acumula sin registro, y la propia contraparte quiere reutilizarlo. No es un problema supuesto.
2. **Poco trabajo extra, y dato confiable.** Quien bota la bolsa no hace nada distinto. El operador escanea el QR del contenedor y anota el peso bruto y la tara; la plataforma calcula el neto. El sensor muestra el estado del contenedor, pero no cuenta solo: así un apoyo o un error de lectura no alteran los indicadores. Responde al temor de sumar carga al personal de aseo ([semana 4](../semana_4/4_que_sabemos.md)) sin sacrificar la confiabilidad.
3. **Rigor de medición, no solo un aparato.** La elección se justificó frente a dos alternativas, las reglas evitan contar dos veces la misma bolsa, y las pruebas tienen criterios de aceptación definidos antes de construir.

### Lo que falta o se contradice

| Hallazgo | Implicancia para el pitch |
| :-- | :-- |
| **La balanza no está calibrada y las pruebas no están registradas.** | Los resultados del bloque 4 quedan entre corchetes hasta tener los datos. Es el punto más débil hoy. |
| Los [pitch de 1 y 3 minutos](../semana_10/propuestas_de_solucion/pitch/pitch_3_minutos.md) describen el flujo con QR, pesaje, lote, despacho y recomendaciones. | **Ese flujo coincide con la plataforma construida**: el QR abre Registro con el contenedor precargado, y Oportunidades sugiere mejoras. Se pueden reutilizar ideas, con matices: la plataforma no genera la imagen del QR (solo el enlace) y el piloto en el Hub no se ha hecho. |
| La imagen [prototipo_contenedor.png](../../mvp/hardware/assets/prototipo_contenedor.png) es un **render referencial**, no una foto. | No mostrarla como prototipo real. Reemplazarla por una foto propia. |
| La visita al Hub no tiene fecha ni responsable registrados ([retroalimentación](../semana_13/3_retroalimentacion_informes.md)). | Completar el dato en la semana 7 antes del informe final. |
| No hay **línea base**: nadie sabe cuántos kilos genera el Hub. | Es justamente el gancho del pitch, pero impide prometer cifras de impacto. |
| **El material PLA/resina no está cargado en la plataforma**: los materiales disponibles son cartón y papel, PET, PEAD, aluminio y mixto (datos DEMO), y no hay pantalla para crear materiales. | En la demo, usar "una bolsa de reciclables" y un contenedor que exista. Mencionar el PLA solo como el caso que motivó el proyecto. Revisar en Supabase si hay contenedores reales (no DEMO). |
| Los supuestos sobre el personal de aseo y la administración ([semana 3](../semana_3/5_supuestos_prioritarios.md)) no se validaron con entrevistas. | Hablar de ellos como necesidades detectadas, no como validadas. |

### Argumento central de valor

El Hub no puede aprovechar lo que no mide, y nadie va a medir si eso significa mucho trabajo. HubCircular resuelve las dos cosas a la vez: **el contenedor mide y muestra su estado, y registrar un pesaje toma segundos**, con un dato trazable desde el contenedor hasta su destino.

---

## B. Mensaje central

> **"Cada bolsa, un dato. Trazable de punta a punta."**

Por qué importa, en una frase: *el Hub Providencia quiere reutilizar su plástico, pero hoy no sabe cuánto tiene; HubCircular le entrega ese dato, confirmado por una persona y trazable hasta su destino, con muy poco trabajo extra.*

---

## C. Guion final

**Duración estimada:** ~4:45 (545 palabras a 125 palabras por minuto, más ~25 s de acciones en la demostración). Quedan ~15 s de margen. ⏱️ *La demostración actualizada (30 nov) agrega el registro del pesaje con QR y es más larga: hay que cronometrarla en el ensayo y, si se pasa, recortar del bloque 2. También falta ajustar los bloques a los tiempos oficiales del curso (0:40 / 1:40 / 3:20 / 4:20 / 5:00, tarea 10 de la [semana 15](../semana_15/5_plan_tercer_avance.md)).*

| Bloque | Tiempo | Quién habla | Palabras |
| :-- | :-- | :-- | :-: |
| 1. Problema | 0:00–0:45 | 🟣 Fernanda | 96 |
| 2. Solución | 0:45–1:45 | 🟢 Vicente | 125 |
| 3. Demostración | 1:45–3:15 | 🟢 Vicente habla · 🟣 Fernanda deposita las bolsas | 138 |
| 4. Resultados | 3:15–4:05 | 🟣 Fernanda | 104 |
| 5a. Viabilidad y próximos pasos | 4:05–4:25 | 🟢 Vicente | 45 |
| 5b. Cierre | 4:25–4:45 | 🟣 Fernanda | 37 |

**Reparto:** Fernanda abre, presenta la evidencia y cierra (~1:55 hablando, más las acciones de la demo). Vicente explica cómo funciona y conduce la demo (~2:50, incluidas las esperas de la demo). Quien abre es quien cierra, para que el inicio y el final se respondan.

### Bloque 1 · Problema (0:00–0:45) · 🟣 Fernanda

*(Diapositiva 1. Fernanda da un paso al frente, mira al público y espera dos segundos antes de hablar.)*

> ¿Cuántos kilos de plástico botó el Hub Providencia el mes pasado?
>
> *(pausa)*
>
> Nadie lo sabe. No porque no les importe, sino porque nadie lo mide.
>
> *(Diapositiva 2)*
>
> Cuando visitamos el Hub, nos contaron que el plástico que sobra de las impresoras 3D se deja en un contenedor, sin registro y sin destino. Y el Hub quiere reutilizarlo, por ejemplo, en planchas de plástico reciclado.
>
> Pero nadie puede planificar con un material si no sabe cuánto hay.
>
> Ese es el dato que le falta a la administración para justificar presupuestos y responder a las directrices de sostenibilidad de la Municipalidad.

### Bloque 2 · Solución (0:45–1:45) · 🟢 Vicente

*(Diapositiva 3)*

> Medir parece fácil: una balanza y una planilla. Lo evaluamos, junto con otros dos caminos.
>
> Pesar a mano sin apoyo depende de que alguien se acuerde. Contar objetos con un sensor no dice cuántos kilos hay.
>
> Por eso elegimos el tercero: **HubCircular, un contenedor con balanza conectado a una plataforma.**
>
> *(Vicente apunta al prototipo real.)*
>
> Está sobre una balanza hecha con una celda de carga, la misma pieza de una balanza digital. Una pequeña placa lee el peso y lo envía por wifi a la plataforma. Un sensor en la tapa mide qué tan lleno está.
>
> Quien bota la bolsa no hace nada distinto. El operador escanea el QR del contenedor y confirma el pesaje: así cada kilo que entra a los indicadores lo revisó una persona.

### Bloque 3 · Demostración (1:45–3:15) · 🟢 Vicente habla · 🟣 Fernanda actúa

*(Se cambia a la pantalla con la plataforma abierta en **Dispositivos**. Fernanda toma una bolsa de reciclables, previamente pesada en una balanza comercial.)*

> Se lo mostramos. Esta bolsa de reciclables pesó **[peso de referencia]** en una balanza comercial.
>
> Fernanda la va a dejar en el contenedor.
>
> *(Fernanda deposita la bolsa. Vicente espera unos segundos y **recarga la página**: la pantalla no se actualiza sola.)*
>
> Miren la pantalla. Llegó una lectura por wifi desde el contenedor: el peso del sensor marca **[peso medido]**, con la hora, y el estado dice **En línea**. El llenado estimado subió a **[porcentaje]**.
>
> Esta lectura es informativa: todavía no suma a los indicadores. ¿Por qué? Porque una variación de peso no siempre es una bolsa nueva: alguien puede apoyarse o sacar algo.
>
> *(Fernanda escanea el QR del contenedor con el celular, o Vicente abre **Registro**.)*
>
> Ahora el operador escanea el QR: se abre el registro con el contenedor ya elegido. Anota el peso bruto y la tara, y la plataforma calcula el neto.
>
> *(Se guarda el pesaje y se abre **Inicio** o el **Tablero**.)*
>
> Ese pesaje sumó a «Reciclable captado» y creó un lote. Ese lote se puede seguir hasta su destino: despacho a un gestor, reutilización o rechazo. Como cada despacho descuenta el saldo del lote, nada se cuenta dos veces.
>
> Ese es el dato que hoy no existe en el Hub: **cuántos kilos entran, cuándo y adónde van.**

> **Si falla la demo en vivo (plan B):** Vicente dice *"Les muestro el mismo proceso grabado el [fecha] en una prueba real"* y se reproduce el video en el segundo notebook. Si se usa el simulador, los datos aparecen con la etiqueta **DEMO** (el simulador solo funciona en contenedores DEMO) y se dice en voz alta. Nunca se presenta como en vivo algo grabado o simulado.

### Bloque 4 · Resultados (3:15–4:05) · 🟣 Fernanda

*(Diapositiva 5)*

> Pero que funcione una vez frente a ustedes no basta. Por eso lo probamos con un protocolo.
>
> Primero, precisión: pesamos masas conocidas veinte veces. En **[X] de veinte**, el error quedó dentro de nuestro criterio: veinte gramos o dos por ciento.
>
> Segundo, conexión: el contenedor envió **[X]** lecturas y la plataforma recibió **[X]**, sin duplicados.
>
> Tercero, rapidez: en el **[X] por ciento** de los envíos, la lectura llegó a la plataforma en menos de diez segundos.
>
> También encontramos límites. **[Una falla real y cómo la corregimos. Ejemplo de forma: "La primera calibración marcaba ___ de más; la ajustamos con ___ y volvimos a probar".]** Hoy medimos un solo contenedor. Y si se cae el wifi, la plataforma marca el sensor como "Dato desactualizado": no inventa datos.

### Bloque 5a · Viabilidad y próximos pasos (4:05–4:25) · 🟢 Vicente

*(Diapositiva 6)*

> Y es viable: las piezas que tuvimos que comprar costaron menos de cinco mil pesos; el resto venía en un kit.
>
> Hoy la plataforma mide, registra, sigue cada lote hasta su destino, exporta reportes en Excel y sugiere mejoras. El próximo paso: avisos de retiro, un contenedor con sensor por material y un piloto en el Hub.

### Bloque 5b · Cierre (4:25–4:45) · 🟣 Fernanda

*(Fernanda vuelve al centro. Ritmo más lento.)*

> Volvamos a la pregunta del inicio: ¿cuántos kilos de plástico botó el Hub el mes pasado?
>
> Hoy nadie lo sabe. Con HubCircular, la respuesta está en esta pantalla.
>
> *(pausa, mirando al público)*
>
> **Cada bolsa, un dato. Trazable de punta a punta.**

---

## D. Presentación (6 diapositivas)

| # | Título | Mensaje | En pantalla | Quién · tiempo | Transición |
| :-: | :-- | :-- | :-- | :-- | :-- |
| 1 | **¿Cuántos kilos?** | Nadie sabe cuánto plástico se bota en el Hub. | Fondo oscuro, solo la pregunta en grande y un **"? kg"**. Nada más. | 🟣 0:00–0:15 | Tras "nadie lo mide", avanzar. |
| 2 | **Nadie lo mide** | El plástico se acumula sin registro, y el Hub quiere reutilizarlo. | Foto del equipo en la [visita al Hub](../semana_7/README.md) (o del contenedor de PLA si la tienen) + dos datos breves: "PLA y resina: sin registro ni destino" · "El Hub quiere planchas recicladas". (El PLA es el caso que motivó el proyecto; en la demo se usa otra bolsa, porque ese material no está cargado en la plataforma.) Íconos de administración y aseo. | 🟣 0:15–0:45 | "Ese es el dato que le falta…" → cambia Vicente. |
| 3 | **Un contenedor conectado** | Preciso, trazable y con poco trabajo extra. | Franja con las 3 alternativas: ✗ Pesaje manual · ✗ Conteo · ✓ Pesaje con sensor. Debajo, diagrama simple: **Bolsa → Balanza → Wifi → Plataforma → Operador confirma → Indicadores**. Foto **real** del prototipo (no el render). | 🟢 0:45–1:45 | "Lo revisó una persona" → cambio a la plataforma (Dispositivos). |
| 4 | **En vivo** | La lectura llega por wifi; el pesaje confirmado entra a los indicadores. | Plataforma en vivo: Dispositivos → Registro → Inicio o Tablero (no es una diapositiva). Si es plan B: video con la leyenda **"Prueba grabada el [fecha]"**. | 🟢🟣 1:45–3:15 | "Adónde van" → volver a la presentación. |
| 5 | **Lo probamos** | Hay evidencia, no solo una demo. | Tres números grandes con su criterio: **[X]/20** dentro de ±20 g · **[X]/[X]** lecturas recibidas, **[0]** duplicados · **[X] %** en < 10 s. Abajo, una línea: "Límite: un contenedor". | 🟣 3:15–4:05 | "No inventa datos" → cambia Vicente. |
| 6 | **Cada bolsa, un dato.** | Es barato, funciona y tiene próximo paso. | "< $5.000 en piezas" · Hoy: mide, registra, traza y sugiere → Próximo: avisos de retiro, más sensores, piloto en el Hub. Al final, solo la frase de cierre y el logo. | 🟢🟣 4:05–4:45 | Fin. Quedarse en esta diapositiva durante las preguntas. |

**Estilo:** colores naturales (verdes, madera, blanco), coherente con la decoración del stand. Máximo 12 palabras por diapositiva, sin párrafos. Cualquier imagen que no sea real se rotula como *referencial*.

---

## E. Recomendaciones de oratoria

| Momento | Qué hacer |
| :-- | :-- |
| **Primera pregunta** | Decirla lento y quedarse callada 2 segundos. El silencio hace que el público intente responder. |
| **"Nadie lo mide"** | Bajar el volumen, no subirlo. Es una constatación, no un reproche al Hub. |
| **"Un contenedor con balanza conectado"** | Señalar el prototipo físico. Que el público mire el objeto, no la pantalla. |
| **Esperar el dato en la demo** | No llenar el silencio. Antes de recargar, decir *"la placa espera a que el peso se estabilice y lo envía"*: convierte la espera en una explicación. |
| **"Lo revisó una persona"** | Mirar al público, no a la pantalla. Es la idea que deben recordar: dato confiable y trazable. |
| **Los tres resultados** | Contar con los dedos: uno, dos, tres. Pausa breve entre cada número. |
| **"También encontramos límites"** | Decirlo con seguridad. Reconocer un límite da más credibilidad que esconderlo. |
| **Cierre** | Volver al centro, mirar al jurado y decir la última frase sin apuro. No agregar "gracias, eso sería todo": se espera el aplauso. |
| **Cambios de turno** | Quien termina mira a quien sigue. Practicar los tres cambios (0:45, 4:05, 4:25), que es donde más se pierde el ritmo. |
| **Ensayo** | Cronometrar con la demo real al menos 3 veces. Si pasan de 4:50, recortar del bloque 2, nunca de la demo ni del cierre. |

---

## F. Preguntas difíciles del jurado

| # | Pregunta | Respuesta breve |
| :-: | :-- | :-- |
| 1 | **¿Por qué no compraron una balanza comercial?** | La comparamos ([semana 11](../semana_11/8_sistema_pesaje_iot.md)). Mide bien, pero no está conectada: no avisa el estado ni el llenado del contenedor, y no deja el dato en la plataforma. La usamos como referencia para calibrar la nuestra. |
| 2 | **¿Qué pasa si se cae el wifi?** | La plataforma marca el sensor como "Dato desactualizado" cuando pasan los minutos de tolerancia sin lecturas (15 por defecto, configurable por dispositivo), y el ESP32 intenta reconectarse. Los indicadores no se afectan, porque la captación sale de los pesajes registrados, no de las lecturas del sensor. Lo que se pierde son las lecturas informativas del corte. |
| 3 | **¿Cuánto cuesta?** | Las piezas que compramos, la celda y el HX711, costaron cerca de $4.800. El ESP32, el sensor y los cables venían en un kit. Todavía no calculamos el costo completo por contenedor con estructura y servidor; es parte de la fase 2. |
| 4 | **¿Lo probaron en el Hub?** | Todavía no. Validamos el problema en la visita y probamos el prototipo con masas conocidas. El piloto en el Hub es el siguiente paso. |
| 5 | **¿Cómo sabe qué material hay adentro?** | No lo reconoce. Cada contenedor se asocia a un material, como ocurre hoy con los contenedores separados. Si alguien bota algo en el contenedor equivocado, se pesa igual. Por eso el Hub nos pidió agregar instrucciones con ejemplos, que quedaron para la fase 2. |
| 6 | **¿Y si alguien se apoya o saca algo?** | Las lecturas del sensor no cuentan como captación, así que un apoyo o una bolsa retirada no alteran los indicadores: solo cambia la lectura informativa en Dispositivos. La captación sale del pesaje que confirma una persona. |
| 7 | **¿Esto reduce los residuos?** | No directamente, y no queremos prometerlo. Lo que hace es entregar el dato que hoy no existe: cuánto se genera y cuándo se retira. Con eso, el Hub puede planificar retiros, justificar presupuesto y saber si tiene suficiente PLA para sus planchas. |
| 8 | **¿Lo que vimos era real o simulado?** | *[Responder según lo ocurrido.]* La plataforma separa los datos reales de los DEMO: todo lo de prueba, incluido el simulador, aparece con la etiqueta **DEMO**. El video de respaldo está rotulado con la fecha de la prueba real. |

---

## G. Evaluación final

### Evaluación como jurado

Puntaje **suponiendo que los corchetes se llenan con datos reales** que cumplen los criterios. Si no hay datos, la credibilidad baja a 3.

| Criterio | Nota | Justificación |
| :-- | :-: | :-- |
| Fuerza de la apertura | 8 | Pregunta concreta, local e incómoda, que nadie en la sala puede responder. Mejoraría con una foto real del contenedor de PLA. |
| Claridad del problema | 8 | Se apoya en lo visto en la visita y nombra a quién le falta el dato. No tiene una cifra de magnitud porque no existe línea base. |
| Comprensión de la solución | 8 | "Contenedor conectado + pesaje confirmado" se entiende en una frase y luego se ve en vivo. Requiere explicar por qué la lectura del sensor no cuenta sola. |
| Diferenciación | 7 | La comparación de 3 alternativas y la trazabilidad de cada lote son claras. Falta contrastar con soluciones existentes en el mercado. |
| Credibilidad y evidencia | 6 → 8 | Hoy es 6: hay protocolo y criterios, pero no datos. Sube a 8 cuando se completen las pruebas y se nombre una falla real corregida. |
| Viabilidad | 7 | Costo bajo y componentes disponibles. No hay costo completo por contenedor ni piloto en el Hub. |
| Impacto | 6 | El impacto es proyectado y no se puede cuantificar sin línea base. El pitch lo reconoce en lugar de inflarlo. |
| Calidad narrativa | 8 | La pregunta inicial vuelve en el cierre y la idea "cada bolsa, un dato trazable" atraviesa todo el discurso. |
| Capacidad de persuasión | 8 | La demo en vivo, con una bolsa real, es el momento más fuerte. Depende de que funcione o de un plan B honesto. |
| Fuerza del cierre | 8 | Retoma la pregunta y termina con una frase corta y concreta del proyecto. |

### Mejoras aplicadas antes de esta versión

* **Se recortó de 594 a 545 palabras:** la primera versión duraba ~5:10 con la demo.
* **Se cambió el orden propuesto** (diferenciación antes que la demo) por el de la feria: el jurado evalúa con esa pauta y la demo convence más que cualquier comparación.
* ~~Se eliminaron el QR, las recomendaciones y las tendencias~~. **Corrección (30 nov):** sí están en la plataforma. El QR abre Registro con el contenedor precargado (la plataforma no genera la imagen del QR). Oportunidades sugiere mejoras (acumulación prolongada, mediciones omitidas, contaminación frecuente). Hay Tendencia diaria (Inicio) y Captación semanal por material (Tablero). El QR se usa en la demo.
* **El impacto se presenta como proyectado**, sin cifras inventadas.
* **Se agregó un límite explícito** en los resultados, porque admitirlo da más credibilidad que esconderlo.

### Fortalezas

1. Problema real con fuente primaria y una contraparte con interés concreto.
2. Una demo física en la que el público ve llegar la lectura por wifi y cómo un pesaje confirmado entra a los indicadores.
3. Honestidad sobre lo que está probado, lo que no y lo que viene.

### Debilidades y cómo enfrentarlas

| Debilidad | Acción antes del 3 de diciembre |
| :-- | :-- |
| No hay datos de prueba y la balanza no está calibrada. | Calibrar, ejecutar H-P1 y P4 antes de la feria y llenar los corchetes. |
| No hay foto real del prototipo ni del contenedor de PLA. | Fotografiar el prototipo terminado y, si es posible, pedir al Hub una foto del contenedor de PLA. |
| La demo depende del wifi de la feria. | Probar en la red de la carpa o llevar hotspot (2,4 GHz) y tener el video listo. |
| No hay validación con el personal de aseo ni con la administración. | Si alcanza, una conversación breve con alguien del Hub mostrando la plataforma; citarla con fecha. |
| Impacto sin cifras. | Si se hace una prueba en el Hub, aunque sea de un día, usar ese número como primer dato real. |

---

[← Volver al índice de la semana 14](README.md)
