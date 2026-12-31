import "server-only";
import { headers } from "next/headers";
import { unstable_rethrow } from "next/navigation";
import type { ApiOptions, ApiResult } from "@/lib/types/api";

function requireEnv(name: "API_URL" | "INTERNAL_API_KEY") {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is not set`);
  return value;
}

/** The only place that talks to the API. It runs on the server, so the key never reaches a browser. */
export async function callApi<T>(path: string, options: ApiOptions = {}): Promise<ApiResult<T>> {
  const { method = "GET", body, token } = options;
  // Vercel sets this header itself, so a visitor can't fake it there. Elsewhere they can, which
  // would get them past the login limit, so without Vercel all visitors share one limit.
  const forwardedFor = (await headers()).get("x-forwarded-for");
  const clientIp = process.env.VERCEL ? forwardedFor?.split(",")[0]?.trim() : undefined;
  const url = new URL(path, requireEnv("API_URL"));
  const internalKey = requireEnv("INTERNAL_API_KEY");
  const isFile = body instanceof Blob;

  try {
    const res = await fetch(url, {
      method,
      headers: {
        "x-internal-key": internalKey,
        ...(clientIp && { "x-client-ip": clientIp }),
        ...(token && { authorization: `Bearer ${token}` }),
        ...(body !== undefined && { "content-type": isFile ? "application/pdf" : "application/json" }),
      },
      body: body === undefined || isFile ? body : JSON.stringify(body),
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
