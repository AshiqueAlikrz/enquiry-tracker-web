"use client";

import { Eye, EyeOff } from "lucide-react";
import { type ComponentProps, useState } from "react";
import { Input } from "@/components/ui/input";
import { a11yProps, type FieldProps, FormField } from "./form-field";

type PasswordFieldProps = FieldProps & Omit<ComponentProps<"input">, "type">;

/** A password input with a button that shows or hides what was typed. */
export function PasswordField({ label, errors, ...input }: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);
  const field = { label, errors, name: input.name };
  const Icon = visible ? EyeOff : Eye;
  return (
    <FormField {...field}>
      <div className="relative">
        <Input
          className="h-11 bg-card pr-12 pl-3.5 shadow-xs transition-[border-color,box-shadow] duration-200 hover:border-ring/60"
          {...input}
          {...a11yProps(field)}
          type={visible ? "text" : "password"}
        />
        <button
          type="button"
          aria-label={visible ? "Hide password" : "Show password"}
          onClick={() => setVisible(!visible)}
          className="absolute inset-y-1 right-1 grid w-10 place-items-center rounded-md text-muted-foreground transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <Icon aria-hidden className="size-4.5" />
        </button>
      </div>
    </FormField>
  );
}
