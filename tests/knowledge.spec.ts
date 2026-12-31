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

test("gives no business information to signed-out requests", async ({ request, page }) => {
  expect((await request.get("/api/knowledge")).status()).toBe(401);
  expect((await request.post("/api/knowledge", { data: {} })).status()).toBe(401);
  expect((await request.delete("/api/knowledge/1")).status()).toBe(401);
  await page.goto("/admin/knowledge");
  await expect(page).toHaveURL("/login");
});
