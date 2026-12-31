import { proxyAsAdmin } from "@/lib/api/admin-client";

export async function GET() {
  return proxyAsAdmin("/v1/knowledge");
}

export async function POST(request: Request) {
  // The API checks the fields. Anything that isn't JSON is sent on as an empty entry.
  const body: unknown = await request.json().catch(() => ({}));
  return proxyAsAdmin("/v1/knowledge", { method: "POST", body });
}
