#include "peso.h"
#include <HX711.h>        // Biblioteca "HX711 Arduino Library" (Bogdan Necula / bogde)
#include <Preferences.h>

namespace {
HX711 balanza;
bool calibrada = false;
float factor = 1.0f;   // cuentas por gramo (de `calibracion`; puede ser negativo si A+ y A− están invertidos)
long cero = 0;         // lectura cruda que corresponde a 0 g (se reemplaza con la tara)

constexpr int VENTANA = 4;                      // 4 lecturas × 500 ms ≈ 2 s
constexpr long ESTABLE_MAX_G = 20;              // variación máxima dentro de la ventana
constexpr long RUIDO_NEGATIVO_G = 50;
constexpr long SEGUIMIENTO_MAX_G = 30;          // sobre esto hay algo encima: el cero no se toca
constexpr long SEGUIMIENTO_MIN_G = -300;        // negativos estables = deriva (p. ej. tras retirar un objeto)
constexpr long TARA_AVISO_G = 3000;             // la tara inicial movió mucho el cero: ¿había algo encima?
constexpr unsigned long INFORME_SEGUIMIENTO_MS = 30000;

long ventana[VENTANA];  // lecturas CRUDAS (cuentas)
int llenas = 0;
int pos = 0;

bool taraPendiente = false;
bool taraInicial = true;
long corregidoG = 0;    // corrección acumulada por el seguimiento de cero desde el último informe
unsigned long ultimoInforme = 0;

long aGramos(double crudo) { return lround((crudo - cero) / factor); }
}  // namespace

void pesoIniciar(int pinDt, int pinSck) {
  balanza.begin(pinDt, pinSck);
  Preferences prefs;
  prefs.begin("balanza", true);
  calibrada = prefs.getBool("calibrada", false);
  factor = prefs.getFloat("factor", 1.0f);
  cero = prefs.getLong("cero", 0);
  prefs.end();
  if (factor == 0.0f) calibrada = false;
  Serial.printf("[peso] calibrada=%s factor=%.4f cero guardado=%ld\n", calibrada ? "si" : "no", factor, cero);
  if (calibrada) {
    taraPendiente = true;
    Serial.println("[peso] tara inicial: mantenga el basurero VACÍO y sin tocar hasta que se aplique.");
  }
}

bool pesoCalibrada() { return calibrada; }
bool pesoTarando() { return taraPendiente; }

void pesoPedirTara() {
  if (!calibrada) {
    Serial.println("[peso] no se puede tarar: la balanza no está calibrada.");
    return;
  }
  taraPendiente = true;
  Serial.println("[peso] tara solicitada: se aplicará cuando la lectura esté estable (basurero VACÍO, sin tocar).");
}

LecturaPeso pesoLeer() {
  if (!balanza.wait_ready_timeout(1000)) {
    llenas = 0;
    return {EstadoPeso::Error, 0};
  }
  long crudo = balanza.read_average(10);
  if (!calibrada) return {EstadoPeso::SinCalibrar, 0};

  ventana[pos] = crudo;
  pos = (pos + 1) % VENTANA;
  if (llenas < VENTANA) llenas++;

  long g = aGramos(crudo);
  // Pequeños negativos son ruido alrededor de cero; negativos grandes indican un problema (o alguien levantando la plataforma).
  if (g < 0 && g > -RUIDO_NEGATIVO_G) g = 0;
  // Mientras la tara está pendiente no se informa peso (el cero todavía no es válido).
  const long gInestable = taraPendiente ? -1 : g;

  if (llenas < VENTANA) return {EstadoPeso::Moviendose, gInestable};

  long mn = ventana[0], mx = ventana[0];
  double suma = 0;
  for (int i = 0; i < VENTANA; i++) {
    mn = min(mn, ventana[i]);
    mx = max(mx, ventana[i]);
    suma += ventana[i];
  }
  if ((mx - mn) / fabsf(factor) >= ESTABLE_MAX_G) return {EstadoPeso::Moviendose, gInestable};
  const double media = suma / VENTANA;  // valor estable = promedio de la ventana

  // --- Tara (al encender o a pedido) -----------------------------------------------------------
  if (taraPendiente) {
    long movidoG = aGramos(media);  // diferencia respecto del cero anterior
    cero = lround(media);
    taraPendiente = false;
    Serial.printf("[peso] tara aplicada: cero=%ld (el cero se movió %+ld g)\n", cero, movidoG);
    if (taraInicial && labs(movidoG) > TARA_AVISO_G) {
      Serial.println("[peso] AVISO: la tara inicial movió mucho el cero. Si había algo encima al encender, retírelo y");
      Serial.println("       presione BOOT (o envíe 't' por el Monitor serie) para tarar de nuevo.");
    }
    taraInicial = false;
    corregidoG = 0;
    ultimoInforme = millis();
    return {EstadoPeso::Estable, 0};
  }

  long gm = aGramos(media);

  // --- Seguimiento de cero (solo con la balanza vacía y estable) --------------------------------
  if (gm != 0 && gm < SEGUIMIENTO_MAX_G && gm > SEGUIMIENTO_MIN_G) {
    corregidoG += gm;
    cero = lround(media);
    gm = 0;
  }
  if (millis() - ultimoInforme >= INFORME_SEGUIMIENTO_MS) {
    if (corregidoG != 0) {
      Serial.printf("[peso] seguimiento de cero: corrigió %+ld g en los últimos %lu s\n", corregidoG,
                    (millis() - ultimoInforme) / 1000);
    }
    corregidoG = 0;
    ultimoInforme = millis();
  }

  if (gm < 0) return {EstadoPeso::Moviendose, gm};  // negativo grande y estable: no es un depósito
  return {EstadoPeso::Estable, gm};
}
