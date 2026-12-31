import { expect, test } from "@playwright/test";
import { setAccount, signIn } from "./helpers";

test("adds and deletes business information", async ({ page }) => {
  await signIn(page, []);
  await page.goto("/admin");
  await page.getByRole("link", { name: "Business Info" }).click();
  await expect(page.getByText("No information yet")).toBeVisible();

  await page.getByLabel("Title").fill("Prices");
  await page.getByLabel("Information", { exact: true }).fill("From $500.");
  await page.getByRole("button", { name: "Add information" }).click();
  await expect(page.getByRole("heading", { name: "Prices" })).toBeVisible();
  await expect(page.getByText("Added. The AI will use it")).toBeVisible();
  await expect(page.getByLabel("Title")).toHaveValue("");

  // Cancelling keeps the entry.
  page.once("dialog", (dialog) => dialog.dismiss());
  await page.getByRole("button", { name: "Delete Prices" }).click();
  await expect(page.getByRole("heading", { name: "Prices" })).toBeVisible();

  page.once("dialog", (dialog) => dialog.accept());
  await page.getByRole("button", { name: "Delete Prices" }).click();
  await expect(page.getByText("No information yet")).toBeVisible();
});

test("keeps what was typed when saving fails", async ({ page }) => {
  const token = await signIn(page, []);
  await page.goto("/admin/knowledge");
  await expect(page.getByText("No information yet")).toBeVisible();
  await setAccount(token, { items: [], down: true });

  await page.getByLabel("Title").fill("Prices");
  await page.getByLabel("Information", { exact: true }).fill("From $500.");
  await page.getByRole("button", { name: "Add information" }).click();
  await expect(page.getByText("Something went wrong")).toBeVisible();
  await expect(page.getByLabel("Title")).toHaveValue("Prices");
});

test("uploads, replaces and deletes a PDF", async ({ page }) => {
  await signIn(page, []);
  await page.goto("/admin/knowledge");
  const upload = async (text: string, size?: number) => {
    const buffer = size ? Buffer.alloc(size) : Buffer.from(text);
    await page.getByLabel("PDF file").setInputFiles({ name: "R&D prices.pdf", mimeType: "application/pdf", buffer });
    await page.getByRole("button", { name: "Upload PDF" }).click();
  };

  await upload("", 4 * 1024 * 1024 + 1);
  await expect(page.getByText("Choose a PDF smaller than 4 MB.")).toBeVisible();
  await upload("not a pdf");
  await expect(page.getByText("This file could not be read")).toBeVisible();

  const file = page.getByRole("heading", { name: "R&D prices.pdf" });
  await upload("%PDF-1");
  await expect(page.getByText("Uploaded. The AI will use it")).toBeVisible();
  await expect(file).toBeVisible();
  await expect(page.getByText("PDF, saved in 2 parts")).toBeVisible();
  await expect(page.getByLabel("PDF file")).toHaveValue("");

  await upload("%PDF-2");
  await expect(page.getByLabel("PDF file")).toHaveValue("");
  await expect(file).toHaveCount(1);

  page.once("dialog", (dialog) => dialog.accept());
  await page.getByRole("button", { name: "Delete R&D prices.pdf" }).click();
  await expect(page.getByText("No information yet")).toBeVisible();
});

test("gives no business information to signed-out requests", async ({ request, page }) => {
  expect((await request.get("/api/knowledge")).status()).toBe(401);
  expect((await request.post("/api/knowledge", { data: {} })).status()).toBe(401);
  expect((await request.delete("/api/knowledge/1")).status()).toBe(401);
  expect((await request.put("/api/knowledge/files?name=a.pdf", { data: "x" })).status()).toBe(401);
  expect((await request.delete("/api/knowledge/files?name=a.pdf")).status()).toBe(401);
  await page.goto("/admin/knowledge");
  await expect(page).toHaveURL("/login");
});
