import "server-only";
import { getToken } from "@/lib/session";
import type { ApiOptions } from "@/lib/types/api";
import { callApi } from "./client";

/** For route handlers: calls the API as the signed-in admin and passes the result to the browser. */
export async function proxyAsAdmin(path: string, options?: Omit<ApiOptions, "token">) {
  const token = await getToken();
  if (!token) return Response.json({ message: "Please sign in" }, { status: 401 });

  const result = await callApi<unknown>(path, { ...options, token });
  const headers = { "Cache-Control": "no-store" };
  if (!result.ok) {
    return Response.json({ message: result.message }, { status: result.status, headers });
  }
  if (result.data === undefined) return new Response(null, { status: 204, headers });
  return Response.json(result.data, { headers });
}
