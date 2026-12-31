import type { ComponentProps, ReactNode } from "react";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export type FieldProps = { label: string; name: string; errors?: string[] };

/** Links the input to its error message for screen readers. */
export const a11yProps = ({ name, errors }: FieldProps) => ({
  id: name,
  "aria-invalid": errors ? true : undefined,
  "aria-describedby": errors ? `${name}-error` : undefined,
});

export function FormField({ label, name, errors, children }: FieldProps & { children: ReactNode }) {
  return (
    <Field data-invalid={errors ? true : undefined}>
      <FieldLabel htmlFor={name}>{label}</FieldLabel>
      {children}
      {errors && <FieldError id={`${name}-error`}>{errors[0]}</FieldError>}
    </Field>
  );
}

export function InputField({ label, errors, ...input }: FieldProps & ComponentProps<"input">) {
  const field = { label, errors, name: input.name };
  return (
    <FormField {...field}>
      <Input className="h-11 bg-card px-3.5 shadow-xs transition-[border-color,box-shadow] duration-200 hover:border-ring/60" {...input} {...a11yProps(field)} />
    </FormField>
  );
}

export function TextareaField({
  label,
  errors,
  ...textarea
}: FieldProps & ComponentProps<"textarea">) {
  const field = { label, errors, name: textarea.name };
  return (
    <FormField {...field}>
      <Textarea className="min-h-36 bg-card px-3.5 py-3 shadow-xs transition-[border-color,box-shadow] duration-200 hover:border-ring/60" {...textarea} {...a11yProps(field)} />
    </FormField>
  );
}
