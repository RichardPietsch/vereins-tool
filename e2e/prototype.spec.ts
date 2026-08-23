<<<<<<< ours
<<<<<<< ours
import {test,expect} from '@playwright/test';
test('public shell renders',async({page})=>{await page.goto('/');await expect(page.getByText('Modulare Vereinsplattform')).toBeVisible()});
test('login page is available',async({page})=>{await page.goto('/login');await expect(page.getByRole('button',{name:'Einloggen'})).toBeVisible()});
=======
=======
>>>>>>> theirs
import { test, expect } from "@playwright/test";
test("public shell renders", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("Modulare Vereinsplattform")).toBeVisible();
});
test("login page is available", async ({ page }) => {
  await page.goto("/login");
  await expect(page.getByRole("button", { name: "Einloggen" })).toBeVisible();
});
<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs
