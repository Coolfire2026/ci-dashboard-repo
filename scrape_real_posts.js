const { chromium } = require('playwright');

const krankenkassen = [
  { name: 'AOK Saarland', url: 'https://www.facebook.com/AOKSaarland' },
  { name: 'TK', url: 'https://www.facebook.com/TechnikerKrankenkasse' },
  { name: 'DAK', url: 'https://www.facebook.com/DAKGesundheit' },
  { name: 'Barmer', url: 'https://www.facebook.com/Barmer' }
];

(async () => {
  const browser = await chromium.launch({ headless: true });
  let allPosts = [];
  
  for (const kk of krankenkassen) {
    const page = await browser.newPage();
    try {
      await page.goto(kk.url, { waitUntil: 'domcontentloaded', timeout: 15000 });
      
      // Wait for posts to load
      await page.waitForTimeout(2000);
      
      // Extract post URLs and basic info
      const posts = await page.evaluate((kkName) => {
        const items = [];
        // Look for post containers
        document.querySelectorAll('[role="article"]').forEach((el, idx) => {
          if (idx >= 3) return; // First 3 posts
          
          const link = el.querySelector('a[href*="/posts/"], a[href*="/permalink.php"]');
          const text = el.innerText;
          if (link) {
            items.push({
              krankenkasse: kkName,
              url: link.getAttribute('href'),
              text: text.substring(0, 200),
              date: new Date().toISOString().split('T')[0]
            });
          }
        });
        return items;
      }, kk.name);
      
      allPosts = allPosts.concat(posts);
      console.log(`✓ ${kk.name}: ${posts.length} posts`);
    } catch (e) {
      console.log(`✗ ${kk.name}: ${e.message}`);
    }
    await page.close();
  }
  
  console.log('\n=== ECHTE POSTS ===');
  console.log(JSON.stringify(allPosts, null, 2));
  
  await browser.close();
})();
