#pragma once
#include <Arduino.h>

// Balanza: HX711 + celda de carga.
// · FACTOR (cuentas por gramo): lo mide y guarda el sketch `calibracion` (Preferences, espacio "balanza").
// · CERO: se toma al encender (TARA con el basurero VACÍO) y cada vez que se pide con pesoPedirTara().
//   El cero guardado por `calibracion` solo se usa como referencia para avisar si la tara inicial movió mucho el cero.
// · SEGUIMIENTO DE CERO: mientras la balanza está vacía y estable (peso entre −300 g y +30 g), el cero se
//   reajusta solo para compensar la deriva lenta. No actúa si hay un objeto de más de 30 g encima.
// Tara ≠ calibración: la tara solo mueve el cero; el factor sigue siendo el de `calibracion`.
// Con la tara hecha sobre el basurero vacío, el peso enviado es el del contenido (no incluye el basurero).

enum class EstadoPeso { Estable, Moviendose, SinCalibrar, Error };

struct LecturaPeso {
  EstadoPeso estado;
  long gramos;  // válido solo si estado es Estable o Moviendose (negativo = no se envía peso)
};

void pesoIniciar(int pinDt, int pinSck);
// Hace una lectura (promedio de 10 muestras) y actualiza la ventana de estabilidad.
LecturaPeso pesoLeer();
bool pesoCalibrada();
// Pide una tara: se aplica en cuanto la lectura esté estable. Debe hacerse con el basurero VACÍO.
void pesoPedirTara();
bool pesoTarando();
