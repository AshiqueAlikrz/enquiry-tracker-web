"use server";

import { redirect } from "next/navigation";
import { callApi } from "@/lib/api";
import { type FormState, readFields } from "@/lib/form-state";
import { startSession } from "@/lib/session";

export async function logIn(_previous: FormState, formData: FormData): Promise<FormState> {
  const body = readFields(formData, ["email", "password"]);
  const result = await callApi<{ token: string; expiresIn: number }>("/v1/auth/login", {
    method: "POST",
    body,
  });
  if (!result.ok) {
    // Send back the email only, never the password.
    return {
      message: result.message,
      fieldErrors: result.fieldErrors,
      values: { email: body.email },
    };
  }
  await startSession(result.data.token, result.data.expiresIn);
  redirect("/admin");
}
