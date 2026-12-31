import { expect, test } from "@playwright/test";
import { API_URL } from "./config.mts";
import { uniqueEmail } from "./helpers";

test("sends an enquiry", async ({ page }) => {
  const email = uniqueEmail();
  await page.goto("/");
  await page.getByLabel("Name").fill("Sara Khan");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Message").fill("How much is a website?");
  await page.getByRole("button", { name: "Send enquiry" }).click();

  await expect(page.getByText("Thank you")).toBeVisible();
  const sent = await fetch(`${API_URL}/test/submission?email=${email}`);
  expect(await sent.json()).toEqual({
    name: "Sara Khan",
    email,
    phone: "",
    message: "How much is a website?",
  });
});

test("shows the API's field errors and keeps what was typed", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Name").fill("Sara Khan");
  await page.getByLabel("Message").fill("Hello");
  await page.getByRole("button", { name: "Send enquiry" }).click();

  await expect(page.getByLabel("Email")).toHaveAccessibleDescription(
    "Enter an email or a phone number",
  );
  await expect(page.getByLabel("Name")).toHaveValue("Sara Khan");
  await expect(page.getByLabel("Message")).toHaveValue("Hello");
});
