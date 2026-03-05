import { ActionFunctionType } from "@/types/form-types";
import { revalidatePath } from "next/cache";
import { AnyPgTable } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { logToConsoleInDev } from "@/utils/logging/logging-in-dev-mode";
import { validateFormDataWithZodSchema } from "@/utils/zod/validate-formdata-with-zodtype";
import { addRowToDbTable } from "../db/generics/add-row-to-db-table";
import { errorMsgToString } from "@/utils/logging/error-message-to-string";
import { formDataToRaw } from "@/utils/zod/formdata-to-raw";
import { ZodType } from "zod";

export function addActionFunctionCreator<T extends AnyPgTable>(
  dbTable: T,
  customInsertSchema: ZodType | null = null,
  hasArrayInTable: boolean = false,
  pathToRevalidate: string = "/admin",
): ActionFunctionType {
  return async (prevState, formData) => {
    if (prevState.success && prevState.message === "") {
      logToConsoleInDev("First Call to Action Function");
    }

    try {
      const rawData = hasArrayInTable
        ? formDataToRaw(formData)
        : Object.fromEntries(formData);
      const insertSchema = customInsertSchema ?? createInsertSchema(dbTable);

      const validatedData = validateFormDataWithZodSchema(
        insertSchema,
        rawData,
      ) as T["$inferSelect"];
      const createdDataInDb = await addRowToDbTable(dbTable, validatedData);
      if (!createdDataInDb) {
        throw new Error("Unable to perform DB Action");
      }
      revalidatePath(pathToRevalidate);
      return {
        success: true,
        message: "Database Action Success",
      };
    } catch (err) {
      return {
        success: false,
        message: errorMsgToString(err),
      };
    }
  };
}
