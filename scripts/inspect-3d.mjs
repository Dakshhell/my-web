import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--enable-unsafe-swiftshader', '--hide-scrollbars'] });

const desktop = await browser.newPage();
await desktop.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
await desktop.goto('http://localhost:5173', { waitUntil: 'networkidle0' });
await new Promise(r => setTimeout(r, 3200));
await desktop.screenshot({ path: 'qa-shots/3d-1440-a.png' });
await new Promise(r => setTimeout(r, 9300));
await desktop.screenshot({ path: 'qa-shots/3d-1440-spin1.png' });
await new Promise(r => setTimeout(r, 1700));
await desktop.screenshot({ path: 'qa-shots/3d-1440-spin2.png' });

const mobile = await browser.newPage();
await mobile.setViewport({ width: 390, height: 844, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
await mobile.goto('http://localhost:5173', { waitUntil: 'networkidle0' });
await new Promise(r => setTimeout(r, 3200));
const mobileInfo = await mobile.evaluate(() => {
  const canvas = document.querySelector('.logo-canvas-wrap canvas');
  const wrap = document.querySelector('.logo-canvas-wrap');
  wrap?.scrollIntoView({ block: 'center' });
  const links = [...document.querySelectorAll('a[href]')].map(a => a.getAttribute('href'));
  return {
    canvas: canvas ? { css: [canvas.clientWidth, canvas.clientHeight], buffer: [canvas.width, canvas.height], touch: getComputedStyle(canvas).touchAction } : null,
    wrapTouch: wrap ? getComputedStyle(wrap).touchAction : null,
    whatsappCount: links.filter(h => h.startsWith('https://wa.me/')).length,
    whatsappBad: links.filter(h => h.startsWith('https://wa.me/') && !h.startsWith('https://wa.me/919855316840')),
    telBad: links.filter(h => h.startsWith('tel:') && h !== 'tel:+919855316840'),
    oldNumber: document.body.innerText.includes('98783'),
  };
});
await new Promise(r => setTimeout(r, 700));
await mobile.screenshot({ path: 'qa-shots/3d-390-mobile.png' });
console.log(JSON.stringify(mobileInfo, null, 2));
await browser.close();
