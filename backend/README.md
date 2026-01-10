# Game Tracker — Backend

Backend Express + Prisma 6 (PostgreSQL) para Game Tracker.

## Requisitos
- Node.js 18+ (recomendado)
- Base de datos PostgreSQL accesible
- Variables de entorno en `./.env`

## Variables de entorno
Crea un archivo `.env` en `backend/` con:

```
DATABASE_URL=postgresql://USER:PASSWORD@HOST:PORT/DBNAME
GAMEBRAIN_API_KEY=tu_api_key_de_gamebrain
```

- `DATABASE_URL`: cadena de conexión a Postgres.
- `GAMEBRAIN_API_KEY`: clave para consultar la API de GameBrain.

## Instalación
Desde la carpeta `backend/`:

```bash
npm install
npx prisma generate
```

## Ejecutar el servidor
```bash
# Desarrollo (watch)
npm run dev

# Producción/simple
npm start
```

Arranca en `http://localhost:5000`.

## Endpoints
- `GET /api/db/games`: lista los juegos guardados (tabla `Game`).
- `GET /api/games/search?query=texto`: busca juegos en la API de GameBrain y devuelve resultados.

Ejemplos:
```bash
curl http://localhost:5000/api/db/games
curl "http://localhost:5000/api/games/search?query=mario"
```

## Prisma (CLI)
Comandos útiles (ejecutar en `backend/`):

```bash
# Validar el esquema
npm run prisma:validate

# Generar el cliente
npm run prisma:generate

# Crear/aplicar migraciones (entorno dev)
npm run prisma:migrate

# Abrir Prisma Studio
npm run prisma:studio
```

- Prisma 6 toma la URL de conexión desde el `datasource` del `schema` (`url = env("DATABASE_URL")`).
- Asegúrate de tener `DATABASE_URL` en `.env` y luego ejecuta `npx prisma generate` tras cambios en el schema.

## Nota
- Este proyecto usa Prisma 6. No requiere adapter ni `prisma.config.ts`. El cliente se inicializa con `new PrismaClient()` y la conexión se define en el `schema`.

## Seed (opcional)
Si existe `backend/seed.js`, puedes ejecutarlo así:
```bash
node seed.js
```

## Estructura relevante
- `src/index.js`: servidor Express y Prisma Client v6.
- `prisma/schema.prisma`: modelos `Game`, `User`, `UserGame` y relaciones.

## Problemas comunes
- "PrismaClientInitializationError": revisa que `DATABASE_URL` esté en `.env` y sea válida.
- "Cannot find module @prisma/client/runtime": corre `npx prisma generate` tras instalar.
- Conexiones fallidas: verifica firewall/acceso de Postgres y credenciales en `DATABASE_URL`.
