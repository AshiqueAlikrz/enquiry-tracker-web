export type FieldErrors = Record<string, string[] | undefined>;

type ApiFailure = { ok: false; status: number; message: string; fieldErrors?: FieldErrors };
export type ApiResult<T> = { ok: true; data: T } | ApiFailure;

export type ApiOptions = {
  method?: "GET" | "POST" | "PUT" | "DELETE";
  /** Sent as JSON, except a Blob, which is sent as a PDF. */
  body?: unknown;
  token?: string;
};
