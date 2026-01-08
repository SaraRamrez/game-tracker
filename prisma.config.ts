// Prisma config at repo root to delegate to backend paths
import { config as loadEnv } from "dotenv";
import { defineConfig } from "prisma/config";

// Load environment from backend/.env to ensure DATABASE_URL is available
loadEnv({ path: "./backend/.env" });

export default defineConfig({
  schema: "backend/prisma/schema.prisma",
  migrations: {
    path: "backend/prisma/migrations",
  },
  datasource: {
    url: process.env["DATABASE_URL"],
  },
});
