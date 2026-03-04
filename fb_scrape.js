const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  
  try {
    // Try to access Facebook
    await page.goto('https://www.facebook.com/AOKSaarland', { timeout: 20000 });
    const html = await page.content();
    
    // Check if we got blocked
    if (html.includes('Dieser Inhalt ist momentan nicht verfügbar')) {
      console.log('ERROR: Facebook blocked scraping');
    } else {
      console.log('SUCCESS: Page loaded');
    }
  } catch (e) {
    console.log('ERROR:', e.message);
  }
  
  await browser.close();
})();
