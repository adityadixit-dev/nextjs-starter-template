import { ZodType } from "zod";

/**
 * Validate form data against a Zod schema that has been derived from drizzle and return the typed data.
 *
 * @param schema - Database schema derived from drizzle and zod
 * @param data - formdata recieved from user input
 * @returns The validated and parsed data matching the schema.
 * @throws {Error} If validation fails
 */
export function validateFormDataWithZodSchema<T>(
  schema: ZodType<T>,
  data: unknown,
) {
  const result = schema.safeParse(data);
  if (!result.success) {
    const errorsList = result.error.issues.map((issue) => issue.message);
    throw new Error(errorsList.join(","));
  }
  return result.data;
}
