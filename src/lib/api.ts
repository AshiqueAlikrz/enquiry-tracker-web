import "server-only";
import { headers } from "next/headers";
import { unstable_rethrow } from "next/navigation";

export type FieldErrors = Record<string, string[] | undefined>;

type ApiFailure = { ok: false; status: number; message: string; fieldErrors?: FieldErrors };
export type ApiResult<T> = { ok: true; data: T } | ApiFailure;

type Options = { method?: "GET" | "POST"; body?: unknown; token?: string };

function requireEnv(name: "API_URL" | "INTERNAL_API_KEY") {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is not set`);
  return value;
}

/** The only place that talks to the API. It runs on the server, so the key never reaches a browser. */
export async function callApi<T>(path: string, options: Options = {}): Promise<ApiResult<T>> {
  const { method = "GET", body, token } = options;
  // Vercel sets this header itself, so a visitor can't fake it there.
  const clientIp = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim();
  const url = new URL(path, requireEnv("API_URL"));
  const internalKey = requireEnv("INTERNAL_API_KEY");

  try {
    const res = await fetch(url, {
      method,
      headers: {
        "x-internal-key": internalKey,
        ...(clientIp && { "x-client-ip": clientIp }),
        ...(token && { authorization: `Bearer ${token}` }),
        ...(body !== undefined && { "content-type": "application/json" }),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
      cache: "no-store",
      signal: AbortSignal.timeout(25_000),
    });
    const json = res.status === 204 ? undefined : await res.json();
    if (res.ok) return { ok: true, data: json as T };
    return {
      ok: false,
      status: res.status,
      message: json?.error?.message ?? "Something went wrong",
      fieldErrors: json?.error?.fieldErrors,
    };
  } catch (error) {
    // Next.js stops a prerender by rejecting fetch(). That isn't an API failure, so let it through.
    unstable_rethrow(error);
    console.error("API request failed", { path, error });
    return { ok: false, status: 503, message: "Service unavailable. Please try again shortly." };
  }
}
