import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--enable-unsafe-swiftshader'] });
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1 });
await page.goto('http://localhost:5173', { waitUntil: 'networkidle0' });
await new Promise(r => setTimeout(r, 1200));
const info = await page.evaluate(() => {
  const sec = document.getElementById('home');
  const container = sec.querySelector('.relative.mx-auto');
  const grid = sec.querySelector('.grid');
  const col = grid.children[0];
  const h1 = sec.querySelector('h1');
  const style = (el) => { const c = getComputedStyle(el); return { width: el.getBoundingClientRect().width, scrollW: el.scrollWidth, font: c.fontSize, whiteSpace: c.whiteSpace, textWrap: c.textWrap, display: c.display, gridCols: c.gridTemplateColumns, overflow: c.overflow }; };
  return { innerWidth, dpr: devicePixelRatio, sec: style(sec), container: style(container), grid: style(grid), col: style(col), h1: style(h1), bodyW: document.body.getBoundingClientRect().width, scrollW: document.documentElement.scrollWidth };
});
console.log(JSON.stringify(info, null, 2));
await page.screenshot({ path: 'qa-shots/390-inspect.png' });
await browser.close();
