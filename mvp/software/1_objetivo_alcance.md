# 1. Objetivo y Alcance

## 1.1 Objetivo

Una **plataforma web** para registrar, dar trazabilidad y analizar los residuos reciclables del Hub. Además, **recibe por Wi-Fi las lecturas del contenedor con balanza** y las muestra en la pantalla **Dispositivos**, como dato informativo del estado del contenedor.

## 1.2 Qué está construido (al 30 de noviembre)

Probado con **datos ficticios** (etiquetados DEMO), no con mediciones reales del Hub. Publicado en https://hub-circular.vercel.app.

| ID | Función | Descripción | Estado |
| :-- | :-- | :-- | :-- |
| **S1** | Inicio de sesión y roles | Administrador, operador y lector, cada uno con permisos distintos. Gestión de usuarios desde la interfaz. | ✅ Construido |
| **S2** | Registro de pesajes | Pesaje con bruto, tara y neto (el neto lo calcula el servidor). Cada pesaje crea un **lote**. El QR del contenedor abre `/registro?container=CÓDIGO` y precarga el formulario. | ✅ Construido |
| **S3** | Trazabilidad | Movimientos de cada lote (traslado, despacho, reutilización, rechazo, ajuste y corrección), destinos y evidencia como referencia de texto. El saldo nunca queda negativo. | ✅ Construido |
| **S4** | Tablero de indicadores | Kg captados, despachados y en inventario, con filtros, cobertura de medición y "cero confirmado" (no medir no es lo mismo que cero). | ✅ Construido |
| **S5** | Descarga de datos | Excel con 4 hojas o una tabla en CSV, como evidencia para el informe. | ✅ Construido |
| **S6** | Ayuda | Guía del operador, glosario e íconos (i) con explicaciones. | ✅ Construido |
| **S7** | Recibir lecturas del ESP32 | Endpoint `POST /api/iot/v1/readings`, autenticado con una credencial por dispositivo (ver [API](3_api_datos.md)). | ✅ Construido (probado con el simulador; falta registrar la prueba con el ESP32 real) |
| **S8** | Detectar ingresos y retiros desde las lecturas | Convertir automáticamente las variaciones de peso en ingresos y retiros. | ❌ **No se implementa, por decisión.** Las lecturas son informativas y un pesaje solo cuenta cuando lo registra una persona (ver [Reglas](4_reglas_medicion.md)). |
| **S9** | Estado del sensor | Pantalla **Dispositivos** con estado, último contacto, peso del sensor, calidad y últimas 15 lecturas. El estado también aparece en Inicio y Contenedores (ver [Pantallas](5_dashboard.md)). | ✅ Construido, parcial: se actualiza **al recargar la página**, no en vivo, y no tiene botón para confirmar lecturas |
| **S10** | Simulador | Script que envía lecturas por la misma API, para probar sin hardware y servir de plan B (ver [Simulador](6_simulador_plan_b.md)). | ✅ Construido |
| **S11** | Oportunidades de mejora | Tres reglas: acumulación prolongada, mediciones omitidas y contaminación frecuente, cada una con su sugerencia. | ✅ Construido |

## 1.3 Qué queda fuera (fase 2)

* **Generar las imágenes QR** desde la plataforma (hoy el enlace existe, pero la imagen se hace aparte) y la administración del catálogo (altas de contenedores y materiales; hoy el catálogo viene de datos semilla).
* **Alertas y avisos** (por ejemplo, de retiro). Hoy las oportunidades de mejora se consultan en su pantalla.
* Actualización automática de la pantalla Dispositivos.
* CO₂ evitado y valorización en pesos: requieren factores y precios validados.
* Uso real en el Hub: piloto con contenedores y materiales reales y conexión por HTTPS con un dominio propio.

> Para el pitch: *"el sensor mide y muestra el estado del contenedor; la persona registra el pesaje y la plataforma ordena, da trazabilidad y muestra los indicadores"*.

## 1.4 Supuestos

* El ESP32 envía el **peso estable del contenido** (sin el contenedor: hace la tara al encender con el contenedor vacío; decisión del 1-12). El **servidor** guarda cada lectura como dato de sensor y **no** decide ingresos ni retiros: esos los registra una persona (ver [Reglas de Medición](4_reglas_medicion.md) y el [firmware del ESP32](../hardware/4_firmware.md)).
* Las lecturas del sensor se guardan **separadas** de los pesajes, para que un dato del sensor nunca se cuente en los indicadores.

---

[← Volver al índice del MVP del software](README.md)
