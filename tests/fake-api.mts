import { createServer } from "node:http";
import type { Enquiry } from "../src/features/enquiries/types/enquiry";
import type { KnowledgeEntry, KnowledgeFile } from "../src/features/knowledge/types/knowledge";
import { INTERNAL_KEY, PASSWORD } from "./config.mts";

/**
 * Stands in for enquiry-tracker-api. Every test has its own admin token, and each
 * token has its own enquiries, so tests can run at the same time.
 */
type Account = { items: Enquiry[]; knowledge?: KnowledgeEntry[]; files?: KnowledgeFile[]; down?: boolean };
const accounts = new Map<string, Account>();
const submissions = new Map<string, unknown>();
const PAGE_SIZE = 20;

const error = (status: number, message: string, fieldErrors?: Record<string, string[]>) => ({
  status,
  body: { error: { code: "test", message, fieldErrors } },
});

type Reply = { status: number; body?: unknown };
type Call = { method: string; url: URL; body: Record<string, string>; key?: string; token?: string };

function handle({ method, url, body, key, token = "" }: Call): Reply {
  const route = `${method} ${url.pathname}`;
  if (route === "GET /health") return { status: 200, body: {} };

  // Used by the tests themselves, not by the web app.
  if (route === "PUT /test/account") {
    accounts.set(token, body as unknown as Account);
    return { status: 204 };
  }
  if (route === "GET /test/submission") {
    return { status: 200, body: submissions.get(url.searchParams.get("email") ?? "") ?? null };
  }

  if (key !== INTERNAL_KEY) return error(401, "Unauthorized");

  if (route === "POST /v1/enquiries") {
    if (!body.email && !body.phone) {
      return error(400, "Please check the highlighted fields", {
        email: ["Enter an email or a phone number"],
      });
    }
    submissions.set(body.email, body);
    return { status: 201, body: { id: crypto.randomUUID() } };
  }
  if (route === "POST /v1/auth/login") {
    if (body.password !== PASSWORD) return error(401, "Wrong email or password");
    // The email doubles as the token, so a test knows which account it signed in to.
    return { status: 200, body: { token: body.email, expiresIn: 3600 } };
  }

  const account = accounts.get(token);
  if (!account) return error(401, "Please sign in");
  if (account.down) return error(500, "Something went wrong");

  if (route === "GET /v1/enquiries") {
    const cursor = url.searchParams.get("cursor");
    const start = cursor ? account.items.findIndex(({ id }) => id === cursor) + 1 : 0;
    const items = account.items.slice(start, start + PAGE_SIZE);
    const more = account.items.length > start + PAGE_SIZE;
    return { status: 200, body: { items, nextCursor: more ? items.at(-1)!.id : null } };
  }
  const knowledge = (account.knowledge ??= []);
  const files = (account.files ??= []);
  const name = url.searchParams.get("name") ?? "";
  if (route === "PUT /v1/knowledge/files") {
    if (!body.pdf?.startsWith("%PDF")) return error(400, "This file could not be read");
    const file = { name, parts: 2 };
    account.files = [...files.filter((other) => other.name !== name), file];
    return { status: 200, body: file };
  }
  if (route === "DELETE /v1/knowledge/files") {
    account.files = files.filter((file) => file.name !== name);
    return { status: 204 };
  }
  if (route === "GET /v1/knowledge") return { status: 200, body: { items: knowledge, files } };
  if (route === "POST /v1/knowledge") {
    const entry = { id: knowledge.length + 1, title: body.title, content: body.content };
    knowledge.unshift(entry);
    return { status: 201, body: { id: entry.id } };
  }
  if (method === "DELETE" && url.pathname.startsWith("/v1/knowledge/")) {
    account.knowledge = knowledge.filter((entry) => !url.pathname.endsWith(`/${entry.id}`));
    return { status: 204 };
  }

  const id = /^\/v1\/enquiries\/([^/]+)\/triage$/.exec(url.pathname)?.[1];
  const enquiry = account.items.find((item) => item.id === id);
  if (method === "POST" && enquiry) {
    Object.assign(enquiry, { aiStatus: "done", intent: "pricing", draftReply: "Draft after retry" });
    return { status: 204 };
  }
  return error(404, "Not found");
}

createServer(async (req, res) => {
  let text = "";
  for await (const chunk of req) text += chunk;
  const isPdf = req.headers["content-type"] === "application/pdf";
  const { status, body } = handle({
    method: req.method ?? "GET",
    url: new URL(req.url ?? "/", "http://localhost"),
    body: isPdf ? { pdf: text } : text ? JSON.parse(text) : {},
    key: req.headers["x-internal-key"]?.toString(),
    token: req.headers.authorization?.replace("Bearer ", ""),
  });
  res.writeHead(status, { "content-type": "application/json" });
  res.end(body === undefined ? undefined : JSON.stringify(body));
}).listen(Number(process.env.PORT));
