import assert from 'node:assert/strict';
import { chromium, webkit } from 'playwright';

const base = process.argv[2] ?? 'http://127.0.0.1:4691';
for (const engine of [chromium, webkit]) {
  const browser = await engine.launch();
  try {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
    await context.route('**/api/v1/site/metrika-attribution**', (route) => route.abort());
    await context.route('https://mc.yandex.ru/**', (route) => route.abort());
    await context.route('https://t.me/gromov_wedding_bot?*', (route) =>
      route.fulfill({ contentType: 'text/plain', body: 'Telegram deep link reached' }));
    const page = await context.newPage();
    await page.addInitScript(() => { window.open = () => null; });
    await page.goto(base, { waitUntil: 'domcontentloaded' });
    await page.locator('[data-pricing-package="chamber"] [data-plan-popup-open]').first().click();
    const telegram = page.locator('#plan-delivery-popup [data-wedding-call-dynamic][data-wedding-call-channel="telegram"]');
    await telegram.waitFor({ state: 'visible' });
    await telegram.click();
    await page.waitForURL(/^https:\/\/t\.me\/gromov_wedding_bot\?start=/, { timeout: 6000 });
    const target = new URL(page.url());
    assert.match(target.searchParams.get('start') || '', /__pricing_chamber$/);
    console.log(engine.name(), 'Telegram fallback opened the selected package');
  } finally {
    await browser.close();
  }
}
