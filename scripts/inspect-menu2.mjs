import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--enable-unsafe-swiftshader'] });
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1 });
await page.goto('http://localhost:5173', { waitUntil: 'networkidle0' });
await new Promise(r => setTimeout(r, 800));
await page.click('button[aria-controls="mobile-menu"]');
await new Promise(r => setTimeout(r, 1000));
const info = await page.evaluate(() => ({
  bodyChildren: [...document.body.children].map(c => ({ tag: c.tagName, id: c.id, cls: String(c.className).slice(0, 60), html: c.outerHTML.slice(0, 180) })),
  hasChat: document.body.innerHTML.includes('Chat on WhatsApp'),
  hasMenuId: document.body.innerHTML.includes('mobile-menu'),
  fixed: [...document.querySelectorAll('*')].filter(el => getComputedStyle(el).position === 'fixed').map(el => ({ tag: el.tagName, id: el.id, cls: String(el.className).slice(0, 50), rect: el.getBoundingClientRect().toJSON() })),
  expanded: document.querySelector('button[aria-controls="mobile-menu"]')?.getAttribute('aria-expanded'),
}));
console.log(JSON.stringify(info, null, 2));
await browser.close();
