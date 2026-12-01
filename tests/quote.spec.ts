import { expect, test, type Page } from '@playwright/test';
import { collectErrors } from './site';

async function openForm(page: Page, query = '') {
  await page.goto('/quote/' + query, { waitUntil: 'networkidle' });
  await expect(page.getByRole('heading', { level: 2, name: /The job/ })).toBeVisible();
}
const next = (page: Page) => page.getByRole('button', { name: 'Continue' }).click();

test('from a job to a receipt: five steps, a review, and a receipt that says it is a demo', async ({ page }) => {
  const errors = collectErrors(page);
  await openForm(page);
  await expect(page.getByRole('listitem').filter({ hasText: 'The job' }).first()).toHaveAttribute('aria-current', 'step');
  await page.getByRole('radio', { name: /Hot water cylinders/ }).check();
  await next(page);

  await expect(page.getByRole('heading', { level: 2, name: /The details/ })).toBeFocused();
  await expect(page.locator('.job-ticket')).toContainText('Hot water cylinders');
  await expect(page.locator('.quote-step:not([hidden])')).toContainText('registered gas engineer');
  await page.getByRole('radio', { name: 'A mains-pressure (unvented) cylinder' }).check();
  await page.getByRole('radio', { name: 'It isn’t working properly' }).check();
  await page.getByRole('group', { name: 'What kind of property?' }).getByRole('radio', { name: 'Semi-detached house' }).check();
  await page.getByRole('group', { name: /Could you email a few photos/ }).getByRole('radio', { name: 'Yes' }).check();
  await next(page);

  await expect(page.getByRole('heading', { level: 2, name: /Where/ })).toBeFocused();
  await page.getByLabel('Area or neighbourhood').fill('Mapperley');
  await page.getByLabel(/Postcode/).fill('NG3 1AA');
  await page.getByLabel(/Anything else about the job/).fill('Lukewarm water since last week.');
  await next(page);

  await page.getByLabel('Your name').fill('Rowan Example');
  await page.getByRole('textbox', { name: /^Email/ }).fill('rowan@bore-and-bend-visitor.example');
  await page.getByRole('radio', { name: 'Email' }).check();
  await next(page);

  await expect(page.getByRole('heading', { level: 2, name: /Check and send/ })).toBeVisible();
  const review = page.locator('.review');
  await expect(review).toContainText('Hot water cylinders');
  await expect(review).toContainText('A mains-pressure (unvented) cylinder');
  await expect(review).toContainText('Mapperley, NG3 1AA');
  await expect(page.getByText('This asks for a quotation — it is not a booking.')).toBeVisible();
  await page.getByRole('button', { name: 'Send request' }).click();

  const receipt = page.locator('.receipt');
  await expect(receipt).toBeFocused();
  await expect(receipt).toContainText('Demo request recorded');
  await expect(receipt).toContainText('Demo request — it was not sent to anyone.');
  await expect(receipt.locator('.receipt-reference')).not.toBeEmpty();
  await expect(receipt).toContainText('Nothing is booked unless you accept the quotation.');
  await page.getByRole('button', { name: 'Start another request' }).click();
  await expect(page.getByRole('heading', { level: 2, name: /The job/ })).toBeVisible();
  expect(errors).toEqual([]);
});

test('water escaping now: the form says it is not an emergency line and gives the stopcock and gas advice', async ({ page }) => {
  await openForm(page, '?service=repairs-leaks');
  await next(page);
  await expect(page.locator('.notice--urgent')).toHaveCount(0);
  await page.getByRole('group', { name: 'Is water escaping right now?' }).getByRole('radio', { name: 'Yes' }).check();
  const urgent = page.locator('.notice--urgent');
  await expect(urgent).toBeVisible();
  await expect(urgent).toContainText('not an emergency line');
  await expect(urgent).toContainText('stopcock');
  await expect(urgent).toContainText('0800 111 999');
  await expect(urgent.getByRole('link', { name: 'Call 0115 496 0372' })).toBeVisible();
  await page.getByRole('group', { name: 'Is water escaping right now?' }).getByRole('radio', { name: 'No' }).check();
  await expect(urgent).toHaveCount(0);
});

test('the form never asks for uploads, and says photos come later by email', async ({ page }) => {
  await openForm(page, '?service=drains-blockages');
  await next(page);
  await expect(page.locator('input[type=file]')).toHaveCount(0);
  await expect(page.locator('.photos-note')).toContainText('No photos needed now');
  await expect(page.getByRole('group', { name: /Could you email a few photos/ })).toContainText('doesn’t take attachments');
});

test('a step cannot be skipped: the problems are listed, linked and the first one focused', async ({ page }) => {
  await openForm(page);
  await next(page);
  await expect(page.getByRole('alert')).toContainText('Choose a service.');
  await expect(page.getByRole('radio', { name: /Repairs and leaks/ })).toBeFocused();
  await page.getByRole('radio', { name: /Repairs and leaks/ }).check();
  await next(page);
  await next(page);
  await expect(page.getByRole('alert')).toContainText('Choose an option.');
  await expect(page.getByRole('group', { name: 'Where is the problem?' })).toHaveAttribute('aria-describedby', /error/);
});

test('contact details: an email or a phone is needed, and a chosen reply method needs its detail', async ({ page }) => {
  await openForm(page, '?service=kitchen-plumbing');
  await expect(page.getByRole('radio', { name: /Kitchen plumbing/ })).toBeChecked();
  await next(page);
  await page.getByRole('checkbox', { name: 'A new tap' }).check();
  await page.getByRole('group', { name: 'What kind of property?' }).getByRole('radio', { name: 'Flat or maisonette' }).check();
  await next(page);
  await page.getByLabel('Area or neighbourhood').fill('West Bridgford');
  await next(page);
  await page.getByLabel('Your name').fill('Sam Example');
  await next(page);
  await expect(page.getByRole('alert')).toContainText('Enter an email address or a phone number.');
  await page.getByRole('radio', { name: 'Phone call' }).check();
  await page.getByRole('textbox', { name: /^Email/ }).fill('sam@bore-and-bend-visitor.example');
  await next(page);
  await expect(page.getByRole('alert')).toContainText('Add your phone number, or choose another way to contact you.');
  await page.getByRole('textbox', { name: /^Phone/ }).fill('0115 496 0999');
  await next(page);
  await expect(page.getByRole('heading', { level: 2, name: /Check and send/ })).toBeVisible();
  await page.getByRole('button', { name: /Change\s*the job/ }).click();
  await expect(page.getByRole('heading', { level: 2, name: /The job/ })).toBeFocused();
});

test('while the business pauses requests, the form gives way to the phone and email', async ({ page }) => {
  await page.goto('/admin/');
  await page.getByRole('button', { name: /sign in/i }).first().click();
  await page.goto('/admin/#/settings/inquiries');
  const toggle = page.getByRole('switch', { name: 'Take requests online' });
  await expect(toggle).toBeChecked();
  await toggle.click();
  await expect(toggle).not.toBeChecked();
  await page.locator('form').filter({ has: toggle }).getByRole('button', { name: /^Save/ }).click();
  await expect(page.getByRole('status').or(page.getByRole('alert')).filter({ hasText: /saved/i }).first()).toBeVisible();
  await page.goto('/quote/', { waitUntil: 'networkidle' });
  await expect(page.getByRole('heading', { name: 'Online requests are paused' })).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('data-live-data', 'updated');
  await expect(page.locator('.quote-main').getByRole('link', { name: '0115 496 0372' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Continue' })).toHaveCount(0);
});
