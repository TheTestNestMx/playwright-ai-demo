// spec: qa-practice-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Text Input Validation', () => {
  test('Submit Valid Text Input', async ({ page }) => {
    // 1. Navigate to text input page
    await page.goto('https://www.qa-practice.com/elements/input/simple');

    // 2. Locate the "Text string" input field
    const inputField = page.locator('input[name="text_string"]');

    // 3. Enter a valid text string (contains letters, numbers, underscore, hyphen)
    await inputField.fill('test-input_123');

    // 4. Press Enter key to submit
    await inputField.press('Enter');

    // Expected: Page displays the submitted text
    await expect(page.locator('#result')).toContainText('test-input_123');
  });

  test('Validate Empty Input Rejection', async ({ page }) => {
    // 1. Navigate to text input page
    await page.goto('https://www.qa-practice.com/elements/input/simple');

    // 2. Locate the "Text string" input field and leave it empty
    const inputField = page.locator('input[name="text_string"]');

    // 3. Press Enter key to submit
    await inputField.press('Enter');

    // Expected: Validation error appears or form does not submit
    // Check for HTML5 validation message
    const validationMessage = await inputField.evaluate((el: HTMLInputElement) => el.validationMessage);
    expect(validationMessage).toBeTruthy();
  });

  test('Validate Minimum Length Requirement', async ({ page }) => {
    // 1. Navigate to text input page
    await page.goto('https://www.qa-practice.com/elements/input/simple');

    // 2. Locate the "Text string" input field
    const inputField = page.locator('input[name="text_string"]');

    // 3. Enter a single character
    await inputField.fill('a');

    // 4. Press Enter key to submit
    await inputField.press('Enter');

    // Expected: Validation prevents submission (result element should not appear)
    // Wait a moment to ensure no result appears
    await page.waitForTimeout(1000);
    await expect(page.locator('#result')).not.toBeVisible();
  });

  test('Validate Maximum Length Requirement', async ({ page }) => {
    // 1. Navigate to text input page
    await page.goto('https://www.qa-practice.com/elements/input/simple');

    // 2. Locate the "Text string" input field
    const inputField = page.locator('input[name="text_string"]');

    // 3. Enter a string with 26 characters
    await inputField.fill('abcdefghijklmnopqrstuvwxyz');

    // 4. Press Enter key to submit
    await inputField.press('Enter');

    // Expected: Validation prevents submission (result element should not appear)
    // Wait a moment to ensure no result appears
    await page.waitForTimeout(1000);
    await expect(page.locator('#result')).not.toBeVisible();
  });
});
