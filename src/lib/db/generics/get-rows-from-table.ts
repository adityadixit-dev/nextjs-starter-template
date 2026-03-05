import { AnyPgColumn, type AnyPgTable } from "drizzle-orm/pg-core";
import { desc } from "drizzle-orm";
import { db } from "..";
import { logErrorToConsoleInDev } from "@/utils/logging/logging-in-dev-mode";

/**
 * Fetch all rows from the given table, ordered by updatedAt (descending).
 *
 * Requirements:
 * - The table type T must expose an updatedAt column (as AnyPgColumn) to enable sorting.
 *
 * Behavior:
 * - On success: returns all rows depending on the DB Table schema
 * - On error: logs the error via logErrorToConsoleInDev and returns an empty array.
 *
 * @param dbTable - The table to query.
 * @returns The rows from the table as an Array, ordered by updatedAt descending.
 */
export async function getRowsFromDbTable<T extends AnyPgTable>(
  dbTable: T & { updatedAt: AnyPgColumn },
  limit: number = 0,
): Promise<T["$inferSelect"][]> {
  try {
    const query = db
      .select()
      .from(dbTable as AnyPgTable)
      .orderBy(desc(dbTable.updatedAt));

    if (limit !== undefined && limit >= 1) {
      return await query.limit(limit).execute();
    }

    const results = await query.execute();
    return results;
  } catch (err) {
    logErrorToConsoleInDev(err);
    return [];
  }
}
