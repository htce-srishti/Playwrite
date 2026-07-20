// import { test, expect } from '@playwright/test';

// test('Login Test', async ({ page }) => {

//     await page.goto('https://productstudio.indixpert.com');

//     await page.locator('input[type="email"]').fill('lenahoffmann@yopmail.com');

//     await page.locator('input[type="password"]').fill('Kumkum@123');
// await page.waitForTimeout(10000);
//     await page.locator('button').click();

//     await expect(page).toHaveURL(/dashboard/);

// });

import { test, expect } from '@playwright/test';

test('Login Test', async ({ page }) => {

  await page.goto('https://productstudio.indixpert.com/signin');

  await page.locator('input[type="email"]').fill('lenahoffmann@yopmail.com');

  await page.locator('input[type="password"]').fill('Kumkum@123');

  await page.getByRole('button', { name: 'Sign In' }).click();

   await expect(page).toHaveURL(/client-dashboard/);
// await expect(page).toHaveURL(/wrong-dashboard/);
//   await expect(page.getByText('Welcome')).toBeVisible();
  
await page.pause();
  await page.waitForTimeout(5000);
});