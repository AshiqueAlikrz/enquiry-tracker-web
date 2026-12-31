import type { ComponentProps, ReactNode } from "react";

type FieldProps = { label: string; name: string; errors?: string[] };

const controlProps = ({ name, errors }: FieldProps) => ({
  id: name,
  "aria-invalid": errors ? true : undefined,
  "aria-describedby": errors ? `${name}-error` : undefined,
  className:
    "w-full rounded-md border border-neutral-300 bg-white px-3 py-2 aria-invalid:border-red-600",
});

function FieldShell({ label, name, errors, children }: FieldProps & { children: ReactNode }) {
  return (
    <div className="space-y-1">
      <label htmlFor={name} className="block text-sm font-medium">
        {label}
      </label>
      {children}
      {errors && (
        <p id={`${name}-error`} className="text-sm text-red-700">
          {errors[0]}
        </p>
      )}
    </div>
  );
}

export function InputField({ label, errors, ...input }: FieldProps & ComponentProps<"input">) {
  const field = { label, errors, name: input.name };
  return (
    <FieldShell {...field}>
      <input {...input} {...controlProps(field)} />
    </FieldShell>
  );
}

export function TextareaField({
  label,
  errors,
  ...textarea
}: FieldProps & ComponentProps<"textarea">) {
  const field = { label, errors, name: textarea.name };
  return (
    <FieldShell {...field}>
      <textarea {...textarea} {...controlProps(field)} />
    </FieldShell>
  );
}
