# 4. Firmware del ESP32

**Código:** [`firmware/`](firmware/) · **Estado (30-11-2026):** la versión 1.0.0 envió lecturas aceptadas (HTTP 202) desde el ESP32 real. La versión **1.1.0** agregó la tara al encender y a pedido, y el seguimiento de cero. La **1.2.0** agrega el registro periódico cada 10 minutos. Ambas **compilan**, pero **todavía no se han probado en el ESP32**.  
**Entorno:** Arduino IDE, placa «ESP32 Dev Module» (núcleo esp32 de Espressif 3.x), C/C++.  
**Bibliotecas:** «HX711 Arduino Library» (Bogdan Necula), que se instala desde el Gestor de bibliotecas. `WiFi`, `WiFiClientSecure`, `HTTPClient` y `Preferences` vienen incluidas en el núcleo ESP32.

## 4.1 Ciclo principal

```
cada 500 ms:
  1. Leer el peso (promedio de 10 lecturas del HX711)
  2. Guardar en una ventana de las últimas 4 lecturas (2 s)
  3. ¿Estable? (máx − mín de la ventana < 20 g)
  4. ¿Cambió ≥ 50 g respecto al último peso enviado (y está estable)
     o pasaron 10 min desde el último envío (registro periódico; si la balanza se mueve, espera hasta 30 s a que se estabilice)?
       └─ sí → enviar la lectura
```

| Parámetro | Valor inicial | Relación con el software |
| :-- | :-- | :-- |
| Ventana de estabilidad | 4 lecturas (2 s), variación < 20 g | Evita enviar el movimiento al depositar la bolsa. |
| Cambio mínimo para enviar | 50 g | Umbral de ruido. |
| Registro periódico (latido) | **10 min** (desde la 1.2.0; antes 30 s) | Alimenta la vista **Acumulación** (por hora y por día). En **Dispositivos** el sensor pasa a «Dato desactualizado» si no hay contacto en 15 min (tolerancia por defecto), así que 10 min alcanza. |

Si el HX711 no responde, se envía `quality: "sensor_error"` sin peso. Si la balanza no está calibrada, se envía `quality: "uncalibrated"`.

Los valores son **provisionales**: se ajustan con la prueba de ruido de la [calibración](6_calibracion.md).

### Tara y seguimiento de cero (versión 1.1.0)

| Función | Cómo actúa | Límite |
| :-- | :-- | :-- |
| **Tara al encender** | Espera la primera ventana estable y la toma como cero. Mientras tanto envía `unstable` sin peso. | Hay que encender con el basurero **vacío**. Si el cero se movió más de 3 kg respecto del guardado, avisa por el Monitor serie. |
| **Tara a pedido** | Botón **BOOT** de la placa (GPIO 0) o la tecla `t` en el Monitor serie. Se aplica en la siguiente ventana estable. | Solo con el basurero vacío: la tara no comprueba que no haya nada encima. |
| **Seguimiento de cero** | Si la lectura está estable entre −300 g y +30 g, el cero se reajusta solo. Cada 30 s informa por el Monitor serie cuánto corrigió (sirve para medir la deriva). | No compensa la deriva **mientras hay un objeto encima**. Los objetos de menos de 30 g se confunden con la deriva y quedan en 0. |

La tara **no reemplaza la calibración**: solo mueve el cero. El factor (cuentas por gramo) sigue saliendo del sketch `calibracion`.

## 4.2 Mensaje enviado

Sigue el contrato de la plataforma ([`docs/04`](../software/app/docs/04-contrato-api-iot.md), v1). Reemplaza al borrador anterior `/api/lecturas`.

```
POST https://<plataforma>/api/iot/v1/readings
Authorization: Bearer <token del dispositivo>

{"schemaVersion":1,"deviceId":"HUB-ESP32-001","messageId":"<UUID>","measuredAt":"2026-11-26T20:30:00Z",
 "weightGrams":7340,"quality":"stable","firmwareVersion":"1.0.0"}
```

