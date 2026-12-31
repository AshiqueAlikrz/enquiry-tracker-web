import "server-only";
import { redirect } from "next/navigation";
import { callApi } from "@/lib/api";
import { requireToken } from "@/lib/session";

export type Enquiry = {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  message: string;
  intent: "pricing" | "booking" | "complaint" | "other" | null;
  draftReply: string | null;
  aiStatus: "pending" | "done" | "failed";
  createdAt: string;
};

type EnquiryPage = { items: Enquiry[]; nextCursor: string | null };

export async function getEnquiries(cursor?: string) {
  const token = await requireToken();
  const query = cursor ? `?${new URLSearchParams({ cursor })}` : "";
  const result = await callApi<EnquiryPage>(`/v1/enquiries${query}`, { token });
  if (!result.ok && result.status === 401) redirect("/login");
  return result;
}
