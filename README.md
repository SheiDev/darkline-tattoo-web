# Darkline Ink Gallery

Sitio y panel del estudio Darkline (Bogotá): galería, citas, artistas y pagos con Wompi.

Consulta el [diagrama de arquitectura y despliegue](docs/arquitectura.md).

## Requisitos

- Node.js 20+ (versión probada en esta revisión: 24.16.0)
- [pnpm](https://pnpm.io/) 10.26.2, fijado en `package.json`
- Docker (Postgres local) o una base Postgres propia

## Arranque local

```bash
# 1. Dependencias (workspace: raíz + client)
pnpm install --frozen-lockfile

# 2. Variables de entorno
cp .env.example .env
# Completá DATABASE_URL (usuario y clave propios), ADMIN_PASSWORD y lo que uses (SMTP, Wompi, etc.)

# 3. Base de datos (Docker en el puerto 5434)
pnpm db:start

# 4. Cliente React
pnpm client:build

# 5. Servidor
pnpm start
```

Abrí [http://127.0.0.1:3000](http://127.0.0.1:3000).

## Scripts útiles

| Comando | Qué hace |
|---------|----------|
| `pnpm start` | API + página (también intenta levantar Postgres) |
| `pnpm db:start` | Levanta Postgres con Docker |
| `pnpm db:setup` | Aplica esquema y seed |
| `pnpm client:build` | Compila el cliente React a `client/dist` |
| `pnpm client:dev` | Vite en modo desarrollo |
| `pnpm qa:unit` | Comprueba WhatsApp, banderas y persistencia local de imágenes |

Para usar la versión fijada mediante Corepack, ejecuta `corepack pnpm --version` desde la raíz. Si no tienes el comando `pnpm` disponible, Corepack también permite ejecutar los comandos con `corepack pnpm`.

## Variables de entorno

Copiá `.env.example` → `.env`. **No subas `.env` a Git.**

Lo mínimo para desarrollo:

- `DATABASE_URL` — Postgres en `127.0.0.1:5434`, con usuario y clave elegidos por vos
- `ADMIN_EMAIL` / `ADMIN_PASSWORD` / `ADMIN_NAME` — cuenta del panel

Opcional:

- SMTP — recuperar contraseña
- `WOMPI_*` + `PUBLIC_URL` — pagos PSE
- `GOOGLE_PLACE_ID` — ficha de Maps (reseñas en vivo solo si hay Places API)

## Estructura

- `src/` — API Express y Postgres
- `client/` — página React (Vite)
- `preview/web/` — panel, solicitudes y estáticos / uploads
- `sql/` — esquema y seed

## Notas

- El panel admin está en `/panel.html` (sesión con el correo del `.env`).
- Sin claves Wompi, el botón de pago avisa que todavía no está conectado.
- En desarrollo, los uploads se guardan por defecto en `preview/web/uploads/`.

## Despliegue

- Instala el workspace con `pnpm install --frozen-lockfile` y compila con `pnpm client:build`.
- Inicia con `pnpm start`. Configura `DATABASE_URL`, `ADMIN_EMAIL` y `ADMIN_PASSWORD` en el entorno del servicio.
- Para guardar las imágenes en PostgreSQL, configura `IMAGE_STORAGE=postgres` en el servicio. El esquema crea `imagenes_subidas` al iniciar. Las nuevas imágenes se guardan en la base de datos y consumen espacio de su volumen.
- Sin `IMAGE_STORAGE=postgres`, se usa la carpeta local o la indicada por `UPLOADS_DIR`. Las fotos locales existentes no se importan automáticamente. Puedes volver a subirlas desde el panel o restaurar un respaldo que incluya sus archivos.
- Usa `/health` como comprobación de disponibilidad. Devuelve 503 si PostgreSQL no está disponible.
- Configura `PUBLIC_URL`, SMTP y Wompi si vas a usar pagos o recuperación por correo. Verifica esos servicios con sus cuentas reales antes de publicar.
