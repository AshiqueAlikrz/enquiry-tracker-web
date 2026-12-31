// Written by hand to match the API's response. Change both together.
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

export type EnquiryPage = { items: Enquiry[]; nextCursor: string | null };
