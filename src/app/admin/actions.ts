"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { callApi } from "@/lib/api";
import type { FormState } from "@/lib/form-state";
import { endSession, requireToken } from "@/lib/session";

export async function logOut() {
  await endSession();
  redirect("/login");
}

export async function retryDraft(id: string): Promise<FormState> {
  const token = await requireToken();
  const result = await callApi(`/v1/enquiries/${encodeURIComponent(id)}/triage`, {
    method: "POST",
    token,
  });
  if (!result.ok && result.status === 401) redirect("/login");
  refresh();
  return result.ok ? {} : { message: result.message };
}
