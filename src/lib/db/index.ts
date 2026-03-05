import { drizzle } from "drizzle-orm/node-postgres";
import config from "@/lib/config";

export const db = drizzle({
  connection: {
    connectionString: config.db.url,
    ssl: process.env.NODE_ENV !== "development",
  },
});
