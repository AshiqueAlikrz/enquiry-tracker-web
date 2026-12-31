"use client";

import { Check } from "lucide-react";
import { useActionState } from "react";
import { InputField, TextareaField } from "@/components/forms/form-field";
import { Notice } from "@/components/common/notice";
import { SubmitButton } from "@/components/forms/submit-button";
import { FieldDescription, FieldGroup } from "@/components/ui/field";
import { submitEnquiry } from "../actions";

export function EnquiryForm() {
  const [state, action] = useActionState(submitEnquiry, {});

  if (state.success) {
    return (
      <div role="status" className="flex flex-col items-center gap-2 py-12 text-center motion-safe:animate-in motion-safe:duration-500 motion-safe:fade-in motion-safe:slide-in-from-bottom-3">
        <span className="mb-5 grid size-16 place-items-center rounded-full bg-primary text-primary-foreground ring-8 ring-accent motion-safe:animate-in motion-safe:duration-700 motion-safe:zoom-in-50">
          <Check aria-hidden className="size-7" />
        </span>
        <p className="font-heading text-3xl font-semibold tracking-tight">Thank you</p>
        <p className="text-muted-foreground">
          We have received your enquiry and will reply soon.
        </p>
      </div>
    );
  }

  const field = (name: string) => ({
    name,
    defaultValue: state.values?.[name],
    errors: state.fieldErrors?.[name],
  });

  return (
    <form action={action}>
      <FieldGroup>
        <InputField label="Name" {...field("name")} required maxLength={100} autoComplete="name" />
        <div className="space-y-2">
          <div className="grid items-start gap-5 sm:grid-cols-2 sm:gap-4">
            <InputField
              label="Email"
              {...field("email")}
              type="email"
              maxLength={254}
              autoComplete="email"
            />
            <InputField
              label="Phone"
              {...field("phone")}
              type="tel"
              maxLength={20}
              autoComplete="tel"
            />
          </div>
          <FieldDescription>Give us an email, a phone number, or both.</FieldDescription>
        </div>
        <TextareaField label="Message" {...field("message")} required maxLength={2000} rows={5} />
        <Notice message={state.message} />
        <SubmitButton size="lg" className="h-11 text-base">
          Send enquiry
        </SubmitButton>
      </FieldGroup>
    </form>
  );
}
