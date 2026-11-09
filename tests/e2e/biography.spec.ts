import AxeBuilder from '@axe-core/playwright';
import { test, expect } from '@playwright/test';

test.describe('Character biography reading and interactions', () => {
  test('fragment links preserve history, track reading, and leave normal keys alone', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/board/majo');
    const contents = page.getByRole('navigation', { name: 'On this page', exact: true });
    await contents.getByRole('link', { name: 'Responsibilities', exact: true }).click();
    await expect(page).toHaveURL(/#responsibilities$/);
    await expect(
      contents.getByRole('link', { name: 'Responsibilities', exact: true }),
    ).toHaveAttribute('aria-current', 'location');
    await contents.getByRole('link', { name: 'Origins', exact: true }).click();
    await page.goBack();
    await expect(page).toHaveURL(/#responsibilities$/);
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('c');
    await page.keyboard.press('m');
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await expect(page).toHaveURL(/#responsibilities$/);
    await page.goto('/board/majo#identity-instances');
    await expect(
      contents.getByRole('link', { name: 'Identity across instances', exact: true }),
    ).toHaveAttribute('aria-current', 'location');
    const top = await page
      .locator('#identity-instances')
      .evaluate((element) => element.getBoundingClientRect().top);
    expect(top).toBeGreaterThanOrEqual(0);
    expect(top).toBeLessThan(160);
  });

  test('mobile contents collapses after navigation and stays above the selected section', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/board/majo');
    const toggle = page.getByRole('button', { name: /On this page/ });
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await page
      .getByRole('navigation', { name: 'On this page', exact: true })
      .getByRole('link', { name: 'Visual identity', exact: true })
      .click();
    await expect(page).toHaveURL(/#visual-identity$/);
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(toggle).toContainText('Visual identity');
    const sectionTop = await page
      .locator('#visual-identity')
      .evaluate((element) => element.getBoundingClientRect().top);
    const navBottom = await toggle.evaluate((element) => element.getBoundingClientRect().bottom);
    expect(sectionTop).toBeGreaterThanOrEqual(navBottom);
    await toggle.click();
    await page.keyboard.press('Escape');
    await expect(toggle).toBeFocused();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    for (const width of [320, 760, 900, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
      ).toBe(true);
    }
  });

  test('biography artwork leads to the canonical gallery', async ({ page }) => {
    await page.goto('/board/majo#visual-identity');
    await page.getByRole('link', { name: 'Explore character artwork', exact: true }).click();
    await expect(page).toHaveURL(/gallery#majo-gallery-title$/);
    await expect(
      page.getByRole('heading', { name: 'The visual collection', exact: true }),
    ).toBeInViewport();
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await page.goBack();
    await expect(page).toHaveURL(/majo#visual-identity$/);
  });

  test('clipboard success and denial produce useful feedback', async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: {
          writeText: async (text: string) => {
            sessionStorage.setItem('biography-copied-text', text);
          },
        },
      });
    });
    await page.goto('/board/majo#origins');
    await page.getByRole('button', { name: 'Copy profile link', exact: true }).click();
    await expect(
      page.getByRole('status').filter({ hasText: 'Copied to clipboard.' }),
    ).toBeVisible();
    expect(await page.evaluate(() => sessionStorage.getItem('biography-copied-text'))).toMatch(
      /\/board\/majo$/,
    );
    await page.getByText('Commission record & citation', { exact: true }).click();
    await page.getByRole('button', { name: 'Copy citation', exact: true }).click();
    expect(await page.evaluate(() => sessionStorage.getItem('biography-copied-text'))).toContain(
      'COMM-2026-10-11-DIR-001',
    );
    await page.evaluate(() => {
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: {
          writeText: async () => {
            throw new Error('Permission denied');
          },
        },
      });
    });
    await page.getByRole('button', { name: 'Copy fingerprint', exact: true }).click();
    await expect(page.getByRole('status').filter({ hasText: 'Copy failed.' })).toContainText(
      'Select the text below',
    );
  });

  test('reading, details, and print remain complete without duplicate summaries', async ({
    page,
  }) => {
    await page.goto('/board/majo');
    await expect(page.locator('#responsibilities h3')).toHaveCount(5);
    const scope = page.locator('#responsibilities details').first();
    await scope.locator('summary').click();
    await expect(scope.getByText('Operational dispatch cadences', { exact: true })).toBeVisible();
    await scope.locator('summary').click();
    await page.emulateMedia({ media: 'print' });
    await expect(scope.getByText('Operational dispatch cadences', { exact: true })).toBeVisible();
    await expect(page.getByText('COMM-2026-10-11-DIR-001', { exact: true })).toBeVisible();
    await expect(page.locator('.bio-contents')).not.toBeVisible();
    await expect(page.locator('.bio-article')).toHaveCSS('color', 'rgb(17, 17, 17)');
  });

  test('the reading surface meets automated accessibility checks on desktop and mobile', async ({
    page,
  }) => {
    await page.goto('/board/majo');
    for (const width of [1440, 390]) {
      await page.setViewportSize({ width, height: 900 });
      const result = await new AxeBuilder({ page })
        .include('.bio-surface')
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
        .analyze();
      expect(result.violations).toEqual([]);
    }
  });

  test('biography and mobile contents remain readable without JavaScript', async ({ browser }) => {
    const context = await browser.newContext({
      javaScriptEnabled: false,
      reducedMotion: 'reduce',
      viewport: { width: 390, height: 844 },
    });
    const page = await context.newPage();
    await page.goto('http://localhost:3016/board/majo');
    const contents = page.getByRole('navigation', { name: 'On this page', exact: true });
    await expect(contents.getByRole('link', { name: 'Origins', exact: true })).toBeVisible();
    await contents.getByRole('link', { name: 'Origins', exact: true }).click();
    await expect(page).toHaveURL(/#origins$/);
    await page.locator('.bio-commission summary').click();
    await expect(page.getByText('COMM-2026-10-11-DIR-001', { exact: true })).toBeVisible();
    await context.close();
  });

  test('directory navigation does not introduce conflicting biography styles', async ({ page }) => {
    await page.goto('/board');
    await page
      .locator('.member-card')
      .filter({ hasText: 'MAJO' })
      .getByRole('link', { name: 'Read biography', exact: true })
      .click();
    await expect(page).toHaveURL(/\/board\/majo$/);
    await expect(page.locator('.bio-breadcrumbs')).toHaveCSS('font-size', '14px');
    await expect(page.locator('.bio-profile__portrait img')).toHaveCount(1);
  });
});
