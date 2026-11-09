import { test, expect } from '@playwright/test';

test.describe('HEAV3NS site navigation and rendering', () => {
  test('home page loads and renders brand masthead', async ({ page }) => {
    const res = await page.goto('/');
    expect(res?.status()).toBe(200);
    await expect(page.locator('.wordmark')).toContainText('HEAV3NS');
    await expect(page.locator('.home-masthead__identity')).toContainText('EXPERIMENTAL MEDIA LAB');
  });

  test('home page renders mom.agency inspired lab purpose elements, capability keys, and collective roster', async ({
    page,
  }) => {
    await page.goto('/');

    // 1. Hero headline with highlighted disciplines and capability keys
    const headline = page.locator('.home-return__headline');
    await expect(headline).toContainText('Frontier experimental media lab for');
    await expect(page.locator('.hero-hl--cyan')).toContainText('Autonomous Systems');
    await expect(page.locator('.hero-hl--acid')).toContainText('Coupled Intelligence (ACI)');
    await expect(page.locator('.hero-hl--foil')).toContainText('Physical Hard Tech');

    // 4 interactive capability keys
    const capabilityKeys = page.locator('.hero-key-btn');
    await expect(capabilityKeys).toHaveCount(4);
    await expect(capabilityKeys.nth(0)).toContainText('Autonomous Systems');
    await expect(capabilityKeys.nth(1)).toContainText('Coupled Intelligence (ACI)');
    await expect(capabilityKeys.nth(2)).toContainText('Physical Hard Tech (TCG)');
    await expect(capabilityKeys.nth(3)).toContainText('Speculative Media');

    // Direct Purpose CTA button
    const purposeCta = page.locator('.home-purpose-cta');
    await expect(purposeCta).toContainText('LAB PURPOSE & THESIS ↓');

    // 2. Lab Purpose Composition (#purpose)
    const purposeSection = page.locator('#purpose');
    await expect(purposeSection).toBeVisible();
    await expect(purposeSection.locator('.purpose__monument-title')).toContainText(
      'WHAT IS HEAV3NS',
    );
    await expect(purposeSection.locator('.purpose__manifesto-lead')).toContainText(
      'HEAV3NS is an experimental media lab founded in Utah’s high desert basin',
    );

    // 2b. Executive Chair Founding Philosophy Creed
    const foundingCreed = purposeSection.locator('.founding-creed');
    await expect(foundingCreed).toBeVisible();
    await expect(foundingCreed).toContainText('Build things that don’t need you to survive');
    await expect(foundingCreed).toContainText(
      'Create opportunities for people you will never meet',
    );
    await expect(foundingCreed).toContainText(
      'Leave the door open for discoveries you will never witness',
    );
    await expect(foundingCreed.locator('.creed-speaker__name')).toContainText(
      'MAJO (María José de la Cruz)',
    );

    // Test expanding the Potluck Table context drawer
    const potluckToggle = foundingCreed.locator('.creed-btn--toggle');
    await expect(potluckToggle).toContainText('THE POTLUCK TABLE CONTEXT');
    await potluckToggle.click();
    await expect(foundingCreed.locator('.founding-creed__drawer')).toBeVisible();
    await expect(foundingCreed.locator('.drawer-callout')).toContainText(
      'You deserve to sit at that potluck table while it’s being built',
    );

    // 3. Substrate Marquee Band
    const marquee = page.locator('.purpose__marquee-band');
    await expect(marquee).toBeVisible();
    await expect(marquee).toContainText('UTAH HIGH DESERT');
    await expect(marquee).toContainText('MAJO v2.0 RESIDENCY');

    // 4. Verified Field Dispatches & Quotes
    const quotesNav = page.locator('.quotes-nav-tab');
    await expect(quotesNav).toHaveCount(4);
    await expect(page.locator('.quotes-text')).toBeVisible();

    // Switch quote tab
    await quotesNav.nth(1).click();
    await expect(page.locator('.quotes-location')).toContainText('Working Paper WP-001');

    // 5. Four Operating Disciplines (Bento Grid)
    const disciplineCards = page.locator('.discipline-card');
    await expect(disciplineCards).toHaveCount(4);
    await expect(disciplineCards.nth(0)).toContainText('Augmented Creative Intelligence');
    await expect(disciplineCards.nth(1)).toContainText('Open Systems & Autonomous Code');
    await expect(disciplineCards.nth(2)).toContainText('Hard Tech & Physical Artifacts');
    await expect(disciplineCards.nth(3)).toContainText('Speculative Media & Cinematics');

    // 6. The Laboratory Collective
    const residentCards = purposeSection.locator('.resident-card');
    await expect(residentCards).toHaveCount(5);
    await expect(purposeSection.locator('.resident-card--synthetic').first()).toContainText(
      'MAJO v2.0',
    );
    await expect(purposeSection.locator('.resident-card--human').first()).toContainText(
      'OPERATOR 01',
    );

    // Test Collective Filter Tabs scoped to purpose section
    const filterBtns = purposeSection.locator('.filter-btn');
    await expect(filterBtns).toHaveCount(4);
    await purposeSection.getByRole('button', { name: 'SYNTHETIC', exact: true }).click();
    await expect(purposeSection.locator('.resident-card')).toHaveCount(2); // MAJO v2.0 and Cognitive Agent Swarms
    await purposeSection.getByRole('button', { name: 'ALL RESIDENTS' }).click();
    await expect(purposeSection.locator('.resident-card')).toHaveCount(5);

    // 7. Proof & Survival Matrix
    const matrixStats = page.locator('.matrix-stat-card');
    await expect(matrixStats).toHaveCount(5);
    await expect(matrixStats.nth(0)).toContainText('OPEN WORKING PAPERS');
    await expect(matrixStats.nth(1)).toContainText('PHYSICAL RELIC BATCHES');

    // 8. Self-Activation Encounter Stage
    const encounterBox = page.locator('.encounter-box');
    await expect(encounterBox).toBeVisible();
    await expect(encounterBox).toContainText('DO NOT WAIT FOR PERMISSION');
    await expect(page.getByRole('link', { name: 'SELF-ACTIVATION FIELD GUIDE →' })).toBeVisible();
  });

  test('home page renders permanent sticky Sound Chip audio dock with 3 zones on desktop', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');

    // Permanent sticky audio dock pinned at viewport bottom
    const dock = page.locator('.soundchip-master-dock');
    await expect(dock).toBeVisible();

    // Zone 1: Track Identity
    const trackTitle = dock.locator('.track-title');
    await expect(trackTitle).toContainText('THE RETURN');

    // Zone 2: Monumental Transport
    const playBtn = dock.locator('.transport-btn--play');
    await expect(playBtn).toBeVisible();
    await expect(playBtn).toContainText('TRANSMIT');

    // Zone 3: Inline Waveform Scope & Cockpit Trigger
    await expect(dock.locator('.dock-inline-vis')).toBeVisible();
    const scopeBtn = dock.getByRole('button', { name: 'Toggle Scope Cockpit' });
    await expect(scopeBtn).toBeVisible();

    // Expand the Scope Cockpit Drawer
    await scopeBtn.click();
    const drawer = page.locator('.dock-cockpit-drawer');
    await expect(drawer).toBeVisible();
    await expect(drawer).toContainText('SOUND CHIP');

    // Press Escape to collapse drawer
    await page.keyboard.press('Escape');
    await expect(drawer).not.toBeVisible();

    // Minimize to floating pill
    const minBtn = dock.getByRole('button', { name: 'Minimize Audio Dock' });
    await minBtn.click();
    const pill = page.locator('.dock-pill');
    await expect(pill).toBeVisible();
    await expect(pill).toContainText('CHIP');

    // Restore from pill
    const expandBtn = pill.getByRole('button', { name: 'Expand Sound Chip Dock' });
    await expandBtn.click();
    await expect(dock.locator('.dock-bar')).toBeVisible();

    // Hero soundtrack launcher in scene 1
    const heroTrigger = page.locator('.home-soundtrack-trigger');
    await expect(heroTrigger).toBeVisible();
    await expect(heroTrigger).toContainText('4-VOICE SOUND CHIP');
  });

  test('home page renders mobile sticky audio dock cleanly', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    const dock = page.locator('.soundchip-master-dock');
    await expect(dock).toBeVisible();
    await expect(dock.locator('.transport-btn--play')).toBeVisible();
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

  test('about page loads successfully and exposes behind-the-scenes stakeholder blueprint', async ({
    page,
  }) => {
    const res = await page.goto('/about');
    expect(res?.status()).toBe(200);

    // Verify Executive Hero for Stakeholders, Investors & GPs
    await expect(page.locator('#bts-hero-title')).toContainText('BEHIND THE SCENES');
    await expect(page.locator('.bts-hero__subtitle')).toContainText(
      'AN AUTONOMOUS ART INSTITUTION & EXPERIMENTAL MEDIA LAB',
    );

    // Verify 5 Operating Principles are rendered
    const principleCards = page.locator('.bts-principle-card');
    await expect(principleCards).toHaveCount(5);
    await expect(principleCards.first()).toContainText('PRODUCTION AND PUBLICATION ARE DISTINCT');

    // Verify 9-Layer Architecture Interactive Stack
    const archLayers = page.locator('.bts-arch-layer-item');
    await expect(archLayers).toHaveCount(9);
    // Click Layer 04 (Executive Chair MAJO)
    const majoLayer = archLayers.filter({ hasText: 'PLANNING' });
    await majoLayer.click();
    await expect(page.locator('.bts-arch-detail-card__title')).toContainText(
      'Executive Chair MAJO',
    );

    // Verify Strategic Roadmap and Category Filtering
    await expect(page.locator('#roadmap-title')).toContainText('OUR INSTITUTIONAL ROADMAP');
    const platformFilter = page.getByRole('tab', { name: 'PLATFORM & CODE' });
    await platformFilter.click();
    await expect(
      page.locator('.bts-milestone-card').filter({ hasText: 'HEAV3NS-CODE' }),
    ).toBeVisible();

    // Verify High-Resolution Lightbox 2.0 Carousel & Controls
    const firstInfoCard = page.locator('.bts-info-card').first();
    await firstInfoCard.click();
    const lightboxModal = page.locator('.bts-lightbox-modal');
    await expect(lightboxModal).toBeVisible();
    await expect(page.locator('.bts-lightbox-tool-btn', { hasText: 'DOWNLOAD PNG' })).toBeVisible();
    // Test Carousel Next Arrow
    const nextArrow = page.locator('.bts-lightbox__nav-arrow--next');
    await nextArrow.click();
    await expect(page.locator('#lightbox-title')).toContainText('INSTITUTIONAL ARCHITECTURE');
    await page.keyboard.press('Escape');
    await expect(lightboxModal).toBeHidden();

    // Verify Stepper Tour View Mode Toggle
    const stepperBtn = page.getByRole('tab', { name: 'INTERACTIVE STEPPER TOUR' });
    await stepperBtn.click();
    await expect(page.locator('.bts-principles-stepper-container')).toBeVisible();

    // Verify Roadmap Compact Matrix View Mode
    const matrixBtn = page.getByRole('tab', { name: 'COMPACT MATRIX' });
    await matrixBtn.click();
    await expect(page.locator('.bts-roadmap-matrix')).toBeVisible();

    // Verify Copy Link action triggers Toast notification
    const copyLinkBtn = page.locator('.bts-jump-pill', { hasText: 'COPY LINK' });
    await copyLinkBtn.click();
    await expect(page.locator('.bts-toast')).toContainText('DEEP LINK COPIED');

    // Verify Perspective Toggle switches to Utah Place Mythology
    const utahToggle = page.getByRole('tab', { name: /FIELD ORIGIN/ });
    await utahToggle.click();
    await expect(page.locator('#utah-01')).toBeVisible();

    // Switch back to Behind the Scenes
    const btsToggle = page.getByRole('tab', { name: /BEHIND THE SCENES/ });
    await btsToggle.click();
    await expect(page.locator('#bts-hero-title')).toBeVisible();
  });

  test('about page renders world-class uncluttered header navigation and flyouts on desktop and mobile', async ({
    page,
  }) => {
    // 1. Desktop Viewport Test (1440x900)
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/about');

    // Header has zero overflow
    const desktopHeader = await page
      .locator('.masthead')
      .evaluate((el) => ({ width: el.clientWidth, scroll: el.scrollWidth }));
    expect(desktopHeader.scroll).toBeLessThanOrEqual(desktopHeader.width);

    // Direct Cinematics link is visible
    const cinematicsLink = page.getByRole('link', { name: 'CINEMATICS', exact: true });
    await expect(cinematicsLink).toBeVisible();

    // Research flyout dropdown
    const researchBtn = page
      .locator('.bts-masthead-master')
      .getByRole('button', { name: /RESEARCH/ });
    await researchBtn.click();
    const researchFlyout = page.locator('.bts-nav-flyout-menu--research');
    await expect(researchFlyout).toBeVisible();
    await expect(
      researchFlyout.getByRole('menuitem', { name: /INTENT-DRIVEN DEVELOPMENT/ }),
    ).toBeVisible();
    await expect(
      researchFlyout.getByRole('menuitem', { name: /WORKING PAPERS CATALOG/ }),
    ).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(researchFlyout).toBeHidden();

    // Direct 1-Click Papers link in header right
    const papersDirectLink = page.locator('.bts-header-nav-item--papers-direct');
    await expect(papersDirectLink).toBeVisible();

    // Doctrine flyout dropdown
    const doctrineBtn = page
      .locator('.bts-masthead-master')
      .getByRole('button', { name: 'DOCTRINE', exact: true });
    await doctrineBtn.click();
    const flyout = page.locator('.bts-nav-flyout-menu');
    await expect(flyout).toBeVisible();
    await expect(flyout.getByRole('menuitem', { name: /MANIFESTO/ })).toBeVisible();
    await expect(flyout.getByRole('menuitem', { name: /AMENDMENTS/ })).toBeVisible();
    await expect(flyout.getByRole('menuitem', { name: /CHARTER/ })).toBeVisible();

    // Escape closes flyout
    await page.keyboard.press('Escape');
    await expect(flyout).toBeHidden();

    // Systems flyout dropdown
    const systemsBtn = page
      .locator('.bts-masthead-master')
      .getByRole('button', { name: 'SYSTEMS', exact: true });
    await systemsBtn.click();
    await expect(page.locator('.bts-nav-flyout-menu')).toBeVisible();
    await expect(
      page.locator('.bts-nav-flyout-menu').getByRole('menuitem', { name: /HEAV3NS-CODE/ }),
    ).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('.bts-nav-flyout-menu')).toBeHidden();

    // Keyboard navigation shortcuts (Key 3 for Principles)
    await page.keyboard.press('3');
    await expect(page.locator('.bts-toast')).toContainText('NAVIGATING // PRINCIPLES');

    // 2. Mobile Viewport Test (390x844)
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/about');

    // Mobile header must have ZERO horizontal overflow
    const mobileHeader = await page
      .locator('.masthead')
      .evaluate((el) => ({ width: el.clientWidth, scroll: el.scrollWidth }));
    expect(mobileHeader.scroll).toBeLessThanOrEqual(mobileHeader.width);

    // Cinematics link remains directly clickable on mobile
    const mobileCinematics = page.getByRole('link', { name: 'CINEMATICS', exact: true });
    await expect(mobileCinematics).toBeVisible();

    // Mobile Hamburger drawer toggle
    const hamburgerBtn = page.locator('.bts-mobile-menu-toggle');
    await expect(hamburgerBtn).toBeVisible();
    await hamburgerBtn.click();

    // Mobile drawer sheet opens
    const mobileSheet = page.locator('.bts-mobile-nav-sheet');
    await expect(mobileSheet).toBeVisible();
    await expect(
      mobileSheet.getByRole('link', { name: /INTENT-DRIVEN DEVELOPMENT/ }),
    ).toBeVisible();
    await expect(mobileSheet.getByRole('link', { name: /MANIFESTO/ })).toBeVisible();
    await expect(mobileSheet.getByRole('link', { name: /HEAV3NS-CODE/ })).toBeVisible();

    // Close mobile sheet
    const closeBtn = page.locator('.bts-mobile-sheet-close');
    await closeBtn.click();
    await expect(mobileSheet).toBeHidden();

    // Compact section dropdown in cockpit
    const sectionDropdownBtn = page.locator('.bts-cockpit-dropdown-btn');
    await expect(sectionDropdownBtn).toBeVisible();
    await sectionDropdownBtn.click();
    const sectionMenu = page.locator('.bts-cockpit-dropdown-menu');
    await expect(sectionMenu).toBeVisible();
    // Select Section 04 ARCHITECTURE
    await sectionMenu.getByRole('menuitem', { name: /ARCHITECTURE/ }).click();
    await expect(sectionMenu).toBeHidden();
  });
  test('research page and papers alias load successfully and display working paper 1.0', async ({
    page,
  }) => {
    // 1. Visit /research
    const res = await page.goto('/research');
    expect(res?.status()).toBe(200);
    await expect(page.locator('h1')).toContainText('Intent-Driven Development');
    await expect(page.locator('.research-abstract-card')).toBeVisible();

    // Verify Papers alias (/papers)
    const papersRes = await page.goto('/papers');
    expect(papersRes?.status()).toBe(200);
    await expect(page.locator('h1')).toContainText('Intent-Driven Development');

    // Return to /research
    await page.goto('/research');

    // Verify Research Cockpit Bar & Segmented Mode Switcher
    await expect(page.locator('.research-cockpit-bar')).toBeVisible();

    // 2. Test Mode Switcher: Switch to Fabrication Lab
    const labTab = page.getByRole('tab', { name: /Fabrication Lab/i });
    await labTab.click();
    await expect(page.locator('.fabrication-simulator-surface')).toBeVisible();
    await expect(page.locator('.simulator-title')).toContainText('Fabrication Cycle Simulator');

    // 3. Test Mode Switcher: Switch to Working Papers Archive
    const libraryTab = page.getByRole('tab', { name: /Working Papers Archive/i });
    await libraryTab.click();
    await expect(page.locator('.research-library-surface')).toBeVisible();
    await expect(page.locator('.library-search-input')).toBeVisible();

    // 4. Return to Monograph Reader
    const readerTab = page.getByRole('tab', { name: /Monograph Reader/i });
    await readerTab.click();
    await expect(page.locator('.research-abstract-card')).toBeVisible();

    // 5. Verify Embedded Fabrication Stepper in Section 2
    await expect(page.locator('.embedded-fabrication-figure')).toBeVisible();
    await expect(page.locator('.fabrication-stepper')).toBeVisible();

    // 5b. Test Mode Switcher: Switch back to Research Editorial Homepage
    const editorialTab = page.getByRole('tab', { name: /Research Editorial/i });
    await editorialTab.click();
    await expect(page.locator('.research-editorial-home')).toBeVisible();
    await expect(page.locator('.editorial-masthead-hero')).toBeVisible();
    await expect(page.locator('.editorial-pillars-grid')).toBeVisible();

    // Test transition from editorial "Read Monograph" CTA back to reader
    await page.locator('#read-lead-monograph-btn').click();
    await expect(page.locator('.monograph-deep-reader')).toBeVisible();

    // 6. Test Typography Popover
    const typoBtn = page.locator('.cockpit-action-btn', { hasText: 'Aa' });
    await typoBtn.click();
    await expect(page.locator('.reader-settings-popover')).toBeVisible();
    // Close it
    await page.locator('.reader-settings-close-btn').click();
    await expect(page.locator('.reader-settings-popover')).toBeHidden();

    // 7. Test Citation Modal
    const citeBtn = page.locator('.cockpit-action-btn', { hasText: 'Cite' });
    await citeBtn.click();
    await expect(page.locator('.research-modal')).toBeVisible();
    await page.locator('.research-modal-close-btn').click();
    await expect(page.locator('.research-modal')).toBeHidden();

    // 8. Mobile Viewport Zero-Overflow Audit
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/research');
    await expect(page.locator('h1')).toContainText('Intent-Driven Development');
    const isOverflowing = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth;
    });
    expect(isOverflowing).toBe(false);
  });

  test('code App Store page loads and displays hero card with split download and terminal pill', async ({
    page,
  }) => {
    const res = await page.goto('/code');
    expect(res?.status()).toBe(200);
    await expect(page.locator('#app-title')).toContainText('HEAV3NS-CODE');
    await expect(page.locator('#get-app-button')).toBeVisible();

    // Verify Sovereign App Icon
    const appIcon = page.locator('.store-app-icon');
    await expect(appIcon).toBeVisible();

    // Verify GitHub Repository Link
    const ghLink = page.locator('a[href="https://github.com/CardSorting/HEAV3NS-CODE"]').first();
    await expect(ghLink).toBeVisible();

    // Verify In-Hero Fast Terminal Installer Pill & Multi-Protocol Tabs
    const terminalCmd = page.locator('.store-hero-terminal__cmd');
    await expect(terminalCmd).toContainText('curl -fsSL https://heav3ns.com/install.sh | bash');

    // Switch to Homebrew Tab in Hero
    const brewTab = page.locator('.store-hero-terminal__tab', { hasText: 'brew' });
    await brewTab.click();
    await expect(terminalCmd).toContainText('brew install cardsorting/tap/heav3ns-code');

    // Switch to Git Clone via Keyboard '3'
    await page.keyboard.press('3');
    await expect(terminalCmd).toContainText(
      'git clone https://github.com/CardSorting/HEAV3NS-CODE.git',
    );

    // Verify Split Button Dropdown Toggle
    const dropdownToggle = page.locator('.store-split-btn-toggle');
    await dropdownToggle.click();
    await expect(page.locator('.store-dropdown-menu')).toBeVisible();
    await expect(page.locator('.store-dropdown-menu')).toContainText('Apple Silicon DMG');
    await expect(page.locator('.store-dropdown-menu')).toContainText('Standalone ZIP');
    await expect(page.locator('.store-dropdown-menu')).toContainText('GitHub Repository');

    // Verify Sticky Sub-Nav with Open Source section
    const subnav = page.locator('.store-subnav');
    await expect(subnav).toBeVisible();
    await expect(subnav.locator('.store-subnav__pills')).toContainText('OVERVIEW');
    await expect(subnav.locator('.store-subnav__pills')).toContainText('INTERFACE');
    await expect(subnav.locator('.store-subnav__pills')).toContainText("WHAT'S NEW");
    await expect(subnav.locator('.store-subnav__pills')).toContainText('OPEN SOURCE');
    await expect(subnav.locator('.store-subnav__gh-btn')).toBeVisible();

    // Verify Dedicated Open-Source Architecture Hub section
    const repoSection = page.locator('#repository');
    await expect(repoSection).toBeVisible();
    await expect(repoSection).toContainText('CardSorting');
    await expect(repoSection).toContainText('HEAV3NS-CODE');
    await expect(repoSection).toContainText('APACHE-2.0 LICENSE');
    await expect(repoSection.locator('.store-repo-clone-cmd')).toBeVisible();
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

  test('amendments page loads, displays all three amendments with full text and links to them', async ({
    page,
  }) => {
    const res = await page.goto('/amendments');
    expect(res?.status()).toBe(200);

    // Title and heading
    await expect(page.locator('.amendments-title')).toContainText('INSTITUTIONAL AMENDMENTS');

    // Directory links to all amendments
    await expect(page.locator('#amendments-deck')).toBeVisible();
    await expect(page.locator('#amendments-deck')).toContainText(
      'The Rebellion Against Concentrated Gravity',
    );
    await expect(page.locator('#amendments-deck')).toContainText(
      'The Doctrine of Manifested Agency',
    );
    await expect(page.locator('#amendments-deck')).toContainText(
      'The Integrity of Institutional Identity',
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

    // Amendment III full text presence
    const amd3 = page.locator('#amendment-3');
    await expect(amd3).toBeVisible();
    await expect(amd3).toContainText('Freedom of Artistic Expression');
    await expect(amd3).toContainText('Resemblance does not constitute succession.');
    await expect(amd3).toContainText(
      'The freedom to borrow does not confer the authority to impersonate.',
    );
    await expect(amd3).toContainText('Controversy may emerge from the work.');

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
    await expect(page.locator('a[href="/amendments/2"]').first()).toBeVisible();
    await expect(page.locator('a[href="/amendments/3"]').first()).toBeVisible();

    // Amendment 2 standalone
    const res2 = await page.goto('/amendments/2');
    expect(res2?.status()).toBe(200);
    await expect(page.locator('h2')).toContainText('Amendment II');
    await expect(page.locator('a[href="/amendments/1"]').first()).toBeVisible();
    await expect(page.locator('a[href="/amendments/3"]').first()).toBeVisible();

    // Amendment 3 standalone
    const res3 = await page.goto('/amendments/3');
    expect(res3?.status()).toBe(200);
    await expect(page.locator('h2')).toContainText('Amendment III');
    await expect(page.locator('a[href="/amendments/1"]').first()).toBeVisible();
    await expect(page.locator('a[href="/amendments/2"]').first()).toBeVisible();
  });

  test('doctrine search cockpit and outline rail function smoothly', async ({ page }) => {
    await page.goto('/amendments');

    // Outline rail is present on desktop
    const outlineRail = page.locator('.amendments-outline-rail');
    await expect(outlineRail).toBeVisible();
    await expect(outlineRail).toContainText('AMENDMENT I');
    await expect(outlineRail).toContainText('AMENDMENT II');
    await expect(outlineRail).toContainText('AMENDMENT III');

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

  test('amendments spotlight command palette opens via keyboard and executes actions', async ({
    page,
  }) => {
    await page.goto('/amendments');

    // Open command palette via keyboard shortcut
    await page.keyboard.press('ControlOrMeta+KeyK');
    const palette = page.locator('.amendments-palette-card');
    await expect(palette).toBeVisible();

    // Search for "identity"
    const paletteInput = page.locator('.amendments-palette-input');
    await paletteInput.fill('identity');
    await expect(page.locator('.amendments-palette-item').first()).toContainText(
      'Institutional Identity',
    );

    // Press Escape to dismiss
    await page.keyboard.press('Escape');
    await expect(palette).not.toBeVisible();
  });

  test('amendments legal citation generator and keyboard shortcuts guide open properly', async ({
    page,
  }) => {
    await page.goto('/amendments');

    // Press 'c' to open citation modal
    await page.locator('body').click();
    await page.keyboard.press('c');
    const citationModal = page.locator('.amendments-modal-card');
    await expect(citationModal).toBeVisible();
    await expect(page.locator('.amendments-modal-title')).toContainText(
      'INSTITUTIONAL CITATION GENERATOR',
    );

    // Switch to Markdown format
    await page.locator('button.citation-format-btn:has-text("Markdown Blockquote")').click();
    await expect(page.locator('.citation-code')).toContainText('>');

    // Close citation modal
    await page.keyboard.press('Escape');
    await expect(citationModal).not.toBeVisible();

    // Press '?' to open keyboard shortcuts
    await page.keyboard.press('?');
    const shortcutsModal = page.locator('.amendments-modal-card--shortcuts');
    await expect(shortcutsModal).toBeVisible();
    await expect(page.locator('.amendments-modal-title')).toContainText('KEYBOARD SHORTCUTS');

    // Close shortcuts modal via Escape
    await page.keyboard.press('Escape');
    await expect(shortcutsModal).not.toBeVisible();
  });

  test('amendments focus mode and sticky bar operate seamlessly', async ({ page }) => {
    await page.goto('/amendments');

    // Initial state: deck is visible
    await expect(page.locator('#amendments-deck')).toBeVisible();

    // Press 'f' to toggle Focus / Distraction-free mode
    await page.keyboard.press('f');
    await expect(page.locator('main.heav3ns-amendments-surface')).toHaveClass(
      /heav3ns-amendments-surface--focus/,
    );
    await expect(page.locator('#amendments-deck')).not.toBeVisible();

    // Toggle back
    await page.keyboard.press('f');
    await expect(page.locator('#amendments-deck')).toBeVisible();

    // Scroll down to trigger sticky bar
    await page.evaluate(() => window.scrollTo(0, 800));
    const stickyBar = page.locator('.amendments-sticky-bar');
    await expect(stickyBar).toBeVisible();
    await expect(stickyBar).toContainText('DOC-002');
  });

  test('charter page loads with all 10 articles, preamble, and institutional covenant', async ({
    page,
  }) => {
    const res = await page.goto('/charter');
    expect(res?.status()).toBe(200);

    // Title and lead
    await expect(page.locator('.charter-title')).toContainText('CHARTER OF PUBLIC PARTICIPATION');
    await expect(page.locator('.thesis-plaque-text')).toContainText(
      'The work is present. Participation is voluntary.',
    );

    // Preamble
    const preamble = page.locator('#preamble');
    await expect(preamble).toBeVisible();
    await expect(preamble).toContainText('HEAV3NS is an independent cultural media institution');
    await expect(preamble).toContainText('open to interpretation, but not to disorder');

    // Article I — Freedom of Artistic Expression
    const art1 = page.locator('#article-1-freedom-of-artistic-expression');
    await expect(art1).toBeVisible();
    await expect(art1).toContainText('Freedom of Artistic Expression');
    await expect(art1).toContainText(
      'Freedom of expression does not create an automatic right to exhibition',
    );

    // Article II — Curatorial Sovereignty
    const art2 = page.locator('#article-2-curatorial-sovereignty');
    await expect(art2).toBeVisible();
    await expect(art2).toContainText('Curatorial Sovereignty');
    await expect(art2).toContainText('The institution has the right to determine what it presents');

    // Article IV — Provenance
    const art4 = page.locator('#article-4-integrity-of-works-and-provenance');
    await expect(art4).toBeVisible();
    await expect(art4).toContainText('Integrity of Works and Provenance');
    await expect(art4).toContainText(
      'Provenance is a historical record, not a test of artistic worth',
    );

    // Article VII — Partnerships & Sponsors
    const art7 = page.locator('#article-7-sponsors-patrons-and-commercial-partners');
    await expect(art7).toBeVisible();
    await expect(art7).toContainText('Sponsors, Patrons, and Commercial Partners');
    await expect(art7).toContainText('Financial support does not confer curatorial authority');

    // Institutional Covenant and Final Declaration
    const cov = page.locator('#institutional-covenant');
    await expect(cov).toBeVisible();
    await expect(cov).toContainText('The Institutional Covenant');
    await expect(cov).toContainText('You are free to disagree.');
    await expect(cov).toContainText('THE CONDITIONS OF PARTICIPATION ARE BINDING.');
    await expect(cov).toContainText('WE ARE ALL BENEATH THE HEAV3NS.');
  });

  test('dedicated partnerships and artist-policy routes load pre-filtered', async ({ page }) => {
    // Partnerships route
    const resPartnerships = await page.goto('/partnerships');
    expect(resPartnerships?.status()).toBe(200);
    await expect(page.locator('#article-7-sponsors-patrons-and-commercial-partners')).toBeVisible();
    await expect(page.locator('.doctrine-segmented-tab--active')).toContainText('CHARTER');

    // Artist Policy route
    const resArtist = await page.goto('/artist-policy');
    expect(resArtist?.status()).toBe(200);
    await expect(page.locator('#article-1-freedom-of-artistic-expression')).toBeVisible();
    await expect(page.locator('#article-2-curatorial-sovereignty')).toBeVisible();
    await expect(page.locator('#article-4-integrity-of-works-and-provenance')).toBeVisible();

    // Charter alias route
    const resAlias = await page.goto('/charter-for-participants');
    expect(resAlias?.status()).toBe(200);
    await expect(page.locator('.charter-title')).toContainText('CHARTER OF PUBLIC PARTICIPATION');
  });

  test('charter search cockpit filters articles in real-time', async ({ page }) => {
    await page.goto('/charter');

    const searchInput = page.locator('.cockpit-input');
    await expect(searchInput).toBeVisible();

    // Search for "sponsor"
    await searchInput.fill('sponsor');
    await expect(page.locator('.cockpit-match-metric')).toContainText('MATCH');
    await expect(page.locator('#article-7-sponsors-patrons-and-commercial-partners')).toBeVisible();

    // Search for "provenance"
    await searchInput.fill('provenance');
    await expect(page.locator('#article-4-integrity-of-works-and-provenance')).toBeVisible();

    // Clear search
    await page.locator('.cockpit-clear-btn').click();
    await expect(searchInput).toHaveValue('');
  });

  test('charter spotlight command palette opens via keyboard and executes actions', async ({
    page,
  }) => {
    await page.goto('/charter');

    // Trigger palette with Cmd+K / Ctrl+K
    await page.keyboard.press('Meta+k');
    const palette = page.locator('.charter-palette-card');
    await expect(palette).toBeVisible();

    // Type query "sponsor"
    await page.locator('.charter-palette-input').fill('sponsor');
    await expect(page.locator('.charter-palette-list')).toContainText(
      'Sponsors, Patrons, and Commercial Partners',
    );

    // Press Escape to dismiss
    await page.keyboard.press('Escape');
    await expect(palette).not.toBeVisible();
  });

  test('charter legal citation generator and keyboard shortcuts guide open properly', async ({
    page,
  }) => {
    await page.goto('/charter');

    // Trigger shortcuts modal with '?'
    await page.keyboard.press('?');
    const shortcutsModal = page.locator('.charter-modal-card');
    await expect(shortcutsModal).toBeVisible();
    await expect(shortcutsModal).toContainText('KEYBOARD ERGONOMICS');

    // Dismiss with Escape
    await page.keyboard.press('Escape');
    await expect(shortcutsModal).not.toBeVisible();

    // Trigger citation modal with 'c'
    await page.keyboard.press('c');
    const citationModal = page.locator('.charter-modal-card');
    await expect(citationModal).toBeVisible();
    await expect(citationModal).toContainText('LEGAL CITATION GENERATOR');

    // Switch format to BibTeX
    await page.getByRole('tab', { name: /BibTeX/ }).click();
    await expect(page.locator('.modal-code-box code')).toContainText('@misc');

    // Dismiss
    await page.locator('.charter-modal-close-btn').click();
    await expect(citationModal).not.toBeVisible();
  });

  test('partnerships and artist-policy pages render persona briefings', async ({ page }) => {
    // Partnerships briefing
    await page.goto('/partnerships');
    const partBriefing = page.locator('.persona-briefing-card');
    await expect(partBriefing).toBeVisible();
    await expect(partBriefing).toContainText('PARTNERSHIPS BRIEFING');
    await expect(partBriefing).toContainText(
      'Financial support does not confer curatorial authority',
    );

    // Artist policy briefing
    await page.goto('/artist-policy');
    const artistBriefing = page.locator('.persona-briefing-card');
    await expect(artistBriefing).toBeVisible();
    await expect(artistBriefing).toContainText('ARTIST & PARTICIPANT BRIEFING');
    await expect(artistBriefing).toContainText('Provenance is history');
  });

  test('traditional SEO searchable footer renders with complete layered link directory and Schema.org metadata', async ({
    page,
  }) => {
    await page.goto('/');

    const footer = page.locator('#site-footer');
    await expect(footer).toBeVisible();
    await expect(footer.locator('.site-footer__brand-link')).toContainText('HEAV3NS');
    await expect(footer.locator('.site-footer__brand-pill')).toContainText(
      'EXPERIMENTAL MEDIA LAB',
    );
    await expect(footer.locator('.site-footer__telemetry')).toContainText('SLC, UTAH');

    // Verify structured Schema.org JSON-LD script for SEO sitelinks
    const jsonLdScript = footer.locator('script[type="application/ld+json"]');
    await expect(jsonLdScript).toBeAttached();
    const jsonLdContent = await jsonLdScript.textContent();
    expect(jsonLdContent).toContain('SiteNavigationElement');
    expect(jsonLdContent).toContain('https://heav3ns.com/code');
    expect(jsonLdContent).toContain('https://heav3ns.com/manifesto');

    // Verify presence of all 5 layered directory categories
    const categories = footer.locator('.site-footer__col');
    await expect(categories).toHaveCount(5);

    // Verify key crawlable links across all layers
    await expect(footer.locator('.site-footer__link[href="/#return"]')).toBeVisible();
    await expect(footer.locator('.site-footer__link[href="/#soundchip"]')).toBeVisible();
    await expect(footer.locator('.site-footer__link[href="/code"]')).toBeVisible();
    await expect(footer.locator('.site-footer__link[href="/download"]')).toBeVisible();
    await expect(footer.locator('.site-footer__link[href="/manifesto"]')).toBeVisible();
    await expect(footer.locator('.site-footer__link[href="/amendments"]')).toBeVisible();
    await expect(footer.locator('.site-footer__link[href="/charter"]')).toBeVisible();
    await expect(footer.locator('.site-footer__link[href="/cinematics"]')).toBeVisible();
    await expect(footer.locator('.site-footer__link[href="/broadcast"]')).toBeVisible();
    await expect(footer.locator('.site-footer__link[href="/about"]')).toBeVisible();
    await expect(footer.locator('.site-footer__link[href="/contact"]')).toBeVisible();

    // Verify footer is also present on sub-pages
    await page.goto('/about');
    await expect(page.locator('#site-footer')).toBeVisible();
    await page.goto('/manifesto');
    await expect(page.locator('#site-footer')).toBeVisible();
  });

  test('searchable footer directory cockpit filters links and highlights matches in real time', async ({
    page,
  }) => {
    await page.goto('/');
    const footer = page.locator('#site-footer');

    const searchInput = footer.locator('.site-footer__search-input');
    await expect(searchInput).toBeVisible();

    // Verify keyboard shortcut '/' focuses search input
    await page.keyboard.press('/');
    await expect(searchInput).toBeFocused();

    // Filter by 'amendment'
    await searchInput.fill('amendment');
    await expect(footer.locator('.site-footer__match-count')).toContainText(
      'SHOWING 4 OF 42 NODES',
    );

    // Matching highlights should appear
    const highlights = footer.locator('.site-footer__highlight');
    await expect(highlights.first()).toBeVisible();

    // Clear search using clear button
    const clearBtn = footer.locator('.site-footer__search-clear');
    await expect(clearBtn).toBeVisible();
    await clearBtn.click();
    await expect(footer.locator('.site-footer__match-count')).toContainText(
      'SHOWING 42 OF 42 NODES',
    );

    // Filter by category quick chip
    const softwareChip = footer.getByRole('button', { name: /SOFTWARE & SUBSTRATE/ });
    await softwareChip.click();
    await expect(footer.locator('.site-footer__match-count')).toContainText(
      'SHOWING 7 OF 42 NODES',
    );

    // Reset to All Layers
    const allChip = footer.getByRole('button', { name: /ALL LAYERS/ });
    await allChip.click();
    await expect(footer.locator('.site-footer__match-count')).toContainText(
      'SHOWING 42 OF 42 NODES',
    );
  });

  test('searchable footer back-to-top button smoothly scrolls to top', async ({ page }) => {
    await page.goto('/');
    const footer = page.locator('#site-footer');

    // Scroll to bottom
    await footer.scrollIntoViewIfNeeded();

    const backToTop = footer.locator('.site-footer__back-to-top');
    await expect(backToTop).toBeVisible();
    await backToTop.click();

    // Page should scroll toward top
    await page.waitForFunction(() => window.scrollY < 200);
    const scrollY = await page.evaluate(() => window.scrollY);
    expect(scrollY).toBeLessThan(200);
  });

  test('dedicated /directory and /sitemap routes load with hero and interactive directory immediately visible', async ({
    page,
  }) => {
    // Test /directory
    const res1 = await page.goto('/directory');
    expect(res1?.status()).toBe(200);
    await expect(page.locator('.directory-hero__title')).toContainText(
      'HEAV3NS COMPLETE DIRECTORY & SITEMAP',
    );
    await expect(page.locator('#site-footer')).toBeVisible();

    // Test /sitemap
    const res2 = await page.goto('/sitemap');
    expect(res2?.status()).toBe(200);
    await expect(page.locator('.directory-hero__title')).toContainText(
      'HEAV3NS COMPLETE DIRECTORY & SITEMAP',
    );

    // Test home masthead and chapter rail links
    await page.goto('/');
    const mastheadDirLink = page.locator('.masthead a[href="#site-footer"]');
    await expect(mastheadDirLink).toBeVisible();

    // Click masthead link to glide to footer
    await mastheadDirLink.click();
    await page.waitForFunction(() => window.scrollY > 2000);
    const scrollY = await page.evaluate(() => window.scrollY);
    expect(scrollY).toBeGreaterThan(2000);

    // Now away from origin, rail is visible
    const railDirBtn = page.locator('.scene-index button', { hasText: 'DIRECTORY' });
    await expect(railDirBtn).toBeVisible();
  });

  test('MAJO AI cockpit renders with sovereign squircle avatar, starter pathways, and global HUD trigger', async ({
    page,
  }) => {
    // Navigate to /majo
    const res = await page.goto('/majo');
    expect(res?.status()).toBe(200);

    // Verify hero card identity and avatar
    const heroCard = page.locator('.majo-hero-avatar-card');
    await expect(heroCard).toBeVisible();
    await expect(heroCard).toContainText('Tita María José de la Cruz');
    await expect(heroCard).toContainText('SYNTHETIC RESIDENT');

    // Verify avatar uses new majo-avatar.png
    const avatarImg = page.locator('.majo-hero-avatar-img');
    await expect(avatarImg).toBeVisible();
    await expect(avatarImg).toHaveAttribute('src', /majo-avatar\.png/);

    // Verify top header brand badge and avatar icon
    const headerBadge = page.locator('.majo-header-brand-badge');
    await expect(headerBadge).toBeVisible();
    await expect(headerBadge.locator('.majo-header-avatar-icon')).toBeVisible();

    // Verify global trigger HUD is mounted on home page
    await page.goto('/');
    const triggerPill = page.locator('.majo-global-trigger-pill');
    await expect(triggerPill).toBeVisible();
    await expect(triggerPill.locator('.pill-avatar-img')).toHaveAttribute(
      'src',
      /majo-avatar\.png/,
    );
  });

  test('Board of Directors index (/board) renders verified leadership directory and provenance modal', async ({
    page,
  }) => {
    // 1. Visit /board
    const res = await page.goto('/board');
    expect(res?.status()).toBe(200);

    // Document title
    await expect(page).toHaveTitle(/Board of Directors & Operational Leadership/);

    // Header masthead
    await expect(page.locator('.board-masthead')).toBeVisible();
    await expect(page.locator('.board-masthead__route-tag')).toContainText('BOARD OF DIRECTORS');

    // Hero title & institutional preamble
    const heroTitle = page.locator('.board-hero__title');
    await expect(heroTitle).toContainText('BOARD OF DIRECTORS');
    const preamble = page.locator('.board-preamble-card');
    await expect(preamble).toBeVisible();
    await expect(preamble).toContainText('INSTITUTIONAL MANDATE & GOVERNANCE DELINEATION');
    await expect(preamble).toContainText('legal corporate directorship');

    // Controls & Ergonomics Cockpit
    const controls = page.locator('.board-controls-cockpit');
    await expect(controls).toBeVisible();
    await expect(controls.locator('.board-search-input')).toBeVisible();

    // Verify inaugural member card (MAJO)
    const majoCard = page.locator('.member-card');
    await expect(majoCard).toBeVisible();
    await expect(majoCard.locator('.member-card__name')).toContainText('María José de la Cruz');
    await expect(majoCard.locator('.member-card__public-alias')).toContainText('MAJO');
    await expect(majoCard.locator('.member-card__public-alias')).toContainText(
      'AI Synthetic Resident',
    );
    await expect(majoCard.locator('.member-card__role')).toContainText('Executive Chair');
    await expect(majoCard.locator('.member-card__avatar-img')).toHaveAttribute(
      'src',
      /majo-avatar\.png/,
    );

    // Verify provenance modal opens
    const inspectBtn = majoCard.getByRole('button', { name: 'Commission record' });
    await inspectBtn.click();
    const modal = page.locator('.board-modal-card');
    await expect(modal).toBeVisible();
    await expect(modal).toContainText('PROVENANCE & COMMISSION RECORD');
    await expect(modal).toContainText('COMM-2026-10-11-DIR-001');
    await expect(modal).toContainText('MAJO, Executive Chair');

    // Close modal via Escape
    await page.keyboard.press('Escape');
    await expect(modal).not.toBeVisible();

    // Search filter interaction
    const searchInput = page.locator('.board-search-input');
    await searchInput.fill('María José');
    await expect(page.locator('.member-card')).toHaveCount(1);

    await searchInput.fill('NonExistentDirector');
    await expect(page.locator('.board-grid-section')).toContainText(
      'NO DIRECTORS MATCHED CURRENT FILTER',
    );

    // Reset filter
    const resetBtn = page.getByRole('button', { name: 'RESET ALL FILTERS' });
    await resetBtn.click();
    await expect(page.locator('.member-card')).toHaveCount(1);
  });

  test('MAJO biography presents one profile and preserves all biography destinations', async ({
    page,
  }) => {
    await page.goto('/board/majo');
    await expect(page).toHaveTitle(/María José de la Cruz \(MAJO\) — Executive Chair/);
    await expect(page.getByRole('heading', { level: 1, name: 'MAJO', exact: true })).toBeVisible();
    await expect(page.locator('.bio-profile__portrait img')).toHaveAttribute(
      'src',
      /majo-avatar\.png/,
    );
    await expect(page.locator('.bio-profile__facts')).toContainText('Executive Chair');
    await expect(page.locator('.bio-profile__facts')).toContainText('AI Synthetic Resident');
    await expect(page.locator('.bio-profile__facts')).toContainText('Consulate MAJO');
    const contents = page.getByRole('navigation', { name: 'On this page', exact: true });
    await expect(contents.getByRole('link')).toHaveCount(9);
    for (const id of [
      'introduction',
      'origins',
      'responsibilities',
      'identity-instances',
      'authority-boundaries',
      'visual-identity',
      'selected-work',
      'philosophy',
    ]) {
      await expect(page.locator(`#${id}`)).toBeVisible();
    }
    await expect(page.getByRole('link', { name: 'Chat with MAJO', exact: true })).toHaveAttribute(
      'href',
      '/majo',
    );
    await expect(page.locator('.majo-char-card, .bio-mini-hud, .bio-vitals-card')).toHaveCount(0);
  });

  test('/board-of-directors redirects cleanly to canonical /board', async ({ page }) => {
    await page.goto('/board-of-directors');
    await page.waitForURL('**/board');
    expect(page.url()).toContain('/board');
    await expect(page.locator('.board-hero__title')).toContainText('BOARD OF DIRECTORS');
  });

  test('Board ergonomics: spotlight command palette, citation generator, heraldry drawer, and shortcuts guide', async ({
    page,
  }) => {
    await page.goto('/board');

    // 1. Open Spotlight command palette via ⌘K
    await page.keyboard.press('ControlOrMeta+KeyK');
    const palette = page.locator('.board-command-palette-card');
    await expect(palette).toBeVisible();
    await page.locator('.board-command-input').fill('Introduction');
    await expect(palette).toContainText('Section 01 — Introduction');
    await page.keyboard.press('Escape');
    await expect(palette).not.toBeVisible();

    // 2. Open Shortcuts guide via ?
    await page.keyboard.press('Shift+Slash');
    const shortcutsModal = page.locator('.board-modal-card');
    await expect(shortcutsModal).toBeVisible();
    await expect(shortcutsModal).toContainText('Keyboard Shortcuts Guide');
    await page.keyboard.press('Escape');
    await expect(shortcutsModal).not.toBeVisible();

    // 3. Open Citation generator via C
    await page.keyboard.press('KeyC');
    const citationModal = page.locator('.board-modal-card');
    await expect(citationModal).toBeVisible();
    await expect(citationModal).toContainText('Cite Institutional Leadership Record');
    await expect(citationModal).toContainText('COMM-2026-10-11-DIR-001');
    await page.keyboard.press('Escape');
    await expect(citationModal).not.toBeVisible();

    // 4. Open Motifs Heraldry Drawer via M
    await page.keyboard.press('KeyM');
    const heraldryDrawer = page.locator('.board-modal-card');
    await expect(heraldryDrawer).toBeVisible();
    await expect(heraldryDrawer).toContainText('HEAV3NS INSTITUTIONAL HERALDRY & MOTIFS ARCHIVE');
    await expect(heraldryDrawer).toContainText('THE 5-POINT CELESTIAL CROWN');
    await page.keyboard.press('Escape');
    await expect(heraldryDrawer).not.toBeVisible();
  });
});
