import { expect, test, type Page } from '@playwright/test';

const banner = (page: Page) => page.getByRole('region', { name: 'Cookie consent' });

test('cookie consent is explicit, remembered and reversible', async ({ page }) => {
  await page.goto('/');

  await expect(banner(page)).toBeVisible();

  // No analytics script exists before a choice is made.
  await expect(page.locator('script[src*="googletagmanager"]')).toHaveCount(0);

  await page.getByRole('button', { name: 'Essential only' }).click();
  await expect(banner(page)).toHaveCount(0);
  expect(
    await page.evaluate(() => window.localStorage.getItem('copycat-cookie-consent'))
  ).toBe('essential');

  // The choice survives a reload and is not asked again.
  await page.reload();
  await expect(banner(page)).toHaveCount(0);

  // Visitors can change their mind from the footer.
  await page.getByRole('button', { name: 'Cookie settings' }).click();
  await expect(banner(page)).toBeVisible();

  await page.getByRole('button', { name: 'Accept all' }).click();
  await expect(banner(page)).toHaveCount(0);
  expect(
    await page.evaluate(() => window.localStorage.getItem('copycat-cookie-consent'))
  ).toBe('all');

  // No GA ID is configured in tests, so accepting still loads nothing.
  await expect(page.locator('script[src*="googletagmanager"]')).toHaveCount(0);
});

test('the banner never covers the checkout submit button', async ({ page }) => {
  await page.goto('/catalog/injection-tapes/signature-injection-tape-in-extensions');
  await page.getByRole('button', { name: /^Add to bag/ }).click();
  await page.getByRole('link', { name: 'Proceed to Checkout' }).click();
  await expect(page).toHaveURL(/\/checkout$/);

  const submit = page.getByRole('button', { name: /Continue to secure payment/ });
  await submit.scrollIntoViewIfNeeded();

  const bannerBox = await banner(page).boundingBox();
  const submitBox = await submit.boundingBox();
  expect(bannerBox).not.toBeNull();
  expect(submitBox).not.toBeNull();

  // Space is reserved under the page, so the button stays fully above the banner.
  expect(submitBox!.y + submitBox!.height).toBeLessThanOrEqual(bannerBox!.y + 1);
});
