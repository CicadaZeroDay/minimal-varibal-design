import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppContent } from '../App';
import { domain, industries, industryPath } from '../src/industries';

const outputDirectory = new URL('../dist/', import.meta.url);
const rootElement = '<div id="root"></div>';
const metadataBlock = /<!-- page-metadata -->[\s\S]*?<!-- \/page-metadata -->/;

interface PageMetadata {
  title: string;
  description: string;
  type: 'website' | 'article';
  canonical?: string;
}

const industriesIndex = {
  path: '/industries',
  title: 'AI Receptionist by Industry | No Missed Calls',
  description: 'See how UK trades, garages, clinics and other service businesses can capture more phone enquiries with an AI receptionist.',
  type: 'website',
} as const;

const industryPages = [
  industriesIndex,
  ...industries.map((industry) => ({
    path: industryPath(industry.slug),
    title: industry.title,
    description: industry.description,
    type: 'article' as const,
  })),
];

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function withMetadata(template: string, metadata: PageMetadata): string {
  const title = escapeHtml(metadata.title);
  const description = escapeHtml(metadata.description);
  const tags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}">`,
    `<meta property="og:type" content="${metadata.type}">`,
    `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${description}">`,
    `<meta name="twitter:title" content="${title}">`,
    `<meta name="twitter:description" content="${description}">`,
  ];

  if (metadata.canonical) {
    const canonical = escapeHtml(metadata.canonical);
    tags.push(
      `<link rel="canonical" href="${canonical}">`,
      `<meta property="og:url" content="${canonical}">`,
    );
  }

  return template.replace(metadataBlock, () => tags.join('\n    '));
}

function renderPage(template: string, path: string): string {
  const markup = renderToString(
    <StrictMode>
      <StaticRouter location={path}>
        <AppContent />
      </StaticRouter>
    </StrictMode>,
  );

  return template.replace(
    rootElement,
    () => `<div id="root" data-prerendered="${escapeHtml(path)}">${markup}</div>`,
  );
}

const indexFile = new URL('index.html', outputDirectory);
const sitemapFile = new URL('sitemap.xml', outputDirectory);
const [template, sitemap] = await Promise.all([
  readFile(indexFile, 'utf8'),
  readFile(sitemapFile, 'utf8'),
]);

if (!template.includes(rootElement) || !metadataBlock.test(template)) {
  throw new Error('The Vite HTML output is missing the prerender placeholders.');
}
if (!sitemap.includes('</urlset>')) {
  throw new Error('The copied sitemap does not contain a closing urlset.');
}

const sitemapEntries = industryPages.map(({ path }) => (
  `  <url>\n    <loc>${escapeHtml(domain + path)}</loc>\n  </url>\n`
)).join('');

// Legacy articles load from Supabase in the browser. Leave the canonical to the
// client router so an individual article never starts with the homepage URL.
const blogShell = withMetadata(template, {
  title: 'AI Receptionist Blog | No Missed Calls',
  description: 'Guides and articles on phone answering, missed enquiries and AI receptionists for UK businesses.',
  type: 'website',
});

await mkdir(new URL('industries/', outputDirectory), { recursive: true });
await Promise.all([
  writeFile(indexFile, renderPage(template, '/')),
  writeFile(new URL('blog.html', outputDirectory), blogShell),
  writeFile(sitemapFile, sitemap.replace('</urlset>', `${sitemapEntries}</urlset>`)),
  ...industryPages.map(({ path, ...metadata }) => (
    writeFile(
      new URL(`${path.slice(1)}.html`, outputDirectory),
      renderPage(withMetadata(template, { ...metadata, canonical: domain + path }), path),
    )
  )),
]);
