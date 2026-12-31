import { proxyAsAdmin } from "@/lib/api/admin-client";

export async function POST(_request: Request, { params }: RouteContext<"/api/enquiries/[id]/triage">) {
  const { id } = await params;
  return proxyAsAdmin(`/v1/enquiries/${encodeURIComponent(id)}/triage`, { method: "POST" });
}