* `weightGrams` es el peso en gramos **respecto del último cero (tara)**. Desde la versión 1.1.0, la tara se hace con el basurero vacío, así que es el peso del **contenido**, sin el basurero. **Decisión del equipo (1-12):** el ESP32 envía solo el peso del contenido; reemplaza el acuerdo del 26-11 («peso total»). En Registro, el pesaje con el peso del sensor usa tara 0.
* `messageId` es un UUID aleatorio por lectura. Si el envío falla por red, por `429` o por `5xx`, **se reintenta con el mismo mensaje** (espera de 2 s a 60 s) y el servidor responde `202` con `duplicate: true` sin guardarlo dos veces. Ante otros errores (`401`, `403`, `400`), el mensaje se descarta y el LED parpadea lento.
* `measuredAt` es **obligatorio**: la hora se obtiene por NTP y el ESP32 no envía hasta tenerla. El servidor también registra su propia hora de recepción.
* El contrato es **estricto** (un campo extra se rechaza con `400`): la señal Wi-Fi (`rssiDbm`) no se envía, solo se muestra en el Monitor serie.
* Con `quality: "sensor_error"` (HX711 sin respuesta) el peso va en `null`. Con `uncalibrated`, el peso va en `null`.

## 4.3 Datos que deben sobrevivir a un reinicio

| Dato | Dónde | Por qué |
| :-- | :-- | :-- |
| Factor de calibración (y un cero de referencia) | `Preferences` (espacio `balanza`), lo escribe el sketch `calibracion` | El factor no cambia con la deriva. El cero sí cambia: medimos ≈ 1,2 kg de deriva en 13,6 min (30-11). Por eso, desde la versión 1.1.0, el cero se toma de nuevo al encender (tara) y el guardado solo sirve para avisar si la tara inicial lo movió mucho. |

Ya no hace falta guardar un contador de secuencia: cada lectura usa un UUID aleatorio generado por el hardware del ESP32.

## 4.4 Configuración

Copiar `config.example.h` como `config.h` (que **no se sube a GitHub**) y completar:

```cpp
#define WIFI_SSID       "HubCircular-Demo"
#define WIFI_PASS       "********"
#define SERVER_BASE_URL "https://hub-circular.vercel.app"  // pruebas locales: http://<IP-del-notebook>:3000
#define DEVICE_ID       "HUB-ESP32-001"
#define DEVICE_TOKEN    "hcd_…"                          // Plataforma → Dispositivos → Crear (solo administrador)
```

* El token identifica **solo a este dispositivo** y solo sirve para enviar lecturas. El ESP32 no tiene credenciales de la base de datos. El token no se imprime por Serial.
* Con `https://` el certificado del servidor **se valida** (raíces en `certificados.h`).
* El ESP32 solo se conecta a redes de **2,4 GHz**: el hotspot debe configurarse en esa banda.
* Si se pierde el Wi-Fi, el ESP32 intenta reconectarse cada 5 s sin detener la lectura de la balanza.
* `USAR_BALANZA` en 0 permite probar el envío sin la balanza conectada (las lecturas salen como «Sin calibrar»).

**LED integrado:** parpadeo rápido = sin Wi-Fi · fijo = conectado · apagado breve = lectura enviada · parpadeo lento = el servidor rechazó la lectura (revisar el Monitor serie).

## 4.5 Organización del código

```
firmware/
  hubcircular_esp32/
    hubcircular_esp32.ino   ← setup() y loop(): estabilidad, latido, reintentos, LED
    peso.h / peso.cpp       ← HX711, promedio, estabilidad, factor guardado, tara y seguimiento de cero
    red.h / red.cpp         ← Wi-Fi, NTP, UUID y envío HTTPS
    certificados.h          ← raíces TLS (Vercel: GTS Root R1 y Let's Encrypt ISRG Root X1)
    config.example.h        ← plantilla de configuración
  calibracion/
    calibracion.ino         ← comandos por Monitor serie: r, z, c <gramos>, g, p, b
```

## 4.6 Primera prueba (orden sugerido)

1. Cargar `calibracion` → `r` (las lecturas crudas deben cambiar al presionar la celda) → `z` → `c <gramos>` → `p` para verificar → `g` para guardar.
2. Crear el dispositivo en la plataforma: **Dispositivos → Crear** (administrador), con código `HUB-ESP32-001` y el contenedor donde va la balanza. El dispositivo hereda el origen de ese contenedor. Hoy la plataforma no tiene pantalla para crear contenedores (el catálogo viene de datos semilla DEMO), así que hay que **verificar en Supabase si existe un contenedor real**; si solo hay DEMO, la demo se presenta como DEMO. El token se muestra **una sola vez**: cópielo al `config.h`.
3. Completar `config.h` y cargar `hubcircular_esp32`. En el Monitor serie (115200) debe aparecer `[red] conectada` y luego `[envio] OK 202`.
4. Abrir **Dispositivos** en la plataforma: el dispositivo debe estar «En línea» y la última lectura debe cambiar al cargar la plataforma. El estado del sensor también aparece en **Inicio** y **Contenedores**.

---

[← Volver al índice del MVP del hardware](README.md)
