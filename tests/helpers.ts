import { randomUUID } from "node:crypto";
import type { Page } from "@playwright/test";
import type { Enquiry } from "../src/features/enquiries/types/enquiry";
import { SESSION_COOKIE } from "../src/lib/constants";
import { API_URL, WEB_URL } from "./config.mts";

export function enquiry(changes: Partial<Enquiry> = {}): Enquiry {
  return {
    id: randomUUID(),
    name: "Sara Khan",
    email: "sara@example.com",
    phone: null,
    message: "How much is a website?",
    intent: "pricing",
    draftReply: "Hi Sara, thanks for asking.",
    aiStatus: "done",
    createdAt: "2026-01-15T10:00:00.000Z",
    ...changes,
  };
}

export const uniqueEmail = () => `${randomUUID()}@example.com`;

/** Sets what the fake API returns for this admin token. */
export async function setAccount(token: string, account: { items: Enquiry[]; down?: boolean }) {
  const res = await fetch(`${API_URL}/test/account`, {
    method: "PUT",
    headers: { authorization: `Bearer ${token}` },
    body: JSON.stringify(account),
  });
  if (!res.ok) throw new Error(`The fake API responded with ${res.status}`);
}

/** Signs in without the login form, as an admin who can see only these enquiries. */
export async function signIn(page: Page, items: Enquiry[]) {
  const token = randomUUID();
  await setAccount(token, { items });
  await page.context().addCookies([{ name: SESSION_COOKIE, value: token, url: WEB_URL }]);
  return token;
}
