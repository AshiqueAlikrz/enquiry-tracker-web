import type { FieldErrors } from "./api";

export type FormState = {
  success?: boolean;
  message?: string;
  fieldErrors?: FieldErrors;
  /** What the user typed, so an error doesn't clear the form. */
  values?: Record<string, string>;
};
