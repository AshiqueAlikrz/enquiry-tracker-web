import { expect, test } from "@playwright/test";
import { enquiry, setAccount, signIn } from "./helpers";

test("lists each enquiry with its tag and draft reply", async ({ page }) => {
  await signIn(page, [
    enquiry(),
    enquiry({ name: "Omar Ali", aiStatus: "failed", intent: null, draftReply: null }),
  ]);
  await page.goto("/admin");
  const rows = page.getByRole("main").getByRole("listitem");
  await expect(rows.nth(0)).toContainText("Pricing");
  await expect(rows.nth(0)).toContainText("Hi Sara, thanks for asking.");
  await expect(rows.nth(1)).toContainText("AI failed");
  await expect(rows.nth(1)).toContainText("Open to retry");
});

test("opens an enquiry with its draft reply", async ({ page }) => {
  await signIn(page, [enquiry()]);
  await page.goto("/admin");
  await page.getByRole("button", { name: "Sara Khan" }).click();

  const panel = page.getByRole("dialog", { name: "Sara Khan" });
  await expect(panel.getByText("How much is a website?")).toBeVisible();
  await expect(panel.getByText("Hi Sara, thanks for asking.")).toBeVisible();
  await expect(panel.getByRole("link", { name: "sara@example.com" })).toBeVisible();
  await panel.getByRole("button", { name: "Close" }).click();
  await expect(panel).toBeHidden();
});

test("shows a finished draft without a reload", async ({ page }) => {
  const waiting = enquiry({ aiStatus: "pending", intent: null, draftReply: null });
  const token = await signIn(page, [waiting]);
  await page.goto("/admin");
  await page.getByRole("button", { name: "Sara Khan" }).click();
  const panel = page.getByRole("dialog");
  await expect(panel.getByText("The AI is still working on this")).toBeVisible();

  await setAccount(token, {
    items: [{ ...waiting, aiStatus: "done", intent: "booking", draftReply: "It is ready" }],
  });
  await expect(panel.getByText("It is ready")).toBeVisible();
  await expect(panel.getByText("Booking")).toBeVisible();
});

test("retries a failed draft", async ({ page }) => {
  await signIn(page, [enquiry({ aiStatus: "failed", intent: null, draftReply: null })]);
  await page.goto("/admin");
  await page.getByRole("button", { name: "Sara Khan" }).click();
  await page.getByRole("button", { name: "Retry AI" }).click();
  await expect(page.getByRole("dialog").getByText("Draft after retry")).toBeVisible();
});

test("moves between pages", async ({ page }) => {
  const items = Array.from({ length: 23 }, (_, i) => enquiry({ name: `Customer ${i + 1}` }));
  await signIn(page, items);
  await page.goto("/admin");
  const rows = page.getByRole("main").getByRole("listitem");
  await expect(rows).toHaveCount(20);

  await page.getByRole("link", { name: "Older" }).click();
  await expect(rows).toHaveCount(3);
  await expect(page.getByRole("button", { name: "Customer 23" })).toBeVisible();

  await page.getByRole("link", { name: "Newest" }).click();
  await expect(rows).toHaveCount(20);
});

test("searches and filters the loaded page", async ({ page }) => {
  await signIn(page, [
    enquiry({ name: "Sara Khan", intent: "pricing" }),
    enquiry({ name: "Omar Ali", email: "omar@example.com", intent: "complaint" }),
  ]);
  await page.goto("/admin");
  const sara = page.getByRole("button", { name: "Sara Khan" });
  const omar = page.getByRole("button", { name: "Omar Ali" });
  await expect(sara).toBeVisible();

  await page.getByRole("button", { name: "Complaint", exact: true }).click();
  await expect(omar).toBeVisible();
  await expect(sara).toBeHidden();

  await page.getByRole("searchbox").fill("sara");
  await expect(page.getByText("No matches")).toBeVisible();
  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(sara).toBeVisible();
  await expect(omar).toBeVisible();
});

test("explains an empty list and an API failure", async ({ page }) => {
  const token = await signIn(page, []);
  await page.goto("/admin");
  await expect(page.getByText("No enquiries yet")).toBeVisible();

  await setAccount(token, { items: [], down: true });
  await page.reload();
  await expect(page.getByText("Something went wrong")).toBeVisible();
});
