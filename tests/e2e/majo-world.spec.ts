import AxeBuilder from '@axe-core/playwright';
import { test, expect } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';

const review = path.resolve('.impeccable/review/majo-world');

test.describe('MAJO story, film, and gallery', () => {
  test('directory reference actions reuse the gallery viewer and its scoped styles', async ({
    page,
  }) => {
    await page.goto('/board');
    await page.keyboard.press('d');
    const dialog = page.getByRole('dialog', { name: 'Character sheet', exact: true });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveCSS('background-color', 'rgb(7, 8, 7)');
    await expect(page.getByRole('button', { name: 'Close image viewer' })).toBeFocused();
    await page.keyboard.press('ArrowRight');
    await expect(
      page.getByRole('dialog', { name: 'Official portrait', exact: true }),
    ).toBeVisible();
    await page.keyboard.press('ArrowRight');
    await expect(
      page.getByRole('dialog', { name: 'Institutional banner', exact: true }),
    ).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0);
  });

  test('profile navigation uses real routes and preserves browser history', async ({ page }) => {
    await page.goto('/board/majo');
    const navigation = page.getByRole('navigation', { name: 'MAJO profile', exact: true });
    await expect(navigation.getByRole('link', { name: 'Biography', exact: true })).toHaveAttribute(
      'aria-current',
      'page',
    );
    await navigation.getByRole('link', { name: 'Story', exact: true }).click();
    await expect(page).toHaveURL(/\/board\/majo\/story$/);
    await expect(navigation.getByRole('link', { name: 'Story', exact: true })).toHaveAttribute(
      'aria-current',
      'page',
    );
    await navigation.getByRole('link', { name: 'Gallery', exact: true }).click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Gallery');
    await expect(page.locator('.majo-global-trigger-container')).toHaveCount(0);
    await page.goBack();
    await expect(page).toHaveURL(/\/story$/);
    await page
      .getByRole('navigation', { name: 'Story chapters' })
      .getByRole('link', { name: 'The London residence', exact: true })
      .click();
    await expect(page).toHaveURL(/#open-table$/);
    await expect(page.locator('#open-table')).toBeInViewport();
    await expect(page.getByRole('complementary', { name: 'Story sources' })).toContainText(
      'imagined setting',
    );
  });

  test('gallery filtering, native focus containment, paging, and Escape work together', async ({
    page,
  }) => {
    await page.goto('/board/majo/gallery');
    const gallery = page.getByRole('region', { name: 'The visual collection' });
    await expect(gallery.locator('figure')).toHaveCount(6);
    await gallery.getByRole('button', { name: 'Scenes', exact: true }).click();
    await expect(gallery.getByRole('status')).toHaveText('3 images');
    const opener = gallery.getByRole('link', { name: 'View The Salt Basin', exact: true });
    await opener.click();
    await expect(page.getByRole('dialog', { name: 'The Salt Basin', exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Close image viewer' })).toBeFocused();
    await page.keyboard.press('Shift+Tab');
    expect(await page.evaluate(() => !!document.activeElement?.closest('dialog'))).toBe(true);
    await page.keyboard.press('ArrowRight');
    await expect(
      page.getByRole('dialog', { name: 'The London residence', exact: true }),
    ).toBeVisible();
    await expect(page.locator('dialog').getByRole('status')).toHaveText('2 of 3');
    await page.locator('dialog').getByRole('button', { name: 'Next image' }).click();
    await expect(
      page.locator('dialog').getByRole('link', { name: /Open full resolution/ }),
    ).toHaveAttribute('href', /night-archive-v2\.png$/);
    const accessibility = await new AxeBuilder({ page })
      .include('dialog')
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(accessibility.violations).toEqual([]);
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await expect(opener).toBeFocused();
    expect(await page.evaluate(() => document.body.style.overflow)).not.toBe('hidden');
    await gallery.getByRole('button', { name: 'Character references', exact: true }).click();
    await expect(gallery.locator('figure')).toHaveCount(3);
    await expect(
      gallery.getByRole('link', { name: 'View Character sheet', exact: true }),
    ).toBeVisible();
  });

  test('the actual film stays idle until requested, plays, and seeks to chapters', async ({
    page,
    request,
  }) => {
    const filmRequests: string[] = [];
    page.on('request', (request) => {
      if (request.url().endsWith('same-sky.mp4')) filmRequests.push(request.url());
    });
    await page.goto('/board/majo/gallery');
    const video = page.locator('video');
    await expect(video).toHaveAttribute('preload', 'none');
    expect(filmRequests).toHaveLength(0);
    await page.getByRole('button', { name: /0:20 A seat at the table/ }).click();
    await expect
      .poll(() => video.evaluate((element: HTMLVideoElement) => element.readyState))
      .toBeGreaterThanOrEqual(2);
    expect(await video.evaluate((element: HTMLVideoElement) => element.duration)).toBeCloseTo(
      54,
      1,
    );
    await expect
      .poll(() => video.evaluate((element: HTMLVideoElement) => element.currentTime))
      .toBeGreaterThanOrEqual(20);
    await expect
      .poll(() => video.evaluate((element: HTMLVideoElement) => element.paused))
      .toBe(false);
    const time = await video.evaluate((element: HTMLVideoElement) => element.currentTime);
    await expect
      .poll(() => video.evaluate((element: HTMLVideoElement) => element.currentTime))
      .toBeGreaterThan(time + 0.3);
    await page.getByRole('button', { name: /0:36 Leave the future open/ }).click();
    await expect
      .poll(() => video.evaluate((element: HTMLVideoElement) => element.currentTime))
      .toBeGreaterThanOrEqual(36);
    await video.press('Space');
    await expect
      .poll(() => video.evaluate((element: HTMLVideoElement) => element.paused))
      .toBe(true);
    await page.getByRole('button', { name: 'Play film', exact: true }).click();
    await expect
      .poll(() => video.evaluate((element: HTMLVideoElement) => element.paused))
      .toBe(false);
    expect(
      await video.evaluate((element: HTMLVideoElement) => element.currentTime),
    ).toBeGreaterThanOrEqual(36);
    await video.press('Space');
    await page.getByText('Read the descriptive transcript', { exact: true }).click();
    await expect(
      page.getByText('Soft instrumental music plays throughout. There is no spoken dialogue.', {
        exact: true,
      }),
    ).toBeVisible();
    const captions = await request.get('/media/majo/same-sky.vtt');
    expect(captions.ok()).toBe(true);
    expect(await captions.text()).toContain('WEBVTT');
    const range = await request.get('/media/majo/same-sky.mp4', {
      headers: { Range: 'bytes=0-1023' },
    });
    expect(range.status()).toBe(206);
    expect((await range.body()).length).toBe(1024);
  });

  test('a missing film has a useful error, reload, and download path', async ({ page }) => {
    await page.route('**/media/majo/same-sky.mp4', (route) => route.abort());
    await page.goto('/board/majo/gallery');
    await page.getByRole('button', { name: /0:00 A place to begin/ }).click();
    await expect(page.getByRole('alert')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Reload film' })).toBeVisible();
    await expect(page.getByRole('link', { name: /Download film/ }).first()).toHaveAttribute(
      'href',
      '/media/majo/same-sky.mp4',
    );
  });

  test('desktop, mobile, and narrow layouts are accessible and produce review captures', async ({
    page,
  }) => {
    await mkdir(review, { recursive: true });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    for (const route of ['gallery', 'story']) {
      await page.goto(`/board/majo/${route}`);
      for (const width of [1440, 390, 320, 768, 1312]) {
        await page.setViewportSize({ width, height: width === 1312 ? 644 : 900 });
        expect(
          await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
        ).toBe(true);
        if (width === 1440 || width === 390) {
          const accessibility = await new AxeBuilder({ page })
            .include('.bio-surface')
            .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
            .analyze();
          expect(accessibility.violations).toEqual([]);
          await page.locator('.majo-world-intro').scrollIntoViewIfNeeded();
          await page.evaluate(() => window.scrollTo(0, 0));
          await page.screenshot({
            path: path.join(review, `${route}-${width === 1440 ? 'desktop' : 'mobile'}-top.png`),
          });
          await page.screenshot({
            path: path.join(review, `${route}-${width === 1440 ? 'desktop' : 'mobile'}.png`),
            fullPage: true,
          });
        }
        if (width === 1312) {
          await page.evaluate(() => window.scrollTo(0, 0));
          if (route === 'gallery')
            await expect(
              page.getByRole('button', { name: 'Play film', exact: true }),
            ).toBeInViewport();
          else
            await expect(page.getByRole('navigation', { name: 'Story chapters' })).toBeInViewport({
              ratio: 0.95,
            });
          await page.screenshot({ path: path.join(review, `${route}-user-1312.png`) });
        }
      }
    }
    await page.goto('/board/majo/gallery');
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.locator('.majo-gallery').scrollIntoViewIfNeeded();
    await page.screenshot({ path: path.join(review, 'gallery-collection.png') });
    await page.getByRole('link', { name: 'View The London residence', exact: true }).click();
    await page.screenshot({ path: path.join(review, 'gallery-viewer-desktop.png') });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.screenshot({ path: path.join(review, 'gallery-viewer-mobile.png') });
    await page.goto('/board/majo/story#open-table');
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.locator('#open-table .majo-story__reading').scrollIntoViewIfNeeded();
    await page.screenshot({ path: path.join(review, 'story-reading-desktop.png') });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.locator('#open-table .majo-story__reading').scrollIntoViewIfNeeded();
    await page.screenshot({ path: path.join(review, 'story-reading-mobile.png') });
  });

  test('story, native video, transcript, and image links remain useful without JavaScript', async ({
    browser,
  }) => {
    const context = await browser.newContext({
      javaScriptEnabled: false,
      viewport: { width: 390, height: 844 },
      reducedMotion: 'reduce',
    });
    const page = await context.newPage();
    await page.goto('http://localhost:3016/board/majo/story');
    await expect(page.locator('.majo-story__chapter')).toHaveCount(3);
    await page
      .getByRole('navigation', { name: 'MAJO profile' })
      .getByRole('link', { name: 'Gallery', exact: true })
      .click();
    await expect(page.locator('video')).toHaveAttribute('controls', '');
    await expect(page.getByRole('button', { name: 'Play film', exact: true })).not.toBeVisible();
    await page.getByText('Read the descriptive transcript', { exact: true }).click();
    await expect(page.getByRole('link', { name: 'Download transcript' })).toBeVisible();
    await page.getByRole('link', { name: 'View The Salt Basin', exact: true }).click();
    await expect(page).toHaveURL(/salt-basin\.png$/);
    await context.close();
  });
});
