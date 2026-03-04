const { chromium } = require('playwright');

const sources = [
  { platform: 'facebook', name: 'DAK', url: 'https://www.facebook.com/DAKGesundheit' },
  { platform: 'facebook', name: 'Barmer', url: 'https://www.facebook.com/Barmer' },
  { platform: 'facebook', name: 'TK', url: 'https://www.facebook.com/TechnikerKrankenkasse' },
  { platform: 'facebook', name: 'AOK Saarland', url: 'https://www.facebook.com/AOKSaarland' },
  { platform: 'instagram', name: 'Barmer', url: 'https://www.instagram.com/barmer' },
  { platform: 'instagram', name: 'TK', url: 'https://www.instagram.com/techniker' },
];

(async () => {
  const browser = await chromium.launch({ headless: true });
  let allPosts = [];
  
  for (const src of sources) {
    const page = await browser.newPage();
    
    try {
      console.log(`[${src.platform.toUpperCase()}] Scraping ${src.name}...`);
      await page.goto(src.url, { waitUntil: 'domcontentloaded', timeout: 20000 });
      
      // Scroll down 5 times to load more posts
      for (let i = 0; i < 5; i++) {
        await page.evaluate(() => window.scrollBy(0, window.innerHeight));
        await page.waitForTimeout(1000);
      }
      
      let posts = [];
      
      if (src.platform === 'facebook') {
        posts = await page.evaluate((name) => {
          const items = [];
          const articles = document.querySelectorAll('[role="article"]');
          articles.forEach((el, idx) => {
            if (idx >= 8) return;
            
            const link = el.querySelector('a[href*="/posts/"], a[href*="/permalink.php"]');
            const text = el.innerText;
            
            if (link && link.getAttribute('href')) {
              const url = link.getAttribute('href');
              const fullUrl = url.startsWith('http') ? url : 'https://www.facebook.com' + url;
              
              items.push({
                krankenkasse: name,
                url: fullUrl,
                source: 'facebook',
                excerpt: text.substring(0, 150),
                date: new Date().toISOString().split('T')[0]
              });
            }
          });
          return items;
        }, src.name);
      } else if (src.platform === 'instagram') {
        posts = await page.evaluate((name) => {
          const items = [];
          const articles = document.querySelectorAll('article');
          articles.forEach((el, idx) => {
            if (idx >= 8) return;
            
            const link = el.querySelector('a[href*="/p/"], a[href*="/reel/"]');
            if (link && link.getAttribute('href')) {
              const url = link.getAttribute('href');
              const fullUrl = 'https://instagram.com' + url;
              
              items.push({
                krankenkasse: name,
                url: fullUrl,
                source: 'instagram',
                date: new Date().toISOString().split('T')[0]
              });
            }
          });
          return items;
        }, src.name);
      }
      
      allPosts = allPosts.concat(posts);
      console.log(`✓ Found ${posts.length} posts`);
      
    } catch (e) {
      console.log(`✗ Error: ${e.message}`);
    }
    
    await page.close();
  }
  
  // Save to JSON
  const fs = require('fs');
  fs.writeFileSync('/tmp/scraped_posts.json', JSON.stringify(allPosts.slice(0, 15), null, 2));
  
  console.log('\n=== REAL POSTS ===');
  allPosts.forEach((p, i) => {
    console.log(`${i+1}. [${p.source.toUpperCase()}] ${p.krankenkasse}`);
    console.log(`   ${p.url}\n`);
  });
  
  console.log(`\nTOTAL: ${allPosts.length} posts collected`);
  
  await browser.close();
})();
