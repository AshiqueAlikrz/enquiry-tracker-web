import type { NextRequest } from "next/server";
import { proxyAsAdmin } from "@/lib/api/admin-client";

const filePath = (request: NextRequest) =>
  `/v1/knowledge/files?${new URLSearchParams({ name: request.nextUrl.searchParams.get("name") ?? "" })}`;

export async function PUT(request: NextRequest) {
  return proxyAsAdmin(filePath(request), { method: "PUT", body: await request.blob() });
}

export async function DELETE(request: NextRequest) {
  return proxyAsAdmin(filePath(request), { method: "DELETE" });
}
