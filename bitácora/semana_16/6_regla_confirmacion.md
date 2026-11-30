# 6. Regla de Confirmación de los Ingresos

La semana 15 dejó abierta una pregunta: ¿un ingreso detectado por el sensor cuenta solo, o lo confirma un operador? La plataforma construida ya la responde.

## 6.1 Qué hace hoy la plataforma

* Las lecturas del sensor son **datos informativos**. Se guardan y se muestran en **Dispositivos** (peso del sensor, distancia y llenado estimado) y, en Inicio y Contenedores, como estado del sensor y llenado, pero **no suman captación ni crean lotes**.
* La captación cambia **solo cuando una persona confirma un pesaje en Registro** (bruto, tara y neto). Ese pesaje crea el lote y entra en los indicadores.

Así lo indica la propia pantalla Dispositivos: *"Las lecturas de los sensores son datos informativos: no suman captación ni crean lotes. La captación cambia solo cuando una persona confirma un pesaje en Registro."*

## 6.2 Por qué

Una variación de peso no siempre es una bolsa nueva: alguien puede apoyarse en el contenedor o sacar algo. Si los indicadores sumaran cada variación, podrían contar dos veces la misma masa o registrar ruido.

## 6.3 Qué cambia para la feria

* **En la demo:** al depositar una bolsa en el mini basurero, al recargar **Dispositivos** aparece la lectura del sensor: el peso total sobre la balanza, el llenado y el estado «En línea». Luego, el operador registra el pesaje en **Registro**. Ese pesaje suma a «Reciclable captado» en Inicio y en el Tablero, y su lote aparece en **Lotes**.
* **En el pitch:** no decir que la bolsa "se registra sola" ni que "nadie escribe nada". El mensaje correcto es que **el sensor mide y muestra el estado del contenedor, y la persona registra el pesaje**, para que los indicadores sean confiables.

---

[← Volver al índice de la semana 16](README.md)
