import { expect, test } from '@playwright/test';

const PRODUCT = '/catalog/injection-tapes/signature-injection-tape-in-extensions';

// Checkout and keyboard tests run as a returning visitor: the cookie banner is
// covered by its own suite, and dismissing it here removes layout shift under
// the pointer while pages hydrate.
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    try {
      window.localStorage.setItem('copycat-cookie-consent', 'essential');
    } catch {
      // Storage unavailable: the banner still appears, nothing else changes.
    }
  });
});

test('keyboard users can skip straight to the content', async ({ page }) => {
  await page.goto('/');

  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Skip to content' });
  await expect(skip).toBeFocused();

  await skip.press('Enter');
  await expect(page).toHaveURL(/#main-content$/);
  expect(await page.evaluate(() => document.activeElement?.id)).toBe('main-content');
});

test('the bag drawer traps focus, closes on Escape and restores focus', async ({ page }) => {
  await page.goto(PRODUCT);

  const drawer = page.locator('#cart-drawer');
  await expect(drawer).toHaveAttribute('inert', '');

  const bagButton = page.getByRole('button', { name: /^Bag \(/ });
  await bagButton.click();

  // The drawer is now the only reachable surface; focus starts on its close button.
  await expect(drawer).not.toHaveAttribute('inert', '');
  await expect(page.getByRole('button', { name: 'Close cart' })).toBeFocused();

  // Shift+Tab wraps to the last control, Tab wraps back to the first.
  await page.keyboard.press('Shift+Tab');
  await expect(page.getByRole('button', { name: 'Explore Collection' })).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: 'Close cart' })).toBeFocused();

  await page.keyboard.press('Escape');
  await expect(drawer).toHaveAttribute('inert', '');
  await expect(page.getByRole('dialog', { name: 'Shopping bag' })).toHaveCount(0);
  await expect(bagButton).toBeFocused();
});

test('the mobile menu closes on Escape', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'mobile navigation only');

  await page.goto('/');
  const toggle = page.getByRole('button', { name: 'Open menu' });
  await toggle.click();
  await expect(page.getByRole('link', { name: 'Colour Match' }).first()).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'Open menu' })).toHaveAttribute(
    'aria-expanded',
    'false'
  );
});
