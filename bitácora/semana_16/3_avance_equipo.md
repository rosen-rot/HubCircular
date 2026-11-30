# 3. Avance del Equipo

## 3.1 ¿Qué hicimos? ¿Cómo vamos?

* **Hardware (Vicente Lizama):**
  * se **montó la electrónica** del prototipo: ESP32, HX711 y celda de carga;
  * se imprimió en 3D el **soporte** de la balanza y un **mini basurero de demostración** para la feria;
  * el firmware del ESP32 ya incluye el envío de lecturas por Wi-Fi a la plataforma ([firmware](../../mvp/hardware/firmware/)).
* **Software (Carlos Concha):**
  * **Iteración 4:** la plataforma recibe lecturas de sensores (`POST /api/iot/v1/readings`). Cada dispositivo tiene su propia credencial. Se agregó la pantalla **Dispositivos** (estado, último contacto, peso del sensor, llenado, calidad de la lectura y las últimas 15 lecturas; se actualiza al recargar la página) y un **simulador** por línea de comandos para la demo;
  * **estado del sensor y llenado:** las pantallas Inicio y Contenedores muestran el último contacto del sensor y el porcentaje de llenado, cuando el contenedor tiene capacidad registrada;
  * **Iteración 5:** pantalla de **oportunidades de mejora** y **guía del operador** en Ayuda.
* **Integración y despliegue (26 de noviembre):** el trabajo de Carlos se juntó con el firmware del ESP32. Las migraciones 0011 y 0012 se aplicaron en Supabase, con respaldo previo. La plataforma quedó **publicada en Vercel**: https://hub-circular.vercel.app

**Estado frente al plan:** el prototipo está **montado y conectado**, pero **la balanza no está calibrada**. Esto falta para que el peso mostrado en la feria sea real (ver [Pruebas, Datos y Fallas](4_pruebas_datos_fallas.md)).

## 3.2 ¿Cómo lo comprobamos?

* **Software:** pruebas automáticas de punta a punta (97 de 97) y simulador contra Supabase (53 de 53). Detalle en [Pruebas, Datos y Fallas](4_pruebas_datos_fallas.md).
* **Hardware:** primeras pruebas con la electrónica montada. La calibración y las pruebas formales H-P1 a H-P5 quedan pendientes.

## 3.3 ¿Quién hará qué en la feria?

Se mantiene lo definido en la [semana 15](../semana_15/6_roles_stand_feria.md):

| Rol | Integrantes |
| :-- | :-- |
| **Pitch de la feria** | Fernanda López y Vicente Lizama |
| **Atención del stand** | Carlos Concha y Débora Cáceres |

---

[← Volver al índice de la semana 16](README.md)
