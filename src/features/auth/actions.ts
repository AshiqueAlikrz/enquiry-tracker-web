"use server";

import { redirect } from "next/navigation";
import { callApi } from "@/lib/api/client";
import { ROUTES } from "@/lib/constants";
import { readFields } from "@/lib/form-state";
import { endSession, startSession } from "@/lib/session";
import type { FormState } from "@/lib/types/form";
import type { LoginResponse } from "./types/login";

export async function logIn(_previous: FormState, formData: FormData): Promise<FormState> {
  const { email, password } = readFields(formData, ["email", "password"]);
  const result = await callApi<LoginResponse>("/v1/auth/login", {
    method: "POST",
    body: { email, password },
  });
  if (!result.ok) {
    // Send back the email only, never the password.
    return { message: result.message, fieldErrors: result.fieldErrors, values: { email } };
  }
  await startSession(result.data.token, result.data.expiresIn);
  redirect(ROUTES.admin);
}

export async function logOut() {
  await endSession();
  redirect(ROUTES.login);
}
