import { proxyAsAdmin } from "@/lib/api/admin-client";

export async function DELETE(_request: Request, { params }: RouteContext<"/api/knowledge/[id]">) {
  const { id } = await params;
  return proxyAsAdmin(`/v1/knowledge/${encodeURIComponent(id)}`, { method: "DELETE" });
}
