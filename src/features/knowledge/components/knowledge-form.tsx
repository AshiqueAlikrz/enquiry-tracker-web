"use client";

import { Plus } from "lucide-react";
import type { FormEvent } from "react";
import { Notice } from "@/components/common/notice";
import { InputField, TextareaField } from "@/components/forms/form-field";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import { Spinner } from "@/components/ui/spinner";
import { errorMessage } from "@/lib/store/error-message";
import { useAddKnowledgeMutation } from "../knowledge-api";

export function KnowledgeForm() {
  const [addKnowledge, { isLoading, isSuccess, error }] = useAddKnowledgeMutation();

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const result = await addKnowledge({
      title: String(data.get("title")),
      content: String(data.get("content")),
    });
    // After an error, keep what was typed.
    if (!result.error) form.reset();
  }

  return (
    <form onSubmit={submit} className="rounded-2xl border bg-card p-5 sm:p-6">
      <FieldGroup>
        <h2 className="text-lg font-semibold tracking-tight">Add information</h2>
        <InputField
          label="Title"
          name="title"
          required
          maxLength={120}
          placeholder="Doctor home visit"
        />
        <TextareaField
          label="Information"
          name="content"
          required
          maxLength={3000}
          placeholder="A doctor visit costs from AED 249."
        />
        <Notice message={error && errorMessage(error)} />
        <Button type="submit" size="lg" className="h-11" disabled={isLoading} aria-busy={isLoading}>
          {isLoading ? <Spinner aria-hidden /> : <Plus aria-hidden />}
          Add information
        </Button>
        <p role="status" className="text-sm text-muted-foreground">
          {isSuccess
            ? "Added. The AI will use it for new enquiries."
            : "Keep each entry to one topic, so the AI can find it."}
        </p>
      </FieldGroup>
    </form>
  );
}
