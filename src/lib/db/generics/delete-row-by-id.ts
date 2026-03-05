import { AnyPgColumn, AnyPgTable } from "drizzle-orm/pg-core";
import { db } from "..";
import { eq } from "drizzle-orm";
import { logErrorToConsoleInDev } from "@/utils/logging/logging-in-dev-mode";

export async function deleteRowFromDb<T extends AnyPgTable>(
  dbTable: T & { updatedAt: AnyPgColumn; id: AnyPgColumn },
  rowId: string,
): Promise<T["$inferSelect"] | null> {
  try {
    const [result] = await db
      .delete(dbTable as AnyPgTable)
      .where(eq(dbTable.id, rowId))
      .returning();
    return result ?? null;
  } catch (err) {
    logErrorToConsoleInDev(err);
    return null;
  }
}
