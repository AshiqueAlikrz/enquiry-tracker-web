"use client";

import { useActionState } from "react";
import { FormError } from "@/components/form-error";
import { SubmitButton } from "@/components/submit-button";
import { retryDraft } from "./actions";

export function RetryForm({ id }: { id: string }) {
  const [state, action] = useActionState(retryDraft.bind(null, id), {});
  return (
    <form action={action} className="space-y-2">
      <SubmitButton>Try the AI again</SubmitButton>
      <FormError message={state.message} />
    </form>
  );
}
