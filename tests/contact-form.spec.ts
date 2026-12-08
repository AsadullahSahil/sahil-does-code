
import { test, expect } from "@playwright/test";

const WEB3FORMS_URL = "https://api.web3forms.com/submit";

async function fillContactForm(page: import("@playwright/test").Page) {
  await page.locator("#name").fill("Test Client");
  await page.locator("#email").fill("client@example.com");
  await page.locator("#projectType").selectOption("Business Website");
  await page.locator("#budget").selectOption("$500 – $1,000");
  await page
    .locator("#message")
    .fill("I need a professional business website for my company.");
}

test.describe("Contact form", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/contact");
  });

  test("should enforce required fields and minimum lengths", async ({
    page,
  }) => {
    const name = page.locator("#name");
    const email = page.locator("#email");
    const message = page.locator("#message");

    await expect(name).toHaveAttribute("required", "");
    await expect(name).toHaveAttribute("minlength", "2");

    await expect(email).toHaveAttribute("required", "");
    await expect(email).toHaveAttribute("type", "email");

    await expect(message).toHaveAttribute("required", "");
    await expect(message).toHaveAttribute("minlength", "10");

    // An empty form should fail the browser's built-in validation.
    expect(
      await page.locator("form").evaluate(
        (form: HTMLFormElement) => form.checkValidity()
      )
    ).toBe(false);
  });

  test("should submit successfully and reset the form", async ({ page }) => {
    let submittedPayload: Record<string, unknown> | undefined;

    // Mock Web3Forms so this test never sends a real email.
    await page.route(WEB3FORMS_URL, async (route) => {
      submittedPayload = route.request().postDataJSON();

      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          success: true,
          message: "Mock submission successful.",
        }),
      });
    });

    await fillContactForm(page);

    await page.getByRole("button", { name: /Submit inquiry/i }).click();

    const successMessage = page
    .getByRole("status")
    .filter({ hasText: "Message sent successfully!" });

    await expect(successMessage).toBeVisible();
    await expect(successMessage).toContainText(
    "Mock submission successful."
    );

    expect(submittedPayload).toMatchObject({
      name: "Test Client",
      email: "client@example.com",
      projectType: "Business Website",
      budget: "$500 – $1,000",
      message: "I need a professional business website for my company.",
    });

    await expect(page.locator("#name")).toHaveValue("");
    await expect(page.locator("#email")).toHaveValue("");
    await expect(page.locator("#message")).toHaveValue("");
  });

  test("should display an error when Web3Forms rejects the submission", async ({
    page,
  }) => {
    await page.route(WEB3FORMS_URL, async (route) => {
      await route.fulfill({
        status: 400,
        contentType: "application/json",
        body: JSON.stringify({
          success: false,
          message: "Test delivery failure.",
        }),
      });
    });

    await fillContactForm(page);

    await page.getByRole("button", { name: /Submit inquiry/i }).click();

    const errorMessage = page
    .getByRole("alert")
    .filter({ hasText: "Message could not be sent." });

    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toContainText(
    "Test delivery failure."
    );

    // Failed submissions should preserve the visitor's entries.
    await expect(page.locator("#name")).toHaveValue("Test Client");
    await expect(page.locator("#email")).toHaveValue("client@example.com");
  });
});
