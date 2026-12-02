import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { parseArgs } from 'node:util';

const domain = 'https://nomissedcalls.uk';

function publicHtml(path) {
  return execFileSync('curl', [
    '--silent', '--show-error', '--fail', '--max-time', '12', domain + path,
  ], { encoding: 'utf8', timeout: 15_000, maxBuffer: 512_000, stdio: ['ignore', 'pipe', 'pipe'] });
}

async function main() {
  const { positionals, values } = parseArgs({
    allowPositionals: true,
    options: {
      live: { type: 'boolean' },
      html: { type: 'string' },
      sitemap: { type: 'string' },
    },
  });
  const [slug] = positionals;
  assert.ok(positionals.length === 1 && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug), 'Pass exactly one guide slug.');
  assert.equal(Boolean(values.html), Boolean(values.sitemap), 'Pass both HTML and sitemap paths.');
  assert.ok(!values.live || !values.html, 'Choose either live or file checks.');

  const path = `/blog/${slug}`;
  const expectedUrl = domain + path;
  const article = JSON.parse(await readFile(new URL(`../content/articles/approved/${slug}.json`, import.meta.url), 'utf8'));
  const htmlPath = values.html ?? new URL(`../dist${path}.html`, import.meta.url);
  const sitemapPath = values.sitemap ?? new URL('../dist/sitemap.xml', import.meta.url);
  const page = values.live ? publicHtml(path) : await readFile(htmlPath, 'utf8');
  assert.ok(page.includes(`data-prerendered="${path}"`) && page.includes('<h1>'), 'The article body must be in the initial HTML.');
  assert.ok(page.includes(`<link rel="canonical" href="${expectedUrl}">`), 'The guide needs its own canonical.');
  assert.ok(page.includes('https://wa.me/447385717830?text='), 'The guide needs the WhatsApp enquiry link.');
  const structuredData = [...page.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .map((match) => JSON.parse(match[1]));
  const info = structuredData.find((block) => block['@type'] === 'Article');
  assert.equal(info?.mainEntityOfPage, expectedUrl, 'Article structured data must identify the new guide.');
  assert.equal(info.headline, article.title);
  assert.equal(info.description, article.description);
  assert.equal(info.datePublished, article.publishedAt);

  const sitemap = values.live ? publicHtml('/sitemap.xml') : await readFile(sitemapPath, 'utf8');
  const locations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  assert.equal(locations.filter((url) => url === expectedUrl).length, 1, 'The guide URL must appear once in the sitemap.');
  console.log(`${values.live ? 'Live' : 'Built'} guide verified: ${expectedUrl}`);
}

main().catch((error) => {
  console.error(`Guide verification failed: ${error.message}`);
  process.exitCode = 1;
});
