# 6. Simulador y Plan B

**Estado:** ✅ construido (S10). Detalle técnico en [`app/docs/09-simulador-iot.md`](app/docs/09-simulador-iot.md).

## 6.1 Para qué sirve el simulador

1. **Desarrollar sin esperar el hardware:** permite probar la recepción de lecturas antes de que la balanza esté calibrada.
2. **Probar los casos difíciles:** duplicados, mensajes alterados, datos fuera de rango, credenciales inválidas o revocadas.
3. **Plan B en la feria:** si el sensor falla, la pantalla Dispositivos sigue mostrando lecturas, con la etiqueta DEMO.

## 6.2 Escenarios

| Escenario | Resultado esperado |
| :-- | :-- |
| `vacio` | Lecturas visibles; ninguna captación creada. |
| `deposito` | Lecturas 0 → 1500 → 1498 g visibles; no suma captación (requiere un pesaje registrado). |
| `estable_repetido` | Se guardan las lecturas, pero no se suma captación: 30 × 1,5 kg no son 45 kg captados. |
| `retiro_parcial` | Cambio visible (1500 → 500 g); el retiro lo registra un operador como movimiento. |
| `duplicado` | Se guarda una sola lectura; el reintento responde `duplicate: true`. |
| `alterado` | Conflicto 409: mismo `messageId` con contenido distinto. |
| `sensor_invalido` | Se registra `sensor_error` con valores vacíos; no se inventa un cero. |
| `fuera_de_rango` | Rechazo 400 (`weightGrams` = 2.000.000, sobre el máximo); no se guarda nada. |
| `token_invalido` | Rechazo 401: la credencial no corresponde a ningún dispositivo. |
| `token_revocado` | Rechazo 403 (o 401 si la credencial fue rotada). |
| `sin_conexion` | Envía una lectura y se detiene; tras la tolerancia del dispositivo, Dispositivos lo muestra como "Dato desactualizado". |

Uso (desde `app/`, con la credencial de un dispositivo **DEMO** en `IOT_DEVICE_TOKEN`):

```
npm run iot:simulate -- --list
npm run iot:simulate -- --scenario=deposito
npm run iot:simulate -- --scenario=todos
```

Por defecto envía a `http://localhost:3000`. Para otra dirección se usa `IOT_BASE_URL` y la opción `--allow-remote`, solo contra un entorno con dispositivos DEMO. El servidor rechaza las lecturas del simulador en dispositivos reales.

## 6.2 bis Historial simulado para la vista Acumulación (30-11)

`npm run iot:history` genera lecturas **simuladas DEMO**, una cada 10 minutos, de los últimos 28 días **hasta ayer**. Lo hace en el dispositivo «HUB-SIM-HISTORIAL», que se crea **revocado** (nadie puede enviar con él y no aparece en Registro), sobre `DEMO-Z01-EST01-PET`.
* El modelo es inventado, no son mediciones: actividad de lunes a viernes de 8 a 21 h, con picos a media mañana, al almuerzo y al final de la tarde; sábado bajo y domingo casi nulo; vaciado a las 19:40 los días hábiles.
* Las lecturas llevan firmware `sim-historial-1`. La carga es repetible sin duplicar, y no crea pesajes ni lotes.
* Por defecto solo muestra qué cargaría. `--apply` carga en la base local; en Supabase exige además `CONFIRM_REMOTE_SEED=<host>` y la aprobación del equipo. Otras opciones: `--days=N` y `--container=CÓDIGO` (debe ser DEMO).

## 6.3 Plan B en la feria

| Falla | Plan B |
| :-- | :-- |
| La red Wi-Fi propia no funciona | Segundo hotspot (otro celular) con el mismo nombre de red y la misma contraseña. |
| No hay internet para llegar a Vercel y Supabase | Plataforma y PostgreSQL local en el notebook, con los mismos datos de la demo. |
| El sensor falla | Se usa el simulador con un dispositivo DEMO. Todo se muestra con la etiqueta **DEMO**. |
| Falla todo el equipo | Video fechado de una prueba real, presentado como video, en un segundo notebook. |

> Un plan B no debe presentar como real lo que solo fue simulado. Por eso el origen se toma del contenedor del dispositivo y la plataforma marca como DEMO todo lo que no es real.

---

[← Volver al índice del MVP del software](README.md)
