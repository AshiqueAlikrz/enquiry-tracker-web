"use client";

import { useActionState } from "react";
import { InputField, TextareaField } from "@/components/field";
import { FormError } from "@/components/form-error";
import { SubmitButton } from "@/components/submit-button";
import { submitEnquiry } from "./actions";

export function EnquiryForm() {
  const [state, action] = useActionState(submitEnquiry, {});

  if (state.success) {
    return (
      <p role="status" className="rounded-md bg-green-50 p-4 text-green-900">
        Thank you. We have received your enquiry and will reply soon.
      </p>
    );
  }

  const field = (name: string) => ({
    name,
    defaultValue: state.values?.[name],
    errors: state.fieldErrors?.[name],
  });

  return (
    <form action={action} className="space-y-4">
      <InputField label="Name" {...field("name")} required maxLength={100} autoComplete="name" />
      <p className="text-sm text-neutral-600">Give us an email, a phone number, or both.</p>
      <InputField label="Email" {...field("email")} type="email" maxLength={254} autoComplete="email" />
      <InputField label="Phone" {...field("phone")} type="tel" maxLength={20} autoComplete="tel" />
      <TextareaField label="Message" {...field("message")} required maxLength={2000} rows={5} />
      <FormError message={state.message} />
      <SubmitButton>Send enquiry</SubmitButton>
    </form>
  );
}
