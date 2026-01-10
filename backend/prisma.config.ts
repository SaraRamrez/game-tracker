// Configuración de Prisma para el CLI (migrate/validate/generate).
// Importante: esta config es para herramientas de Prisma, no para el cliente en tiempo de ejecución.
// En Prisma v7, el cliente de la app se conecta vía adapter (ver src/index.js) y NO usa `url` del schema.
// Referencia: https://pris.ly/d/config-datasource

// Carga variables de entorno desde .env del backend, para que el CLI tenga DATABASE_URL.
import "dotenv/config";
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  // Ruta del esquema de Prisma relativa al backend
  schema: "prisma/schema.prisma",
  // Carpeta donde Prisma escribe/lee migraciones (usada por `prisma migrate`)
  migrations: {
    path: "prisma/migrations",
  },
  // URL de conexión para el CLI (migrate/validate). En v7 el cliente de la app usa adapter.
  datasource: {
    url: env("DATABASE_URL"),
  },
});
