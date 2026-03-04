const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  const urls = [
    'https://www.facebook.com/DAKGesundheit',
    'https://www.facebook.com/Barmer',
  ];
  
  for (const url of urls) {
    try {
      await page.goto(url, { timeout: 15000 });
      await page.waitForTimeout(2000);
      
      const posts = await page.$$eval('[role="article"] a[href*="/posts/"], [role="article"] a[href*="/permalink.php"]', 
        elements => elements.slice(0, 3).map(el => ({
          url: el.getAttribute('href'),
          text: el.parentElement?.innerText?.substring(0, 100) || 'N/A'
        }))
      );
      
      console.log(`\n${url}:`);
      posts.forEach(p => console.log(`  ${p.url}`));
    } catch (e) {
      console.log(`${url}: ${e.message}`);
    }
  }
  
  await browser.close();
})();
