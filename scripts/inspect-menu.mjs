import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--enable-unsafe-swiftshader'] });
const page = await browser.newPage();
const logs = [];
page.on('console', m => logs.push(`${m.type()}: ${m.text()}`));
page.on('pageerror', e => logs.push(`pageerror: ${e.message}`));
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1 });
await page.goto('http://localhost:5173', { waitUntil: 'networkidle0' });
await new Promise(r => setTimeout(r, 1000));
await page.click('button[aria-controls="mobile-menu"]');
await new Promise(r => setTimeout(r, 900));
const info = await page.evaluate(() => {
  const btn = document.querySelector('button[aria-controls="mobile-menu"]');
  const menu = document.getElementById('mobile-menu');
  const dialogs = [...document.querySelectorAll('[id="mobile-menu"]')];
  return {
    expanded: btn?.getAttribute('aria-expanded'),
    menu: menu ? { tag: menu.tagName, rect: menu.getBoundingClientRect().toJSON(), display: getComputedStyle(menu).display, opacity: getComputedStyle(menu).opacity, parent: menu.parentElement?.tagName, bodyChildren: [...document.body.children].map(c => c.tagName + '.' + c.className).slice(-6) } : null,
    dialogs: dialogs.length,
    mainInert: document.getElementById('main-content')?.hasAttribute('inert'),
    scrollY: window.scrollY,
    w: innerWidth,
  };
});
console.log(JSON.stringify(info, null, 2));
console.log(logs.join('\n'));
await page.screenshot({ path: 'qa-shots/390-menu-fixed.png' });
await browser.close();
