// spec: qa-practice-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Button Interaction', () => {
  test('Click Simple Button', async ({ page }) => {
    // 1. Navigate to button page
    await page.goto('https://www.qa-practice.com/elements/button/simple');

    // 2. Locate the button labeled "Click"
    const clickButton = page.getByRole('button', { name: 'Click' });

    // 3. Verify button is visible and enabled
    await expect(clickButton).toBeVisible();
    await expect(clickButton).toBeEnabled();

    // 4. Click the button
    await clickButton.click();

    // Expected: Confirmation message appears after clicking
    await expect(page.locator('#result')).toBeVisible();
    await expect(page.locator('#result')).toContainText('Submitted');
  });

  test('Verify Button Label', async ({ page }) => {
    // 1. Navigate to button page
    await page.goto('https://www.qa-practice.com/elements/button/simple');

    // 2. Locate the interactive button on the page
    const clickButton = page.getByRole('button', { name: 'Click' });

    // 3. Verify button is labeled "Click"
    await expect(clickButton).toHaveText('Click');

    // Expected: Label is clearly visible and readable
    await expect(clickButton).toBeVisible();

    await page.close();
  });
});
