"use client";

import { useActionState } from "react";
import { InputField } from "@/components/field";
import { FormError } from "@/components/form-error";
import { SubmitButton } from "@/components/submit-button";
import { logIn } from "./actions";

export function LoginForm() {
  const [state, action] = useActionState(logIn, {});
  return (
    <form action={action} className="space-y-4">
      <InputField
        label="Email"
        name="email"
        type="email"
        required
        autoComplete="username"
        defaultValue={state.values?.email}
        errors={state.fieldErrors?.email}
      />
      <InputField
        label="Password"
        name="password"
        type="password"
        required
        autoComplete="current-password"
        errors={state.fieldErrors?.password}
      />
      <FormError message={state.message} />
      <SubmitButton>Sign in</SubmitButton>
    </form>
  );
}
