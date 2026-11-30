# 6. Roles y Stand para la Feria (3 de diciembre)

> **Actualizado (30 nov):** se ajustó la terminología a la plataforma publicada. No existe un "panel en vivo": las lecturas del sensor se ven en **Dispositivos** (al recargar la página) y en la tarjeta de sensores de **Inicio**, y los indicadores en el **Tablero**. Las lecturas son informativas: la captación la registra una persona en Registro ([semana 16](../semana_16/6_regla_confirmacion.md)). La etiqueta de los datos de prueba es **DEMO**, no SIMULADO.

## 6.1 Roles

El curso pide **3 integrantes en el stand y 2 en el pitch**. HubCircular tiene **4 integrantes**, así que el stand se atenderá con 2 personas y quienes den el pitch se sumarán al stand al terminar.

| Rol | Integrantes | Qué hace |
| :-- | :-- | :-- |
| **Pitch de 5 minutos** | Fernanda López y Vicente Lizama | Fernanda abre, presenta la evidencia y cierra. Vicente explica cómo funciona y conduce la demostración ([guion](../semana_14/10_pitch_feria.md)). |
| **Stand: software** | Carlos Concha | Explica la plataforma: Dispositivos, Registro con QR, Lotes y los indicadores. |
| **Stand: proyecto y evidencia** | Débora Cáceres | Explica el problema, la metodología y los resultados de las pruebas. |

Como todos deben poder explicar la solución, cada integrante ensayará la visita al stand completa (problema, demo y evidencia) antes de la feria.

## 6.2 El stand

| Elemento | Qué mostrará |
| :-- | :-- |
| **Prototipo** | El contenedor con la balanza, para que los visitantes depositen una bolsa. |
| **Pantalla con la plataforma** | Dispositivos y la tarjeta de sensores de Inicio (estado, peso del sensor y llenado), Registro y el Tablero de indicadores. |
| **Evidencia** | Resultados de las pruebas: precisión de la balanza, tiempo de llegada de la lectura a la plataforma y sus limitaciones. |
| **Señalética** | Nombre del proyecto, el problema en una frase y un esquema de cómo funciona, legible a distancia. |
| **Decoración** | Por definir, con una imagen natural y acorde al reciclaje. |

## 6.3 Plan B

| Si falla… | Plan B | Cómo se presenta |
| :-- | :-- | :-- |
| La red Wi-Fi | Segundo hotspot con el mismo nombre y contraseña, en 2,4 GHz. | Igual que la demo normal. |
| Internet (Supabase) | Base de datos local en el notebook. | Igual que la demo normal. |
| El sensor o la balanza | El simulador envía lecturas por la misma API. | La plataforma muestra **DEMO** (el simulador solo funciona en contenedores DEMO). |
| Todo el equipo | Video fechado de una prueba real, en un segundo notebook. | Se presenta como video, no como demo en vivo. |

---

[← Volver al índice de la semana 15](README.md)
