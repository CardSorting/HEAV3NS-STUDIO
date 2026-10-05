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

  test('code App Store page loads and displays hero card with split download and terminal pill', async ({ page }) => {
    const res = await page.goto('/code');
    expect(res?.status()).toBe(200);
    await expect(page.locator('#app-title')).toContainText('HEAV3NS-CODE');
    await expect(page.locator('#get-app-button')).toBeVisible();

    // Verify In-Hero Fast Terminal Installer Pill
    const terminalCmd = page.locator('.store-hero-terminal__cmd');
    await expect(terminalCmd).toContainText('curl -fsSL https://heav3ns.com/install.sh | bash');

    // Verify Split Button Dropdown Toggle
    const dropdownToggle = page.locator('.store-split-btn-toggle');
    await dropdownToggle.click();
    await expect(page.locator('.store-dropdown-menu')).toBeVisible();
    await expect(page.locator('.store-dropdown-menu')).toContainText('Apple Silicon DMG');
    await expect(page.locator('.store-dropdown-menu')).toContainText('Standalone ZIP');

    // Verify Sticky Sub-Nav
    const subnav = page.locator('.store-subnav');
    await expect(subnav).toBeVisible();
    await expect(subnav.locator('.store-subnav__pills')).toContainText('OVERVIEW');
    await expect(subnav.locator('.store-subnav__pills')).toContainText('INTERFACE');
    await expect(subnav.locator('.store-subnav__pills')).toContainText("WHAT'S NEW");
  });

  test('code App Store modal opens with keyboard shortcut and supports tab switching', async ({ page }) => {
    await page.goto('/code');

    // Press '?' to trigger modal
    await page.keyboard.press('?');
    const modal = page.locator('.store-modal-card');
    await expect(modal).toBeVisible();
    await expect(modal.locator('#modal-title')).toContainText('Get HEAV3NS-CODE');

    // Switch to Terminal Tab via keyboard '2'
    await page.keyboard.press('2');
    await expect(modal.locator('.code-block-wrap code').first()).toContainText('curl -fsSL https://heav3ns.com/install.sh | bash');

    // Switch to Gatekeeper Tab via keyboard '3'
    await page.keyboard.press('3');
    await expect(modal.locator('.code-block-wrap code').first()).toContainText('xattr -cr /Applications/HEAV3NS-CODE.app');

    // Close modal via Escape
    await page.keyboard.press('Escape');
    await expect(modal).not.toBeVisible();
  });

  test('direct download page loads and displays release links and one-liner installer', async ({ page }) => {
    const res = await page.goto('/download');
    expect(res?.status()).toBe(200);
    await expect(page.locator('h1')).toContainText('HEAV3NS-CODE');
    await expect(page.locator('a[href*="HEAV3NS-CODE-latest.dmg"]')).toBeVisible();
    await expect(page.locator('pre code').first()).toContainText('curl -fsSL https://heav3ns.com/install.sh | bash');
  });
});
