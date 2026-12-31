import type { NextRequest } from "next/server";
import { proxyAsAdmin } from "@/lib/api/admin-client";

export async function GET(request: NextRequest) {
  const cursor = request.nextUrl.searchParams.get("cursor");
  const query = cursor ? `?${new URLSearchParams({ cursor })}` : "";
  return proxyAsAdmin(`/v1/enquiries${query}`);
}
