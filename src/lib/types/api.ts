export type FieldErrors = Record<string, string[] | undefined>;

type ApiFailure = { ok: false; status: number; message: string; fieldErrors?: FieldErrors };
export type ApiResult<T> = { ok: true; data: T } | ApiFailure;

export type ApiOptions = { method?: "GET" | "POST" | "DELETE"; body?: unknown; token?: string };
