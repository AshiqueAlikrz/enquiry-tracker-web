"use server";

import { callApi } from "@/lib/api/client";
import { readFields } from "@/lib/form-state";
import type { FormState } from "@/lib/types/form";

/** Public: sends the enquiry form. */
export async function submitEnquiry(_previous: FormState, formData: FormData): Promise<FormState> {
  const values = readFields(formData, ["name", "email", "phone", "message"]);
  // The API owns the validation rules, so they aren't repeated here.
  const result = await callApi<{ id: string }>("/v1/enquiries", { method: "POST", body: values });
  if (result.ok) return { success: true };
  return { message: result.message, fieldErrors: result.fieldErrors, values };
}
