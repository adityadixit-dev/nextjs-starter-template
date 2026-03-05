export function formDataToRaw(formData: FormData) {
  type FormDataToRawType = {
    [key: string]: FormDataEntryValue | FormDataEntryValue[];
  };

  const rawData: FormDataToRawType = {};
  for (const key of formData.keys()) {
    const val = formData.getAll(key);
    if (val.length === 1) {
      rawData[key] = val[0];
    } else if (val.length > 1) {
      rawData[key] = [...val];
    }
  }

  return rawData;
}
