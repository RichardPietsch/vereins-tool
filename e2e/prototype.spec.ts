import { expect, test } from "@playwright/test";

test("public shell renders", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("Modulare Vereinsplattform")).toBeVisible();
});

test("login page is available", async ({ page }) => {
  await page.goto("/login");
  await expect(page.getByRole("button", { name: "Einloggen" })).toBeVisible();
});

test("protected control routes redirect anonymous users", async ({ page }) => {
  await page.goto("/control/customers");
  await expect(page).toHaveURL(/\/login/);
});

test("tenant members cannot access another tenant", async ({ page }) => {
  await page.goto("/login?callbackUrl=/app/tsv-vielfalt/dashboard");
  await page.getByLabel("E-Mail").fill("verein-admin@local.test");
  await page.getByLabel("Passwort").fill("DemoPasswort!2026");
  await page.getByRole("button", { name: "Einloggen" }).click();
  await expect(page).toHaveURL(
    (url) => url.pathname === "/app/tsv-vielfalt/dashboard",
  );

  const response = await page.goto("/app/sv-adlerblick/dashboard");
  expect(response?.status()).toBe(404);
});

test("section leads cannot complete central onboarding tasks", async ({
  page,
}) => {
  await page.goto("/login?callbackUrl=/app/tsv-vielfalt/onboarding");
  await page.getByLabel("E-Mail").fill("schiesssportleitung@local.test");
  await page.getByLabel("Passwort").fill("DemoPasswort!2026");
  await page.getByRole("button", { name: "Einloggen" }).click();
  await expect(page).toHaveURL(
    (url) => url.pathname === "/app/tsv-vielfalt/onboarding",
  );
  await expect(page.getByRole("button", { name: "Abschließen" })).toHaveCount(
    0,
  );
});
