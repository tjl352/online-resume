import { expect, test } from '@playwright/test';

test('homepage renders core resume sections', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Thomas Lee' })).toBeVisible();
  await expect(page.getByRole('heading', { level: 2, name: 'Senior Full-Stack Developer & SDET' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Core Skills' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Featured Projects' })).toBeVisible();
});

test('resume download links point to static assets', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('link', { name: /Download PDF/i })).toHaveAttribute('href', './resume/Thomas-Lee-Resume.pdf');
  await expect(page.getByRole('link', { name: /Download Word/i })).toHaveAttribute('href', './resume/Thomas-Lee-Resume.docx');
});

test('contact section is reachable', async ({ page }) => {
  await page.goto('/#contact');
  await expect(page.locator('#contact')).toBeVisible();
  await expect(page.getByText('your.email@example.com')).toBeVisible();
});
