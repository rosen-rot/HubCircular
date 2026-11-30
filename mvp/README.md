# PRODUCTO MÍNIMO VIABLE (MVP)

**Proyecto:** Gestión y Medición de Residuos Reciclables del Hub Providencia (Desafío 04 | Sostenibilidad)  
**Equipo:** HubCircular  
**Solución base:** [Solución 3: Contenedores con pesaje automático](../bitácora/semana_10/propuestas_de_solucion/solucion_3/README.md)

**Fecha de Emisión:** 10 de noviembre de 2026  
**Última actualización:** 30 de noviembre de 2026 (estado del tercer avance y descripción ajustada a la plataforma publicada)

---

> **Objetivo del MVP:** que el contenedor mida el peso y envíe cada lectura por Wi-Fi a la plataforma, donde aparece en la pantalla **Dispositivos**. El operador registra el pesaje (bruto y tara) y ese dato queda trazable en lotes e indicadores.
>
> Las lecturas del sensor son **informativas**: no suman captación ni crean lotes. La captación cambia solo cuando una persona registra un pesaje (ver [Regla de confirmación](../bitácora/semana_16/6_regla_confirmacion.md)).

El MVP es lo que el equipo **sí podrá demostrar** en la Feria Capstone (3 de diciembre) y ante la comisión (10 de diciembre). Se divide en dos partes que se conectan por un contrato común: la [API de lecturas](software/3_api_datos.md).

| Parte | Estado al 26 de noviembre |
| :-- | :-- |
| [MVP del Software](software/README.md) | 🟢 Plataforma publicada en https://hub-circular.vercel.app. Recibe lecturas de sensores (`POST /api/iot/v1/readings`); tiene la pantalla Dispositivos, muestra el estado del sensor en Inicio y Contenedores (el llenado solo aparece si un dispositivo lo envía; el prototipo no lo envía), e incluye un simulador. Migraciones hasta 0012 aplicadas en Supabase. Probada con datos DEMO. |
| [MVP del Hardware](hardware/README.md) | 🟡 Electrónica montada (ESP32, HX711 y celda); soporte y mini basurero de demostración impresos en 3D. **Falta calibrar la balanza** y registrar las pruebas. |

```
[Hardware]  Contenedor → Celda de carga → HX711 → ESP32
                                                    │  Wi-Fi (HTTPS POST)
[Software]                                          ▼
            Next.js en Vercel (API) → PostgreSQL (Supabase) → Dispositivos (lecturas)
            Operador → Registro (pesaje) → Lotes, Inicio y Tablero (indicadores)
```

## Fechas clave

| Fecha | Hito del curso | Qué debe estar listo |
| :-- | :-- | :-- |
| **12 nov** | Primer avance concreto | ❌ No cumplido en el prototipo: se avanzó en el informe y en la definición del MVP ([semana 14](../bitácora/semana_14/4_avance_equipo.md)). |
| **19 nov** | Segundo avance | ✅ Plataforma web construida y probada con datos ficticios: registro de pesajes, lotes, trazabilidad, tablero de indicadores y descarga de datos. Protocolo de pruebas definido. |
| **26 nov** | Tercer avance | 🟡 Electrónica montada; la plataforma recibe lecturas (probada con el simulador) y está publicada en Vercel. **Falta calibrar la balanza** ([semana 16](../bitácora/semana_16/README.md)). |
| **3 dic** | Ensayo del pitch (mañana) y Feria Capstone (14:00–16:30) | Versión congelada. Demo con el mini basurero: lectura en Dispositivos y pesaje en Registro. |
| **7 dic** | Entrega del informe final | Resultados de las pruebas y evidencia de la feria. |
| **10 dic** | Evaluación ante comisión (14:00–16:30) y cierre (17:00) | Presentación de 20 minutos (12 + 6 + 2). |
