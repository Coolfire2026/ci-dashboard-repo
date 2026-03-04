const { chromium } = require('playwright');

const sources = [
  { platform: 'facebook', name: 'DAK', url: 'https://www.facebook.com/DAKGesundheit' },
  { platform: 'facebook', name: 'Barmer', url: 'https://www.facebook.com/Barmer' },
  { platform: 'facebook', name: 'TK', url: 'https://www.facebook.com/TechnikerKrankenkasse' },
];

(async () => {
  const browser = await chromium.launch({ headless: true });
  let allPosts = [];
  
  for (const src of sources) {
    const context = await browser.createBrowserContext();
    const page = await context.newPage();
    
    try {
      console.log(`Scraping ${src.platform}/${src.name}...`);
      await page.goto(src.url, { waitUntil: 'domcontentloaded', timeout: 20000 });
      
      // Scroll down to load more posts
      for (let i = 0; i < 3; i++) {
        await page.evaluate(() => window.scrollBy(0, window.innerHeight));
        await page.waitForTimeout(1500);
      }
      
      let posts = await page.evaluate((name) => {
        const items = [];
        document.querySelectorAll('[role="article"]').forEach((el, idx) => {
          if (idx >= 5) return;
          const link = el.querySelector('a[href*="/posts/"], a[href*="/permalink.php"]');
          if (link && link.getAttribute('href')) {
            const url = link.getAttribute('href');
            const fullUrl = url.startsWith('http') ? url : 'https://www.facebook.com' + url;
            items.push({
              krankenkasse: name,
              url: fullUrl,
              source: 'facebook',
              date: new Date().toISOString().split('T')[0]
            });
          }
        });
        return items;
      }, src.name);
      
      allPosts = allPosts.concat(posts);
      console.log(`✓ ${src.name}: ${posts.length} posts`);
    } catch (e) {
      console.log(`✗ ${src.name}: ${e.message}`);
    }
    
    await context.close();
  }
  
  console.log('\n=== ECHTE FACEBOOK POSTS ===');
  allPosts.forEach(p => console.log(`${p.krankenkasse}: ${p.url}`));
  console.log(`\nGESAMT: ${allPosts.length} Posts gefunden`);
  
  await browser.close();
})();
