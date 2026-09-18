const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  page.on('console', msg => console.log('PAGE LOG:', msg.text()));
  page.on('pageerror', error => {
    console.error('PAGE ERROR:', error.message);
    console.error('STACK:', error.stack);
  });

  await page.goto('http://localhost:4173', { waitUntil: 'networkidle0' });
  await browser.close();
})();
