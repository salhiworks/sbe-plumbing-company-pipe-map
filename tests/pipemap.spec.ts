import { expect, test } from '@playwright/test';
import { sideways } from './site';

// The pipe map (Bore & Bend's signature): a list of stops on three lines, each a
// link that starts the request form at the right service and place.
test('the pipe map lists nine stops, each linking to the form with its service', async ({ page }) => {
  await page.goto('/');
  const map = page.locator('#pipe-map');
  await expect(map.getByRole('heading', { level: 2, name: 'Where’s the problem?' })).toBeVisible();
  const stops = map.locator('.pipemap-stops > li');
  await expect(stops).toHaveCount(9);
  await expect(map.getByRole('link', { name: /^Kitchen sink/ })).toHaveAttribute('href', '/quote/?service=kitchen-plumbing&where=kitchen-sink');
  await expect(map.getByRole('link', { name: /^Drain/ })).toHaveAttribute('href', '/quote/?service=drains-blockages&where=drain');
  await expect(map.getByRole('link', { name: /^Cylinder/ })).toHaveAttribute('href', /service=hot-water-cylinders/);
});

test('a stop opens the form with the service chosen and the place answered', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.locator('#pipe-map').getByRole('link', { name: /^Toilet/ }).click();
  await expect(page).toHaveURL(/service=repairs-leaks&where=wc/);
  await expect(page.getByRole('radio', { name: /Repairs and leaks/ })).toBeChecked();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.locator('.job-ticket')).toContainText('From the pipe map Toilet');
  await expect(page.getByRole('group', { name: 'Where is the problem?' }).getByRole('radio', { name: 'Toilet' })).toBeChecked();
});

test('the map turns upright on a phone, with every stop in reach and nothing sideways', async ({ page }) => {
  for (const width of [390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const first = await page.locator('.pipemap-stops > li').first().boundingBox();
    const second = await page.locator('.pipemap-stops > li').nth(1).boundingBox();
    expect(second!.y).toBeGreaterThan(first!.y + 40); // stacked, not side by side
    expect(await sideways(page)).toBeLessThanOrEqual(0);
    for (const link of await page.locator('.stop-link').all()) expect((await link.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  }
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const a = await page.locator('.pipemap-stops > li').first().boundingBox();
  const b = await page.locator('.pipemap-stops > li').nth(1).boundingBox();
  expect(Math.abs(a!.y - b!.y)).toBeLessThan(2); // side by side on a wide screen
});

test('the safety notice is on the home, request and contact pages, and promises no emergency service', async ({ page }) => {
  for (const path of ['/', '/quote/', '/contact/']) {
    await page.goto(path);
    const notice = page.locator('aside.safety');
    await expect(notice).toBeVisible();
    await expect(notice).toContainText('Not an emergency line');
    await expect(notice).toContainText('stopcock');
    await expect(notice).toContainText('0800 111 999');
  }
  for (const path of ['/', '/services/', '/quote/', '/about/']) {
    await page.goto(path);
    expect(await page.locator('main').innerText(), path).not.toMatch(/24\s*\/\s*7|24 hours|emergency call-?out|guarantee|certified|accredited|years of experience/i);
  }
});
