import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { mkdir } from 'node:fs/promises';

// Accept an existing Playwright installation; no application dependency required.
const { chromium } = createRequire(import.meta.url)(process.argv[2] || 'playwright');
const browser = await chromium.launch({ channel: 'msedge', headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const errors = [];
page.on('pageerror', error => errors.push(error.message));
await mkdir('tmp/browser-qa', { recursive: true });
try {
  await page.goto(process.argv[3] || 'http://127.0.0.1:5173/', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.locator('h1').waitFor({ timeout: 60000 });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: 'tmp/browser-qa/desktop.png', fullPage: true });
  await page.screenshot({ path: 'tmp/browser-qa/desktop-top.png' });
  assert.equal(await page.locator('h1').count(), 1);
  assert.equal(await page.locator('.case-card').count(), 7);
  assert.equal(await page.getByRole('link', { name: 'Visit Twinly for Windows website', exact: true }).getAttribute('href'), 'https://www.twinly.tech/');
  const trigger = page.getByRole('button', { name: 'Read case study', exact: true }).first();
  await trigger.click();
  assert.ok(await page.getByRole('dialog').isVisible());
  assert.equal(await page.locator('.dialog-content section').count(), 6);
  assert.match(await page.locator('#detail-title').innerText(), /CareCall/);
  await page.screenshot({ path: 'tmp/browser-qa/case-study.png' });
  await page.keyboard.press('Escape');
  assert.ok(!await page.locator('dialog').isVisible());
  assert.equal(await trigger.evaluate(element => element === document.activeElement), true);
  await page.getByRole('button', { name: /^Professional/ }).click();
  assert.equal(await page.locator('.case-card').count(), 4);
  await page.getByRole('button', { name: /^Projects/ }).click();
  assert.equal(await page.locator('.case-card').count(), 3);
  await page.getByRole('button', { name: /^All work/ }).click();
  await page.getByRole('button', { name: /A response is not a completed task/ }).click();
  assert.equal(await page.locator('.note-body p').count(), 3);
  await page.getByRole('button', { name: /Explore the related case study/ }).click();
  assert.match(await page.locator('#detail-title').innerText(), /Production AI agents/);
  await page.getByRole('button', { name: 'Close detail', exact: true }).click();
  await page.locator('.gallery-reserve').scrollIntoViewIfNeeded();
  await page.getByRole('button', { name: 'Next photo', exact: true }).click();
  assert.match(await page.locator('.gallery-controls').innerText(), /02 \/ 05/);
  await page.getByRole('button', { name: 'Play photo slideshow', exact: true }).click();
  assert.ok(await page.getByRole('button', { name: 'Pause photo slideshow', exact: true }).isVisible());
  await page.getByRole('button', { name: 'Pause photo slideshow', exact: true }).click();
  const resume = await page.request.get(new URL('/Labhesh-Mahajan-Resume.pdf', page.url()).href);
  assert.equal(resume.status(), 200);
  assert.ok((await resume.body()).subarray(0, 4).toString() === '%PDF');

  for (const width of [1440, 1024, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(200);
    const size = await page.evaluate(() => ({ width: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth }));
    assert.ok(size.scroll <= size.width + 1, 'Horizontal overflow at ' + width + ': ' + JSON.stringify(size));
    if (width === 390) {
      await page.screenshot({ path: 'tmp/browser-qa/mobile.png', fullPage: true });
      await page.getByRole('button', { name: 'Open navigation', exact: true }).click();
      assert.ok(await page.getByRole('navigation', { name: 'Mobile navigation' }).isVisible());
      await page.keyboard.press('Escape');
      assert.ok(!await page.getByRole('navigation', { name: 'Mobile navigation' }).count());
    }
  }
  await page.emulateMedia({ reducedMotion: 'reduce' });
  assert.equal(await page.locator('.signal').first().evaluate(element => getComputedStyle(element).animationName), 'none');
  assert.deepEqual(errors, []);
  console.log('Browser checks passed: case studies, focus restoration, filters, notes, slider, resume, mobile navigation, 5 viewport widths, reduced motion, and no page errors.');
} finally {
  await browser.close();
}
