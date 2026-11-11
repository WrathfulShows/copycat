import { expect, test, type Page } from '@playwright/test';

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

async function addTapeToBag(page: Page, shade: string, length: string) {
  await page.goto(PRODUCT);
  await page.getByRole('button', { name: `Select shade: ${shade}`, exact: true }).click();
  await page.getByRole('button', { name: length, exact: true }).click();
  await page.getByRole('button', { name: /^Add to bag/ }).click();
  await expect(page.getByRole('link', { name: 'Proceed to Checkout' })).toBeVisible();
  await page.getByRole('link', { name: 'Proceed to Checkout' }).click();
  await expect(page).toHaveURL(/\/checkout$/);
}

async function fillDelivery(page: Page, email: string) {
  await page.getByLabel('Your name').fill('Test Stylist');
  await page.getByLabel('Salon / business').fill('Studio Test');
  await page.getByLabel('Email').fill(email);
  await page.getByLabel('Delivery address').fill('1 Test Street, Dublin 2');
  await page.getByLabel('Delivery country').selectOption('IE');
  await page.getByRole('button', { name: /Continue to secure payment/ }).click();
}

test('shades are named by their reference photo code', async ({ page }) => {
  await page.goto(PRODUCT);

  for (const code of ['#1', '#1b', '#2', '#4', '#4-8', '#8-16', '#10-60', '#60a', '#60b']) {
    await expect(
      page.getByRole('button', { name: `Select shade: ${code}`, exact: true })
    ).toBeVisible();
  }

  // No invented colour names leaked into the selector.
  await expect(page.getByRole('button', { name: /Select shade: (Ebony|Raven|Balayage)/ })).toHaveCount(0);
});

test('a trade order pays on the hosted page and settles on confirmation', async ({ page }) => {
  await addTapeToBag(page, '#1', '18"');
  await fillDelivery(page, 'paid@example.com');

  // The browser is handed to the provider's page; no card data on our origin.
  await expect(page).toHaveURL(/\/checkout\/mock-pay\?/);
  await expect(page.getByText('Development harness — no real payment')).toBeVisible();

  await page.getByRole('button', { name: /^Simulate successful payment/ }).click();

  await expect(page).toHaveURL(/\/checkout\/success\?/);
  await expect(page.getByRole('heading', { name: 'Payment received' })).toBeVisible();
  await expect(page.getByText(/Your trade order is confirmed/)).toBeVisible();
});

test('a cancelled payment never reports success', async ({ page }) => {
  await addTapeToBag(page, '#2', '20"');
  await fillDelivery(page, 'cancelled@example.com');

  await page.getByRole('button', { name: 'Simulate cancelled payment' }).click();

  await expect(page.getByRole('heading', { name: 'Order not completed' })).toBeVisible();
  await expect(page.getByText('Payment received')).toHaveCount(0);
});

test('checkout collects delivery details but no card fields', async ({ page }) => {
  await addTapeToBag(page, '#4', '16"');

  // Nothing that could be a card number, expiry or security code, anywhere.
  await expect(page.locator('input[autocomplete^="cc-"]')).toHaveCount(0);
  await expect(page.locator('input[name*="card" i]')).toHaveCount(0);
  await expect(page.locator('input[name*="cvc" i], input[name*="cvv" i]')).toHaveCount(0);

  await expect(page.getByText(/never sees or stores card/)).toBeVisible();
  await expect(page.getByRole('button', { name: /Continue to secure payment/ })).toBeEnabled();
});
