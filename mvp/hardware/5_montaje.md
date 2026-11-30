# 5. Montaje del Contenedor

![Imagen referencial del contenedor inteligente](assets/prototipo_contenedor.png)

*Imagen referencial generada para visualizar el diseño. **No es una fotografía del prototipo construido**; las fotos reales se agregarán cuando se monte.*

> **Actualización (26 de noviembre de 2026):** para la feria se imprimieron en 3D un **soporte** para la balanza y un **mini basurero de demostración**, y la electrónica ya está montada. Falta calibrar y fotografiar el prototipo ([semana 16](../../bitácora/semana_16/3_avance_equipo.md)).

El diseño considera:

* Contenedor sobre una **plataforma de madera** con la celda de carga entre la base y la plataforma.
* **Caja transparente** al costado con el ESP32, el HX711 y la protoboard, para que los visitantes de la feria vean la electrónica.

Al construirlo hay que corregir un detalle de la imagen:

| Detalle en la imagen | Problema | Corrección |
| :-- | :-- | :-- |
| Soportes metálicos en las esquinas que unen la plataforma con la base | Parte del peso se iría por los soportes y no por la celda, y la medición quedaría por debajo del peso real. | La plataforma debe apoyarse **solo en la celda**. Los soportes laterales, si se usan, deben quedar con holgura y sin tocar la plataforma. |

## 5.1 Sistema de pesaje

```
        ┌──────────────────────┐
        │      Contenedor      │
   ═════╧══════════════════════╧═════   ← plataforma superior
                 ┌──┴──┐
                 │     │ ← separador
   ──────────────┤CELDA├──────────────   (celda de barra, en voladizo)
                 │     │ ← separador
   ═══════════════════════════════════   ← base inferior
```

* La celda de barra se atornilla **por un extremo a la base** y **por el otro a la plataforma**, con separadores que dejen espacio para que se flecte.
* El peso debe pasar **solo por la celda**: la plataforma no debe tocar la base ni ningún otro apoyo.
* Respetar la **flecha** grabada en la celda (indica el sentido de la carga).
* Peso total (contenedor + plataforma + residuos) por debajo de la capacidad de la celda, con margen.
* La electrónica va fija a la base, lejos de donde caen los residuos.

---

[← Volver al índice del MVP del hardware](README.md)
