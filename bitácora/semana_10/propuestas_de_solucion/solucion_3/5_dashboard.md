# 5. Dashboard

> **Nota (30 de noviembre de 2026):** esta es la propuesta original de la semana 10 y se conserva como registro histórico. En la [plataforma publicada](https://hub-circular.vercel.app) el sensor envía lecturas **informativas** (pantalla Dispositivos) que no crean registros por sí solas: cada ingreso se registra con un **pesaje** (bruto y tara) en Registro y los retiros como **movimientos** (despacho, traslado, reutilización, rechazo o ajuste). El Tablero real muestra Reciclable captado, Despachado a gestor, Valorización confirmada, Reutilizado, Rechazado, Inventario al cierre y Cobertura de medición, con exportación a Excel o CSV. El llenado se ve en Inicio y Contenedores, pero no hay avisos de retiro ni peso promedio por bolsa. Ver la [regla vigente](../../../semana_16/6_regla_confirmacion.md).

Página HTML a la que acceden las personas del Hub, con:

* **Ingreso diario:** kilos ingresados por día en cada contenedor y por tipo de material.
* **Ingreso final:** total acumulado en cada retiro, entregado al gestor.
* **Volumen:** porcentaje de llenado de cada contenedor y aviso cuando necesita retiro.
* **Peso promedio por bolsa** y relación entre peso y volumen.
* **Tendencias:** comparación entre días, semanas y meses.
* **Historial** de registros y retiros.

---

[← Volver al índice de la solución 3](README.md)
