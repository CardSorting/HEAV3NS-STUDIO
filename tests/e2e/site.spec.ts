import { test, expect } from '@playwright/test';

test.describe('HEAV3NS site navigation and rendering', () => {
  test('home page loads and renders brand masthead', async ({ page }) => {
    const res = await page.goto('/');
    expect(res?.status()).toBe(200);
    await expect(page.locator('.wordmark')).toContainText('HEAV3NS');
    await expect(page.locator('.home-masthead__identity')).toContainText('EXPERIMENTAL MEDIA LAB');
  });

  test('cinematics page loads successfully', async ({ page }) => {
    const res = await page.goto('/cinematics');
    expect(res?.status()).toBe(200);
  });

  test('manifesto page loads successfully', async ({ page }) => {
    const res = await page.goto('/manifesto');
    expect(res?.status()).toBe(200);
  });

  test('self-activate page loads successfully', async ({ page }) => {
    const res = await page.goto('/self-activate');
    expect(res?.status()).toBe(200);
  });

  test('about page loads successfully', async ({ page }) => {
    const res = await page.goto('/about');
    expect(res?.status()).toBe(200);
  });
});
