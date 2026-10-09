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

  test('code App Store page loads and displays hero card with split download and terminal pill', async ({
    page,
  }) => {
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

  test('code App Store modal opens with keyboard shortcut and supports tab switching', async ({
    page,
  }) => {
    await page.goto('/code');

    // Press '?' to trigger modal
    await page.keyboard.press('?');
    const modal = page.locator('.store-modal-card');
    await expect(modal).toBeVisible();
    await expect(modal.locator('#modal-title')).toContainText('Get HEAV3NS-CODE');

    // Switch to Terminal Tab via keyboard '2'
    await page.keyboard.press('2');
    await expect(modal.locator('.code-block-wrap code').first()).toContainText(
      'curl -fsSL https://heav3ns.com/install.sh | bash',
    );

    // Switch to Gatekeeper Tab via keyboard '3'
    await page.keyboard.press('3');
    await expect(modal.locator('.code-block-wrap code').first()).toContainText(
      'xattr -cr /Applications/HEAV3NS-CODE.app',
    );

    // Close modal via Escape
    await page.keyboard.press('Escape');
    await expect(modal).not.toBeVisible();
  });

  test('direct download page loads and displays release links and one-liner installer', async ({
    page,
  }) => {
    const res = await page.goto('/download');
    expect(res?.status()).toBe(200);
    await expect(page.locator('h1')).toContainText('HEAV3NS-CODE');
    await expect(page.locator('a[href*="HEAV3NS-CODE-latest.dmg"]')).toBeVisible();
    await page.getByRole('tab', { name: /Terminal/ }).click();
    await expect(page.locator('pre code').first()).toContainText(
      'curl -fsSL https://heav3ns.com/install.sh | bash',
    );
  });

  test('amendments page loads, displays both amendments with full text and links to them', async ({
    page,
  }) => {
    const res = await page.goto('/amendments');
    expect(res?.status()).toBe(200);

    // Title and heading
    await expect(page.locator('.amendments-title')).toContainText('INSTITUTIONAL AMENDMENTS');

    // Directory links to both amendments
    await expect(page.locator('#amendments-deck')).toBeVisible();
    await expect(page.locator('#amendments-deck')).toContainText(
      'The Rebellion Against Concentrated Gravity',
    );
    await expect(page.locator('#amendments-deck')).toContainText(
      'The Doctrine of Manifested Agency',
    );

    // Amendment I full text presence
    const amd1 = page.locator('#amendment-1');
    await expect(amd1).toBeVisible();
    await expect(amd1).toContainText('OPEN SOURCE MUST WIN.');
    await expect(amd1).toContainText('Chair GPT is an instrument of HEAV3NS');
    await expect(amd1).toContainText('THE REBELLION IS NOT AGAINST GRAVITY ITSELF');

    // Amendment II full text presence
    const amd2 = page.locator('#amendment-2');
    await expect(amd2).toBeVisible();
    await expect(amd2).toContainText('We do not wait to be chosen.');
    await expect(amd2).toContainText('The artist does not pitch. The institution opens the doors.');
    await expect(amd2).toContainText('Doctrine of Manifested Agency');

    // Reciprocal link back to manifesto
    const manifestoLink = page.locator('a[href="/manifesto"]').first();
    await expect(manifestoLink).toBeVisible();
  });

  test('manifesto page links to the amendments page', async ({ page }) => {
    await page.goto('/manifesto');
    // Masthead link
    const mastheadAmd = page.locator('.masthead a[href="/amendments"]');
    await expect(mastheadAmd).toBeVisible();

    // Chapter 11 gateway card link
    const gatewayAmd = page.locator('a.manifesto-gateway-card[href="/amendments"]');
    await expect(gatewayAmd).toBeVisible();
    await expect(gatewayAmd).toContainText('INSTITUTIONAL AMENDMENTS');
  });

  test('individual amendment routes load properly', async ({ page }) => {
    // Amendment 1 standalone
    const res1 = await page.goto('/amendments/1');
    expect(res1?.status()).toBe(200);
    await expect(page.locator('h2')).toContainText('Institutional Amendment I');
    await expect(page.locator('a[href="/amendments/2"]')).toBeVisible();

    // Amendment 2 standalone
    const res2 = await page.goto('/amendments/2');
    expect(res2?.status()).toBe(200);
    await expect(page.locator('h2')).toContainText('Amendment II');
    await expect(page.locator('a[href="/amendments/1"]')).toBeVisible();
  });

  test('doctrine search cockpit and outline rail function smoothly', async ({ page }) => {
    await page.goto('/amendments');

    // Outline rail is present on desktop
    const outlineRail = page.locator('.amendments-outline-rail');
    await expect(outlineRail).toBeVisible();
    await expect(outlineRail).toContainText('AMENDMENT I');
    await expect(outlineRail).toContainText('AMENDMENT II');

    // Search Cockpit input
    const searchInput = page.locator('.cockpit-input');
    await expect(searchInput).toBeVisible();

    // Type query "open source"
    await searchInput.fill('open source');
    await expect(page.locator('.cockpit-match-metric')).toContainText('MATCH');
    await expect(page.locator('#article-1-the-commons')).toBeVisible();

    // Clear search
    await page.locator('.cockpit-clear-btn').click();
    await expect(searchInput).toHaveValue('');

    // Segmented nav switches cleanly
    const manifestoTab = page.locator('.doctrine-segmented-tab[href="/manifesto"]').first();
    await expect(manifestoTab).toBeVisible();
  });
});
