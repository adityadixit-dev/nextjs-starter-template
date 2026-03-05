import { logErrorToConsoleInDev } from "@/utils/logging/logging-in-dev-mode";
import { AnyPgColumn, AnyPgTable } from "drizzle-orm/pg-core";
import { db } from "..";
import { eq } from "drizzle-orm";

export async function getRowById<T extends AnyPgTable>(
  dbTable: T & { id: AnyPgColumn },
  rowId: string,
): Promise<T["$inferSelect"] | null> {
  try {
    const [result] = await db
      .select()
      .from(dbTable as AnyPgTable)
      .where(eq(dbTable.id, rowId));
    return result ?? null;
  } catch (err) {
    logErrorToConsoleInDev(err);
    return null;
  }
}
