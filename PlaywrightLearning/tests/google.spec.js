// import { test, expect } from '@playwright/test';

// test('Google Title Test', async ({ page }) => {
//   await page.goto('https://www.google.com');
//   await expect(page).toHaveTitle(/Google/);
// });

import { test, expect } from '@playwright/test';

test('Google Search Test', async ({ page }) => {

    await page.goto('https://www.google.com');

    await page.getByRole('combobox').fill('Playwright Tutorial');
    await page.pause();

    await page.keyboard.press('Enter');

    await page.waitForTimeout(5000);

});