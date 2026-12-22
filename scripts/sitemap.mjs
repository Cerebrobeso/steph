// sitemap.xml from the prerendered pages: a new route is listed without touching this file
import { globSync, writeFileSync } from 'node:fs';

const root = 'dist/steph/browser';
const base = 'https://cerebrobeso.github.io/steph/';

// Trailing slash: GitHub Pages serves folders and redirects the address without it
const urls = globSync('**/index.html', { cwd: root })
  .map((file) => base + file.replaceAll('\\', '/').replace(/index\.html$/, ''))
  .sort();

writeFileSync(
  `${root}/sitemap.xml`,
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${url}</loc></url>`).join('\n')}
</urlset>
`,
);
console.log(`sitemap.xml: ${urls.length} URLs`);
