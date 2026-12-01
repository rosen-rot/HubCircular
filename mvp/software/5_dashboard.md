# 5. Pantallas de la Plataforma

La plataforma está publicada en https://hub-circular.vercel.app (plan B: `http://<IP del notebook>:3000/`) y se usa con usuario y contraseña. Tiene un **menú lateral** que se pliega en el celular y muestra solo las opciones permitidas para cada rol.

## 5.1 Pantallas construidas (al 30 de noviembre)

| Menú | Quién la ve | Contenido |
| :-- | :-- | :-- |
| **Inicio** | Todos | Reciclable captado, pesajes, inventario actual y contenedores activos; medición de hoy, reparto por material, tendencia diaria, últimos pesajes, tarjeta de oportunidades y tarjeta **Sensores de contenedores** (estado y último contacto, sin peso). Selector de datos reales o DEMO. |
| **Registro** ("Nuevo pesaje") | Administrador y operador | Contenedor (se precarga desde el QR con `?container=`), peso bruto y tara en kg, vista previa del neto, fecha opcional, casilla "Contaminación visible" y observaciones. Cada pesaje crea un lote. |
| **Lotes** | Todos | Lotes con saldo y línea de tiempo. Evidencia como referencia de texto (guía, certificado, correo, foto u otro; no se suben archivos). Verificación y corrección (solo administrador). |
| **Movimientos** | Ver: todos. Registrar: administrador y operador | Traslado, despacho, reutilización, rechazo, ajuste (solo administrador) y corrección, con destino y evidencia. |
| **Tablero** ("Tablero de indicadores") | Todos | Reciclable captado, despachado a gestor, valorización confirmada, reutilizado, rechazado, inventario al cierre y cobertura de medición. Incluye cierre contable, captación semanal por material, cobertura por contenedor y movimientos del período, con filtros por fecha, zona, material y origen. Botón de descarga: Excel de 4 hojas o un CSV. |
| **Acumulación** ("Acumulación por hora y día", 30-11) | Todos | Estimación desde las lecturas del sensor: total depositado, hora y día con más depósitos, mapa de calor (día × hora), barras por hora y por día de la semana, y serie diaria. Filtros por período (1, 2, 4 u 8 semanas), contenedor con sensor y origen. No suma a los indicadores. |
| **Oportunidades** ("Oportunidades de mejora") | Todos | Reglas de acumulación prolongada, mediciones omitidas y contaminación frecuente, cada una con su sugerencia. |
| **Historial** | Todos | Todos los pesajes, con detalle de cada uno. |
| **Calendarios** | Administrador y operador | Mediciones esperadas y botón "Confirmar cero". |
| **Contenedores** | Todos | Código, material, estación, zona, tara de referencia y estado del sensor. El catálogo viene de datos semilla; las altas y las imágenes QR quedan para la siguiente iteración. |
| **Dispositivos** | Ver: todos. Administrar: administrador | Ver la sección 5.2. |
| **Destinos** | Administrador | Gestores o lugares a los que se envía el material. |
| **Usuarios** | Administrador | Alta de usuarios y roles. |
| **Ayuda** | Todos | Guía del operador y glosario. |
| **Mi contraseña** | Todos | Solo con autenticación local. |

## 5.2 Pantalla Dispositivos (estado del sensor)

| Bloque | Contenido |
| :-- | :-- |
| **Aviso fijo** | "Las lecturas de los sensores son datos informativos: no suman captación ni crean lotes." |
| **Nuevo dispositivo** (administrador) | Crear un dispositivo asociado a un contenedor y obtener su credencial (se muestra una sola vez). También se puede rotar o revocar la credencial. |
| **Estado** | **En línea**, **Dato desactualizado** (sin lecturas durante más minutos que la tolerancia del dispositivo: 15 por defecto, configurable de 1 a 1440), **Sin datos aún** o **Revocado**. Muestra el último contacto. |
| **Última lectura** | Peso del sensor (peso del contenido, sin el contenedor) y calidad (**Estable**, **Inestable**, **Sin calibrar** o **Error de sensor**). |
| **Últimas lecturas** | Tabla con las últimas 15 lecturas y el conteo de las últimas 24 horas. |

La pantalla **se actualiza al recargar la página**. No tiene botón para confirmar lecturas, ni muestra la señal Wi-Fi (RSSI).

## 5.3 Reglas de presentación

* Pesos en **kg con 3 decimales** (por ejemplo, "3,900 kg"); los datos se guardan en gramos enteros.
* Un dato ausente se muestra como «—», nunca como cero.
* Los datos de prueba llevan la etiqueta **DEMO** y no se mezclan con los reales (en Inicio se elige uno u otro).
* Solo se muestran datos registrados: no se muestran cifras estimadas como CO₂ evitado o valor en pesos.

---

[← Volver al índice del MVP del software](README.md)
