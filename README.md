<div align="center">

# ♻️ HubCircular

### *"Datos precisos que transforman residuos en valor colectivo."*

**Gestión y Medición de Residuos Reciclables del Hub Providencia**

![Desafío](https://img.shields.io/badge/Desaf%C3%ADo-04-2e7d32?style=for-the-badge)
![Área](https://img.shields.io/badge/%C3%81rea-Sostenibilidad-43a047?style=for-the-badge)
![Curso](https://img.shields.io/badge/Capstone-Intermedio-1565c0?style=for-the-badge)
![Bitácora](https://img.shields.io/badge/Bit%C3%A1cora-Semana%2017-f9a825?style=for-the-badge)

<img src="bitácora/semana_7/assets/foto_grupal.jpeg" alt="Equipo HubCircular en la visita al Hub Providencia" width="720">

*El equipo HubCircular durante la visita al Hub Providencia ([semana 7](bitácora/semana_7/README.md)).*

**Entidad Contraparte:** Municipalidad de Providencia / Hub Providencia

</div>

---

## 🎯 Desafío

> **Pregunta orientadora:** ¿Cómo podríamos facilitar la gestión y medición de los residuos reciclables generados en el edificio del Hub Providencia?

En el edificio del Hub Providencia se generan periódicamente diversos tipos de residuos con potencial de reciclaje; sin embargo, no existe un sistema consolidado y estandarizado para cuantificar, monitorear y analizar los volúmenes recuperados. El equipo busca desarrollar una solución integral y sencilla de registro, medición y visualización de indicadores de reciclaje para fortalecer la economía circular y la toma de decisiones en el Hub.

## 🏢 Visita al Hub Providencia

En la [semana 7](bitácora/semana_7/README.md) el equipo visitó el Hub Providencia para resolver dudas directamente con la contraparte:

* ♻️ Se generan residuos de **PLA** (impresión 3D) y **desechos de impresión en resina**, que hoy **no se gestionan**.
* 🧱 El Hub quiere reutilizarlos en otros proyectos, como **planchas de plástico reciclado**.
* 📋 Se sugirió incluir **instrucciones de cómo reciclar correctamente**, con ejemplos.

➡️ [Información recopilada](bitácora/semana_7/3_informacion_recopilada.md) · [Implicancias para el proyecto](bitácora/semana_7/4_implicancias_proyecto.md)

## 💡 Propuestas de Solución

| Propuesta | Estado |
| :-- | :-- |
| [Solución 1: Pesaje manual en el retiro con registro QR](bitácora/semana_10/propuestas_de_solucion/solucion_1/README.md) | ❌ Descartada |
| [Solución 2: Contenedores con sensor de conteo](bitácora/semana_10/propuestas_de_solucion/solucion_2/README.md) | ❌ Descartada |
| [Solución 3: Contenedores con pesaje automático](bitácora/semana_10/propuestas_de_solucion/solucion_3/README.md) | ✅ **Seleccionada** |
| [Pitch de 1 minuto](bitácora/semana_10/propuestas_de_solucion/pitch/pitch_1_minuto.md) · [Pitch de 3 minutos](bitácora/semana_10/propuestas_de_solucion/pitch/pitch_3_minutos.md) · [Guion visual](bitácora/semana_10/propuestas_de_solucion/pitch/guion_visual.md) | ✅ Preparados |

➡️ [Comparación de las tres propuestas y decisión](bitácora/semana_10/propuestas_de_solucion/README.md) · [Sistema de pesaje IoT de la solución 3](bitácora/semana_11/8_sistema_pesaje_iot.md)

## 🛠️ Producto Mínimo Viable (MVP)

> **Objetivo:** que el contenedor mida el peso y envíe cada lectura por Wi-Fi a la plataforma, donde aparece en la pantalla **Dispositivos**. El operador registra el pesaje (bruto y tara) y ese dato queda trazable en lotes e indicadores.

| Parte | Tecnología | Responsable | Estado |
| :-- | :-- | :-- | :-- |
| [MVP del Software](mvp/software/README.md) | Plataforma web Next.js + PostgreSQL (Supabase) | Carlos Concha | 🟢 Plataforma publicada en [hub-circular.vercel.app](https://hub-circular.vercel.app): pesajes, lotes, trazabilidad, indicadores y recepción de lecturas IoT (migraciones hasta 0013). Probada con datos DEMO y mostrada en la [Feria Capstone](bitácora/semana_17/README.md) |
| [MVP del Hardware](mvp/hardware/README.md) | Celda de carga + HX711 + ESP32 | Vicente Lizama | 🟡 Contenedor de demostración armado; el ESP32 real envía lecturas a la plataforma; **falta una celda de 4 cables y calibrar la balanza** ([semana 17](bitácora/semana_17/6_pruebas_avances.md)) |

➡️ [Contrato entre hardware y software (API de lecturas)](mvp/software/3_api_datos.md) · [Conexiones](mvp/hardware/3_conexiones.md) · Validación: [software](mvp/software/7_validacion.md) / [hardware](mvp/hardware/7_validacion.md)

## 👥 Equipo

| Integrante | Rol |
| :-- | :-- |
| Débora Cáceres | 🧭 Líder / Project Manager |
| Fernanda López | 🔎 Investigación y Metodología |
| Vicente Lizama | 🎨 Diseño UX / Prototipado |
| Carlos Concha | 💻 Desarrollo y Analítica de Datos |

## 📓 Bitácora

| Semana | Entrada | Secciones |
| :-- | :-- | :-- |
| 2 | [Contrato de equipo y minuta de 1° reunión](bitácora/semana_2/README.md) | [Información general](bitácora/semana_2/1_informacion_general.md) · [Fotografía](bitácora/semana_2/2_fotografia_equipo.md) · [Identidad](bitácora/semana_2/3_identidad_equipo.md) · [Desafío](bitácora/semana_2/4_definicion_desafio.md) · [Valores](bitácora/semana_2/5_valores_equipo.md) · [Normas](bitácora/semana_2/6_normas_trabajo.md) · [Compromisos SMART](bitácora/semana_2/7_compromisos_smart.md) · [Contrato](bitácora/semana_2/8_contrato_equipo.md) |
| 3 | [Fase de comprensión y empatía](bitácora/semana_3/README.md) | [Fotografía](bitácora/semana_3/0_fotografia_equipo.md) · [Mapa conceptual](bitácora/semana_3/1_mapa_conceptual.md) · [Saber vs. necesitar saber](bitácora/semana_3/2_saber_vs_necesitar_saber.md) · [Preguntas de investigación](bitácora/semana_3/3_preguntas_investigacion.md) · [Mapa de empatía](bitácora/semana_3/4_mapa_empatia.md) · [Supuestos prioritarios](bitácora/semana_3/5_supuestos_prioritarios.md) |
| 4 | [Ficha de diagnóstico: ¿dónde estamos?](bitácora/semana_4/README.md) | [Fotografía](bitácora/semana_4/0_fotografia_equipo.md) · [¿Qué está ocurriendo?](bitácora/semana_4/1_que_esta_ocurriendo.md) · [¿A quién le ocurre?](bitácora/semana_4/2_a_quien_le_ocurre.md) · [¿Por qué importa?](bitácora/semana_4/3_por_que_importa.md) · [¿Qué sabemos?](bitácora/semana_4/4_que_sabemos.md) · [¿Qué creemos?](bitácora/semana_4/5_que_creemos.md) · [¿Qué necesitamos averiguar?](bitácora/semana_4/6_que_necesitan_averiguar.md) |
| 5 | [Presentación 1 y autoevaluación](bitácora/semana_5/README.md) | [Resumen](bitácora/semana_5/1_resumen_sesion.md) · [Presentación 1](bitácora/semana_5/2_presentacion_1.md) · [Autoevaluación](bitácora/semana_5/3_autoevaluacion.md) |
| 6 | [Receso de Fiestas Patrias](bitácora/semana_6/README.md) | [Resumen](bitácora/semana_6/1_resumen_semana.md) |
| 7 | [Visita al Hub Providencia](bitácora/semana_7/README.md) | [Resumen](bitácora/semana_7/1_resumen_sesion.md) · [Fotografía](bitácora/semana_7/2_fotografia_equipo.md) · [Información recopilada](bitácora/semana_7/3_informacion_recopilada.md) · [Implicancias](bitácora/semana_7/4_implicancias_proyecto.md) |
| 8 | [Paro nacional](bitácora/semana_8/README.md) | [Resumen](bitácora/semana_8/1_resumen_semana.md) |
| 9 | [Paro de la carrera de Informática](bitácora/semana_9/README.md) | [Resumen](bitácora/semana_9/1_resumen_semana.md) · [Impacto](bitácora/semana_9/2_impacto_proyecto.md) |
| 10 | [Paro de Informática y propuestas de solución](bitácora/semana_10/README.md) | [Resumen](bitácora/semana_10/1_resumen_semana.md) · [Impacto](bitácora/semana_10/2_impacto_proyecto.md) · [Feedback de la profesora](bitácora/semana_10/3_feedback_profesora.md) · [Propuestas de solución](bitácora/semana_10/4_propuestas_solucion.md) |
| 11 | [Ficha de observación y sistema de pesaje](bitácora/semana_11/README.md) | [Resumen](bitácora/semana_11/1_resumen_sesion.md) · [Fotografía](bitácora/semana_11/2_fotografia_equipo.md) · [Ficha de observación](bitácora/semana_11/3_ficha_observacion.md) · [Registro individual](bitácora/semana_11/4_registro_individual.md) · [Observación grupal](bitácora/semana_11/5_observacion_grupal.md) · [Síntesis del equipo](bitácora/semana_11/6_sintesis_equipo.md) · [Conexión con el proyecto](bitácora/semana_11/7_conexion_proyecto.md) · [Sistema de pesaje IoT](bitácora/semana_11/8_sistema_pesaje_iot.md) · [Lista de materiales](bitácora/semana_11/9_lista_materiales.md) |
| 12 | [Sin clases y práctica del pitch](bitácora/semana_12/README.md) | [Resumen](bitácora/semana_12/1_resumen_semana.md) · [Práctica del pitch](bitácora/semana_12/2_practica_pitch.md) |
| 13 | [Desafío del marshmallow y presentación del pitch](bitácora/semana_13/README.md) | [Resumen](bitácora/semana_13/1_resumen_sesion.md) · [Fotografía](bitácora/semana_13/2_fotografia_equipo.md) · [Retroalimentación de informes](bitácora/semana_13/3_retroalimentacion_informes.md) · [Calendario Unidad 3](bitácora/semana_13/4_calendario_unidad3.md) · [Desafío del marshmallow](bitácora/semana_13/5_desafio_marshmallow.md) · [Reflexión del equipo](bitácora/semana_13/6_reflexion_equipo.md) · [Conexión con el proyecto](bitácora/semana_13/7_conexion_proyecto.md) · [Presentación del pitch](bitácora/semana_13/8_presentacion_pitch.md) · [Actividad en grupo](bitácora/semana_13/9_actividad_grupo.md) |
| 14 | [Camino a la feria y Egg Drop Challenge](bitácora/semana_14/README.md) | [Resumen](bitácora/semana_14/1_resumen_sesion.md) · [Fotografía](bitácora/semana_14/2_fotografia_equipo.md) · [Anuncios: feria, informe y cierre](bitácora/semana_14/3_anuncios_feria.md) · [Avance del equipo](bitácora/semana_14/4_avance_equipo.md) · [Materiales faltantes](bitácora/semana_14/5_materiales_faltantes.md) · [Egg Drop Challenge](bitácora/semana_14/6_egg_drop_challenge.md) · [Registro de evidencia](bitácora/semana_14/7_registro_evidencia.md) · [Reflexión del equipo](bitácora/semana_14/8_reflexion_equipo.md) · [Conexión con el proyecto](bitácora/semana_14/9_conexion_proyecto.md) · [Pitch de la feria](bitácora/semana_14/10_pitch_feria.md) |
| 15 | [Segundo avance y tutorías por equipo](bitácora/semana_15/README.md) | [Resumen](bitácora/semana_15/1_resumen_sesion.md) · [Fotografía](bitácora/semana_15/2_fotografia_equipo.md) · [Avance del equipo](bitácora/semana_15/3_avance_equipo.md) · [Protocolo, datos y fallas](bitácora/semana_15/4_protocolo_datos_fallas.md) · [Plan del tercer avance](bitácora/semana_15/5_plan_tercer_avance.md) · [Roles y stand](bitácora/semana_15/6_roles_stand_feria.md) · [Reflexión del equipo](bitácora/semana_15/7_reflexion_equipo.md) |
| 16 | [Tercer avance y prototipo montado](bitácora/semana_16/README.md) | [Resumen](bitácora/semana_16/1_resumen_sesion.md) · [Fotografía](bitácora/semana_16/2_fotografia_equipo.md) · [Avance del equipo](bitácora/semana_16/3_avance_equipo.md) · [Pruebas, datos y fallas](bitácora/semana_16/4_pruebas_datos_fallas.md) · [Estado del plan](bitácora/semana_16/5_estado_plan.md) · [Regla de confirmación](bitácora/semana_16/6_regla_confirmacion.md) · [Plan hacia la feria](bitácora/semana_16/7_plan_feria.md) |
| 17 | [Feria Capstone](bitácora/semana_17/README.md) | [Resumen](bitácora/semana_17/1_resumen_sesion.md) · [Fotografía](bitácora/semana_17/2_fotografia_equipo.md) · [Pitch de la feria](bitácora/semana_17/3_pitch_feria.md) · [Stand y demostración](bitácora/semana_17/4_stand_demostracion.md) · [Comentarios recibidos](bitácora/semana_17/5_comentarios_recibidos.md) · [Pruebas y avances](bitácora/semana_17/6_pruebas_avances.md) · [Estado del plan](bitácora/semana_17/7_estado_plan.md) · [Lecciones y próximos pasos](bitácora/semana_17/8_lecciones_proximos_pasos.md) |

## 🗂️ Estructura del Repositorio

```
mvp/
  README.md         ← objetivo del MVP y relación hardware–software
  software/         ← MVP del software (API, reglas, dashboard, pruebas)
    app/            ← código de la plataforma web (Next.js)
  hardware/         ← MVP del hardware (conexiones, firmware, montaje, calibración)
bitácora/
  semana_N/
    README.md         ← índice de la semana: datos generales y enlaces a cada sección
    1_<sección>.md    ← un archivo por cada título de la bitácora
    ...
    assets/           ← fotografías, diagramas y material de apoyo
  semana_10/
    propuestas_de_solucion/
      README.md       ← comparación de las propuestas y decisión
      solucion_1/     ← pesaje manual con registro QR
      solucion_2/     ← contenedores con sensor de conteo
      solucion_3/     ← contenedores con pesaje automático (seleccionada)
      pitch/          ← pitch de 1 y 3 minutos y guion visual
```
