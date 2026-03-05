import config from "@/lib/config";
import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./src/lib/db/schema/**/*.ts",
  out: "./src/lib/db/migrations/local",
  dialect: "postgresql",
  dbCredentials: {
    url: config.db.url,
  },
});
