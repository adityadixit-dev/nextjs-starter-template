import config from "@/lib/config";
import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./src/lib/db/schema/**/*.ts",
  out: "./src/lib/db/migrations/prod",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_PROD_URL ?? config.db.url,
    ssl: "require",
  },
});
