import { expect, Page, test } from '@playwright/test';

interface RuntimeTelemetry {
  consoleErrors: string[];
  pageErrors: string[];
  failedRequests: string[];
  httpErrorResponses: string[];
}

function attachRuntimeMonitors(page: Page): RuntimeTelemetry {
  const telemetry: RuntimeTelemetry = {
    consoleErrors: [],
    pageErrors: [],
    failedRequests: [],
    httpErrorResponses: [],
  };

  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      telemetry.consoleErrors.push(msg.text());
    }
  });

  page.on('pageerror', (err) => {
    telemetry.pageErrors.push(err.message);
  });

  page.on('requestfailed', (req) => {
    telemetry.failedRequests.push(`${req.method()} ${req.url()} (${req.failure()?.errorText ?? 'failed'})`);
  });

  page.on('response', (res) => {
    if (res.status() >= 400) {
      telemetry.httpErrorResponses.push(`${res.status()} ${res.url()}`);
    }
  });

  return telemetry;
}

function assertCleanTelemetry(telemetry: RuntimeTelemetry): void {
  expect(telemetry.consoleErrors, 'Expected zero console.error messages').toEqual([]);
  expect(telemetry.pageErrors, 'Expected zero uncaught page errors').toEqual([]);
  expect(telemetry.failedRequests, 'Expected zero failed network requests').toEqual([]);
  expect(telemetry.httpErrorResponses, 'Expected zero HTTP >= 400 responses').toEqual([]);
}

async function waitForAppReady(page: Page): Promise<void> {
  const shell = page.locator('.app-shell');
  await expect(shell).toBeVisible();
  await expect(shell).toHaveAttribute('data-gsap-ready', 'true');
}

