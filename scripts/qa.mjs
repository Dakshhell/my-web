import puppeteer from 'puppeteer-core';
import { mkdir } from 'node:fs/promises';

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const BASE = 'http://localhost:5173';
const OUT = 'qa-shots';

const widths = process.env.QA_WIDTHS
  ? process.env.QA_WIDTHS.split(',').map(Number)
  : [360, 390, 430, 768, 1024, 1280, 1440];
const results = [];

await mkdir(OUT, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
  args: ['--hide-scrollbars', '--enable-unsafe-swiftshader', '--force-color-profile=srgb'],
});

try {
  for (const width of widths) {
    const page = await browser.newPage();
    const consoleErrors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => consoleErrors.push(`pageerror: ${err.message}`));

    await page.setViewport({ width, height: 900, deviceScaleFactor: 1 });
    await page.goto(BASE, { waitUntil: 'networkidle0', timeout: 60000 });
    await new Promise((r) => setTimeout(r, 1800));

    const metrics = await page.evaluate(() => {
      const hero = document.getElementById('home');
      const cta = [...hero.querySelectorAll('a')].find((a) =>
        a.textContent.includes('Explore Our Services'),
      );
      const logoStage = hero.querySelector('.logo-stage, .logo-canvas-shell');
      return {
        innerWidth,
        scrollWidth: document.documentElement.scrollWidth,
        bodyScrollWidth: document.body.scrollWidth,
        heroHeight: Math.round(hero.getBoundingClientRect().height),
        ctaBg: getComputedStyle(cta).backgroundColor,
        logoBox: logoStage
          ? {
              w: Math.round(logoStage.getBoundingClientRect().width),
              h: Math.round(logoStage.getBoundingClientRect().height),
              top: Math.round(logoStage.getBoundingClientRect().top),
            }
          : null,
        canvas: Boolean(document.querySelector('.logo-canvas-wrap canvas')),
        navVisible: getComputedStyle(document.querySelector('nav[aria-label="Primary"]'))
          .display,
      };
    });

    await page.screenshot({ path: `${OUT}/${width}-top.png` });

    results.push({ width, ...metrics, consoleErrors });
    await page.close();
  }

  // Interaction checks on a desktop viewport
  const page = await browser.newPage();
  const errors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
  await page.goto(BASE, { waitUntil: 'networkidle0', timeout: 60000 });
  await new Promise((r) => setTimeout(r, 2600));

  const three = await page.evaluate(() => {
    const canvas = document.querySelector('.logo-canvas-wrap canvas');
    return {
      hasCanvas: Boolean(canvas),
      canvasSize: canvas ? [canvas.width, canvas.height] : null,
      hasFallback: Boolean(document.querySelector('.logo-stage')),
      canvasNote: document.querySelector('.logo-canvas-note')?.textContent ?? null,
    };
  });
  await page.screenshot({ path: `${OUT}/1440-hero-logo.png` });

  // Lightbox
  await page.evaluate(() =>
    document.querySelector('#gallery').scrollIntoView({ behavior: 'instant', block: 'start' }),
  );
  await new Promise((r) => setTimeout(r, 600));
  const firstPhoto = await page.$('#gallery button[aria-label^="Open full-screen"]');
  await firstPhoto.click();
  await new Promise((r) => setTimeout(r, 500));
  const lightbox = await page.evaluate(() => {
    const dialog = document.querySelector('[role="dialog"]');
    return {
      open: Boolean(dialog),
      label: dialog?.getAttribute('aria-label') ?? null,
      img: dialog?.querySelector('img')?.getAttribute('src') ?? null,
    };
  });
  await page.keyboard.press('Escape');
  await new Promise((r) => setTimeout(r, 400));
  const lightboxClosed = await page.evaluate(
    () => !document.querySelector('[role="dialog"]'),
  );

  // Empty form validation
  await page.evaluate(() =>
    document.querySelector('#contact').scrollIntoView({ behavior: 'instant', block: 'start' }),
  );
  await new Promise((r) => setTimeout(r, 500));
  await page.click('form button[type="submit"]');
  await new Promise((r) => setTimeout(r, 300));
  const validation = await page.evaluate(() => ({
    errors: [...document.querySelectorAll('[id$="-error"]')].map((e) =>
      e.textContent.trim(),
    ),
    focused: document.activeElement?.id,
  }));

  // Valid submission -> WhatsApp link
  await page.evaluate(() => {
    window.__opened = '';
    window.open = (url) => {
      window.__opened = url;
      return null;
    };
  });
  await page.type('#contact-name', 'Test Client');
  await page.type('#contact-mobile', '9855316840');
  await page.type('#contact-email', 'test@example.com');
  await page.select('#contact-service', 'Income Tax & Taxation');
  await page.type('#contact-message', 'I need help filing my income tax return.');
  await page.click('form button[type="submit"]');
  await new Promise((r) => setTimeout(r, 400));
  const submission = await page.evaluate(() => ({
    opened: window.__opened,
    live: document.querySelector('[aria-live]')?.innerText ?? '',
    stillHasErrors: document.querySelectorAll('[id$="-error"]').length,
  }));

  // Mobile menu
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1 });
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise((r) => setTimeout(r, 500));
  await page.click('button[aria-controls="mobile-menu"]');
  await new Promise((r) => setTimeout(r, 500));
  const menuOpen = await page.evaluate(() => ({
    expanded: document
      .querySelector('button[aria-controls="mobile-menu"]')
      ?.getAttribute('aria-expanded'),
    menu: Boolean(document.getElementById('mobile-menu')),
    bodyOverflow: getComputedStyle(document.body).overflow,
  }));
  await page.screenshot({ path: `${OUT}/390-menu.png` });
  await page.keyboard.press('Escape');
  await new Promise((r) => setTimeout(r, 500));
  const menuClosed = await page.evaluate(() => ({
    expanded: document
      .querySelector('button[aria-controls="mobile-menu"]')
      ?.getAttribute('aria-expanded'),
    menu: Boolean(document.getElementById('mobile-menu')),
    bodyOverflow: getComputedStyle(document.body).overflow,
  }));

  // Mobile sections screenshots
  for (const [name, id] of [
    ['about', 'about'],
    ['services', 'services'],
    ['gallery', 'gallery'],
    ['reviews', 'reviews'],
    ['contact', 'contact'],
  ]) {
    await page.evaluate((sectionId) => {
      document.getElementById(sectionId).scrollIntoView({ behavior: 'instant', block: 'start' });
    }, id);
    await new Promise((r) => setTimeout(r, 500));
    await page.screenshot({ path: `${OUT}/390-${name}.png` });
  }

  const brokenImages = await page.evaluate(() =>
    [...document.images]
      .filter((img) => img.complete && img.naturalWidth === 0)
      .map((img) => img.currentSrc || img.src),
  );

  await page.close();

  console.log(
    JSON.stringify(
      {
        results,
        three,
        lightbox,
        lightboxClosed,
        validation,
        submission,
        menuOpen,
        menuClosed,
        brokenImages,
        interactionErrors: errors,
      },
      null,
      2,
    ),
  );
} finally {
  await browser.close();
}
