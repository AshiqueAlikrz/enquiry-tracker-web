import { expect, test } from "@playwright/test";
import { SESSION_COOKIE } from "../src/lib/constants";
import { PASSWORD } from "./config.mts";
import { enquiry, setAccount, signIn, uniqueEmail } from "./helpers";

test("signs in and out", async ({ page, context }) => {
  const email = uniqueEmail();
  await setAccount(email, { items: [enquiry()] });
  await page.goto("/login");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password", { exact: true }).fill(PASSWORD);
  await page.getByRole("button", { name: "Sign in" }).click();

  await expect(page).toHaveURL("/admin");
  await expect(page.getByRole("button", { name: "Sara Khan" })).toBeVisible();
  const cookie = (await context.cookies()).find(({ name }) => name === SESSION_COOKIE);
  expect(cookie).toMatchObject({ httpOnly: true, secure: true, sameSite: "Lax" });

  await page.getByRole("button", { name: "Logout" }).click();
  await expect(page).toHaveURL("/login");
  await page.goto("/admin");
  await expect(page).toHaveURL("/login");
});

test("rejects a wrong password, and keeps only the email", async ({ page }) => {
  await page.goto("/login");
  await page.getByLabel("Email").fill("admin@example.com");
  await page.getByLabel("Password", { exact: true }).fill("wrong");
  await page.getByRole("button", { name: "Sign in" }).click();

  await expect(page.getByText("Wrong email or password")).toBeVisible();
  await expect(page.getByLabel("Email")).toHaveValue("admin@example.com");
  await expect(page.getByLabel("Password", { exact: true })).toHaveValue("");
});

test("sends signed-out visitors to the login page", async ({ page }) => {
  await page.goto("/admin");
  await expect(page).toHaveURL("/login");
});

test("gives no enquiries to signed-out requests", async ({ request }) => {
  expect((await request.get("/api/enquiries")).status()).toBe(401);
  expect((await request.post("/api/enquiries/any/triage")).status()).toBe(401);
});

test("sends an admin with an expired session to the login page", async ({ page, context }) => {
  await signIn(page, []);
  // The API doesn't know this token, just as it would refuse an expired one.
  await context.addCookies([{ name: SESSION_COOKIE, value: "expired", url: test.info().project.use.baseURL }]);
  await page.goto("/admin");
  await expect(page).toHaveURL("/login");
});
