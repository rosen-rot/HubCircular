# 6. Ventajas y Limitaciones

> **Nota (30 de noviembre de 2026):** esta es la propuesta original de la semana 10 y se conserva como registro histórico. En la [plataforma publicada](https://hub-circular.vercel.app) el sensor envía lecturas **informativas** (pantalla Dispositivos) que no crean registros por sí solas: cada ingreso se registra con un **pesaje** (bruto y tara) en Registro y los retiros como **movimientos** (despacho, traslado, reutilización, rechazo o ajuste). El registro no es automático: el sensor informa y una persona registra el pesaje, para no contar ruido ni dos veces la misma masa. Ver la [regla vigente](../../../semana_16/6_regla_confirmacion.md).

## Ventajas

* **Medición exacta** en kilos, que es la unidad necesaria para cuantificar lo recuperado.
* Considera **peso y volumen**, lo que permite planificar los retiros.
* Registro **automático y continuo**: no depende de que alguien recuerde pesar.
* Permite analizar el **ingreso diario** y el **ingreso final**.
* Integra hardware, software y comunicación IoT, en línea con un proyecto de Ingeniería Informática.

## Limitaciones

* Requiere **construir y calibrar** la balanza, y validar su precisión antes del piloto.
* Necesita una **estructura mecánica** firme y alimentación eléctrica en cada contenedor.
* Depende de la **conexión Wi-Fi** del Hub.
* Si se necesitan datos confiables desde el primer día, conviene mantener una **balanza comercial como referencia**.

---

[← Volver al índice de la solución 3](README.md)
