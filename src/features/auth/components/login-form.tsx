"use client";

import { useActionState } from "react";
import { InputField } from "@/components/forms/form-field";
import { PasswordField } from "@/components/forms/password-field";
import { Notice } from "@/components/common/notice";
import { SubmitButton } from "@/components/forms/submit-button";
import { FieldGroup } from "@/components/ui/field";
import { logIn } from "../actions";

export function LoginForm() {
  const [state, action] = useActionState(logIn, {});
  return (
    <form action={action}>
      <FieldGroup>
        <InputField
          label="Email"
          name="email"
          type="email"
          required
          autoComplete="username"
          defaultValue={state.values?.email}
          errors={state.fieldErrors?.email}
        />
        <PasswordField
          label="Password"
          name="password"
          required
          autoComplete="current-password"
          errors={state.fieldErrors?.password}
        />
        <Notice message={state.message} />
        <SubmitButton size="lg" className="h-11 text-base">
          Sign in
        </SubmitButton>
      </FieldGroup>
    </form>
  );
}
