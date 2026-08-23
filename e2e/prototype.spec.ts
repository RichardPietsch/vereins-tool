import { expect, test } from "@playwright/test";

test("public shell renders", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("Modulare Vereinsplattform")).toBeVisible();
});

test("login page is available", async ({ page }) => {
  await page.goto("/login");
  await expect(page.getByRole("button", { name: "Einloggen" })).toBeVisible();
});

test("the public club entry keeps its destination and selects the club demo", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Vereins-Demo öffnen" }).click();
  await expect(page).toHaveURL(/callbackUrl=.*tsv-vielfalt/);
  await expect(page.getByLabel("E-Mail")).toHaveValue(
    "verein-admin@local.test",
  );
  await page.getByRole("button", { name: "Einloggen" }).click();
  await expect(page).toHaveURL(
    (url) => url.pathname === "/app/tsv-vielfalt/dashboard",
  );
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

test("operators are redirected to the safe club preview", async ({ page }) => {
  await page.goto("/login?callbackUrl=/control/customers");
  await page.getByRole("button", { name: "Einloggen" }).click();
  await expect(page).toHaveURL((url) => url.pathname === "/control/customers");

  await page.goto("/app/tsv-vielfalt/dashboard");
  await expect(page).toHaveURL(
    (url) =>
      url.pathname.startsWith("/control/tenants/") &&
      url.pathname.endsWith("/preview") &&
      url.searchParams.get("from") === "tenant",
  );
  await expect(
    page.getByText("Betreiberkonten erhalten bewusst keinen Zugriff"),
  ).toBeVisible();
  await expect(page.getByText("404")).toHaveCount(0);
});

test("customer search filters by club name", async ({ page }) => {
  await page.goto("/login?callbackUrl=/control/customers");
  await page.getByRole("button", { name: "Einloggen" }).click();
  await page.getByLabel("Kunden suchen").fill("Vielfalt");
  await page.getByRole("button", { name: "Suchen" }).click();

  await expect(
    page.getByRole("link", { name: "TSV Vielfalt e.V." }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "SV Adlerblick e.V." }),
  ).toHaveCount(0);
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
