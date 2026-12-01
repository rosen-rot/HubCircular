# 2. Arquitectura y Red

## 2.1 Componentes

| Componente | Tecnología | Función |
| :-- | :-- | :-- |
| Aplicación web | **Next.js** (App Router) + **TypeScript** | Interfaz y servidor en un solo proyecto: páginas, API y reglas. |
| Interfaz | Tailwind CSS, componentes accesibles e íconos `lucide-react` | Menú lateral, pantallas adaptadas a celular. |
| Validación | `zod` | Rechaza datos incompletos o con valores imposibles. |
| Base de datos | **PostgreSQL** en **Supabase** (o local para pruebas) | Usuarios, contenedores, pesajes, lotes, movimientos y lecturas. Migraciones SQL versionadas en `app/db/migrations/`. |
| Autenticación | Sesión propia o Supabase Auth | Roles de administrador, operador y lector. |
| Exportación | `write-excel-file` | Descarga en Excel o CSV. |
| Simulador | Script Node/TypeScript (`app/scripts/iot-simulator.ts`) | Envía lecturas falsas por la misma API que el ESP32, solo a dispositivos DEMO. |
| Despliegue | **Vercel** (región São Paulo, `gru1`, junto a Supabase `sa-east-1`) | Publica la plataforma en https://hub-circular.vercel.app. |
| Pruebas | **Vitest** (unitarias e integración) y **Playwright** (de punta a punta, con revisión de accesibilidad) | Verifican reglas, permisos y pantallas. |

```
ESP32 (Wi-Fi 2,4 GHz, hotspot) ──HTTPS POST /api/iot/v1/readings──┐
                                                                   ▼
Navegador (operador, stand) ────── HTTPS ──────▶ Vercel: Next.js (hub-circular.vercel.app)
                                                 ├─ API (lecturas, pesajes, exportación)
Simulador (npm run iot:simulate, solo DEMO) ───▶ └─ Pantallas (Inicio, Registro, Dispositivos…)
                                                           │
                                                           ▼
                                                 PostgreSQL en Supabase (sa-east-1)

Plan B sin internet: Next.js + PostgreSQL local en el notebook (http://<IP>:3000).
```

**Límite de seguridad:** el ESP32 **nunca** se conecta directamente a la base de datos. Solo conoce su propia clave de dispositivo, que únicamente sirve para enviar lecturas.

## 2.2 Organización del código

El código está en [`app/`](app/README.md), organizado por módulos de dominio:

```
app/
  db/migrations/        ← SQL versionado (0001 a 0012)
  db/seed/              ← datos DEMO
  src/app/              ← pantallas y rutas de la API
  src/modules/
    identity/ users/    ← sesión, roles, permisos y gestión de usuarios
    catalog/            ← zonas, materiales y contenedores
    weighing/           ← pesajes y lotes
    inventory/          ← saldos
    movements/          ← trazabilidad: movimientos y destinos
    indicators/ inicio/ ← tablero, cobertura y descarga de datos
    opportunities/      ← reglas de oportunidades de mejora
    devices/            ← dispositivos y lecturas del ESP32
  tests/{unit,integration,e2e}/
  scripts/              ← migraciones, respaldos, diagnóstico de la base y simulador IoT
```

## 2.3 Red en la feria: mostrar que los datos llegan por Wi-Fi

| Punto | Decisión |
| :-- | :-- |
| **Red** | **Red propia en 2,4 GHz** (hotspot de un celular), no la del campus. El ESP32 no se conecta a redes de 5 GHz y las redes institucionales suelen tener portal de inicio de sesión. |
| **Servidor** | La plataforma publicada en Vercel. El firmware apunta a `https://hub-circular.vercel.app` y valida el certificado (ver [firmware](../hardware/4_firmware.md)). |
| **Base de datos** | Supabase, a la que llega Vercel. El hotspot solo necesita dar internet al ESP32 y al notebook del stand. |
| **Plan B sin internet** | Notebook con `npm run build` y `npm run start -- -H 0.0.0.0 -p 3000`, PostgreSQL local (`app/scripts/windows/postgres-local.ps1`) y el ESP32 apuntando a `http://<IP del notebook>:3000` (puerto 3000 permitido en el firewall de Windows). |
| **Hacer visible el Wi-Fi** | La pantalla **Dispositivos** muestra el estado (**En línea**, **Dato desactualizado** tras los minutos de tolerancia del dispositivo, 15 por defecto, **Sin datos aún** o **Revocado**), el último contacto ("hace 2 min") y las últimas lecturas. Se actualiza al recargar la página. La señal Wi-Fi (RSSI) no se envía: se ve solo en el Monitor serie. |
| **Registro periódico (latido)** | Desde el firmware 1.2.0, el ESP32 envía una lectura cada 10 min aunque no cambie el peso (antes, cada 30 s). Mantiene al día el último contacto, que pasa a «Dato desactualizado» a los 15 min, y alimenta la vista **Acumulación**. |

---

[← Volver al índice del MVP del software](README.md)
