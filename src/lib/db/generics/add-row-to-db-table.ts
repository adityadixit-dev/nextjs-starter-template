import { AnyPgTable } from "drizzle-orm/pg-core";
import { logErrorToConsoleInDev } from "@/utils/logging/logging-in-dev-mode";
import { db } from "..";

/**
 * Inserts a validated row into a PostgreSQL table using Drizzle ORM and returns the inserted row.
 *
 * The function performs an insert with the provided table and data, then returns the
 * inserted row as inferred by the table's Select type. If the insert fails or the result
 * is not produced, it returns null. In development mode, any error is logged to the console.
 *
 * @param dbTable The Drizzle table instance to insert into.
 * @param validatedData This should have been validated and fit the schema for the Table
 * @returns The inserted row (inferred as T["$inferSelect"]) or null on failure.
 */
export async function addRowToDbTable<T extends AnyPgTable>(
  dbTable: T,
  validatedData: T["$inferInsert"],
): Promise<T["$inferSelect"] | null> {
  try {
    const [result] = await db.insert(dbTable).values(validatedData).returning();
    return result ?? null;
  } catch (err) {
    logErrorToConsoleInDev(err);
    return null;
  }
}