test.describe('Waqar («وقار») Quiet Luxury Multi-Page Storefront', () => {
  test('1. renders compact Home page with seamless visuals and zero overflow', async ({ page }) => {
    const telemetry = attachRuntimeMonitors(page);

    await page.goto('/', { waitUntil: 'networkidle' });
    await waitForAppReady(page);

    await expect(page.getByTestId('section-hero')).toBeVisible();
    await expect(page.getByTestId('section-featured')).toBeVisible();
    await expect(page.locator('.featured-card')).toHaveCount(3);
    await expect(page.getByTestId('guarantee-block')).toBeVisible();
    await expect(page.getByTestId('section-invitations')).toBeVisible();

    const docMetrics = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      scrollHeight: document.documentElement.scrollHeight,
      innerHeight: window.innerHeight,
    }));

    expect(docMetrics.scrollWidth).toBeLessThanOrEqual(docMetrics.clientWidth);
    expect(docMetrics.scrollHeight).toBeLessThan(docMetrics.innerHeight * 4.5);

    await expect
      .poll(() =>
        page.evaluate(() => {
          const imgs = Array.from(document.querySelectorAll('img'));
          return imgs.length > 0 && imgs.every((img) => img.complete && img.naturalWidth > 0);
        }),
      )
      .toBe(true);

    assertCleanTelemetry(telemetry);
  });

  test('2. toggles seamlessly between Arabic RTL and English LTR across routes', async ({ page }) => {
    const telemetry = attachRuntimeMonitors(page);

    await page.goto('/', { waitUntil: 'networkidle' });
    await waitForAppReady(page);

    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await page.getByTestId('lang-toggle').click();
    await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.getByTestId('section-hero')).toContainText('WAQAR');

    await page.getByTestId('lang-toggle').click();
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');

    assertCleanTelemetry(telemetry);
  });

  test('3. filters collection by line & season and opens dedicated Scent Detail page', async ({
    page,
    isMobile,
  }) => {
    const telemetry = attachRuntimeMonitors(page);

    await page.goto('/collection', { waitUntil: 'networkidle' });
    await waitForAppReady(page);
    await expect(page.getByTestId('perfume-card')).toHaveCount(6);

    await page.getByTestId('filter-line-eastern').click();
    await expect(page.getByTestId('perfume-card')).toHaveCount(2);

    await page.getByTestId('filter-line-all').click();
    await page.getByTestId('filter-season-summer').click();
    await expect(page.getByTestId('perfume-card')).toHaveCount(2);

    await page.getByTestId('perfume-card').first().click();
    await expect(page.getByTestId('page-scent-detail')).toBeVisible();
    await expect(page.getByTestId('detail-guarantee')).toBeVisible();

    if (isMobile) {
      await expect(page.getByTestId('mobile-buy-bar')).toBeVisible();
    } else {
      await expect(page.getByTestId('mobile-buy-bar')).toBeHidden();
    }

    await page.getByTestId('gallery-atmosphere').click();
    await page.getByTestId('gallery-bottle').click();

    await page.getByTestId('detail-size-100').click();
    await expect(page.getByTestId('detail-price')).toContainText('490');

    await page.getByTestId('detail-add-to-cart').click();
    await expect(page.getByTestId('cart-drawer')).toBeVisible();
    await expect(page.getByTestId('free-shipping-progress')).toContainText('410');
    await expect(page.getByTestId('cart-count')).toContainText('1');
    await expect(page.getByTestId('cart-delivery-fee')).toContainText('60');
    await expect(page.getByTestId('cart-grand-total')).toContainText('550');

    await page.getByTestId('delivery-canal-upper').click();
    await expect(page.getByTestId('cart-grand-total')).toContainText('585');

    await page.getByTestId('cart-checkout-btn').click();
    await expect(page.getByTestId('checkout-error')).toBeVisible();

    await page.locator('#checkout-name').fill('أحمد محمود');
    await page.locator('#checkout-phone').fill('01012345678');
    await page.locator('#checkout-address').fill('مدينة نصر، شارع عباس العقاد');
    await page.getByTestId('pay-instapay').click();
    await expect(page.getByTestId('instapay-helper')).toBeVisible();
    await page.getByTestId('cart-checkout-btn').click();

    await expect(page.getByTestId('cart-reserved')).toBeVisible();
    await expect(page.getByTestId('order-code')).toContainText('WQ-');
    await expect(page.getByTestId('cart-count')).toContainText('0');

    assertCleanTelemetry(telemetry);
  });

  test('4. completes 4-step weighted recommendation system on /finder and opens matched scent', async ({
    page,
  }) => {
    const telemetry = attachRuntimeMonitors(page);

    await page.goto('/finder', { waitUntil: 'networkidle' });
    await waitForAppReady(page);

    await page.getByTestId('choice-climate-formal-night').click();
    await page.getByTestId('choice-occasion-evening').click();
    await page.getByTestId('choice-mood-aged-oud').click();
    await page.getByTestId('choice-presence-bold').click();

    await expect(page.getByTestId('finder-results')).toBeVisible();
    await expect(page.getByTestId('finder-top-name')).toContainText('عود أصفهان');
    await expect(page.getByTestId('finder-top-score')).toContainText('%');

    await page.getByTestId('finder-preview-link').click();
    await expect(page.getByTestId('page-scent-detail')).toBeVisible();
    await expect(page.getByTestId('page-scent-detail')).toContainText('عود أصفهان');

    assertCleanTelemetry(telemetry);
  });

  test('5. renders /about packaging, FAQ accordion, and validates footer dispatch', async ({
    page,
  }) => {
    const telemetry = attachRuntimeMonitors(page);

    await page.goto('/about', { waitUntil: 'networkidle' });
    await waitForAppReady(page);
    await expect(page.getByTestId('page-about')).toBeVisible();
    await expect(page.getByTestId('about-packaging')).toBeVisible();
    await expect(page.getByTestId('about-faq')).toBeVisible();

    await page.getByTestId('faq-btn-alcohol-stains').click();
    await expect(page.getByTestId('faq-ans-alcohol-stains')).toBeVisible();

    const footer = page.getByTestId('section-waitlist');
    await footer.scrollIntoViewIfNeeded();
    const input = footer.locator('#waitlist-email');
    const btn = footer.locator('button[type="submit"]');

    await input.fill('invalid-email');
    await btn.click();
    await expect(footer.getByTestId('waitlist-error')).toBeVisible();

    await input.fill('guest@waqar-maison.example');
    await btn.click();
    await expect(footer.getByTestId('waitlist-success')).toContainText('guest@waqar-maison.example');

    assertCleanTelemetry(telemetry);
  });
});
