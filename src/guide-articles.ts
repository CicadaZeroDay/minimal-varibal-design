export interface GuideSection {
  heading: string;
  paragraphs: string[];
  items?: string[];
}

export interface GuideArticle {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  category: string;
  industry?: string;
  sections: GuideSection[];
  sources: { label: string; url: string }[];
}

function requireText(value: unknown): value is string {
  return typeof value === 'string' && Boolean(value.trim());
}

function isSource(value: GuideArticle['sources'][number]) {
  if (!value || !requireText(value.label) || !requireText(value.url)) return false;
  try {
    return new URL(value.url).protocol === 'https:';
  } catch {
    return false;
  }
}

const files = import.meta.glob<GuideArticle>('../content/articles/approved/*.json', { eager: true, import: 'default' });

export const guideArticles = Object.entries(files).map(([path, article]) => {
  const valid = article && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(article.slug)
    && path.endsWith(`/${article.slug}.json`)
    && requireText(article.title)
    && requireText(article.description)
    && requireText(article.category)
    && /^\d{4}-\d{2}-\d{2}$/.test(article.publishedAt)
    && Number.isFinite(Date.parse(article.publishedAt))
    && Array.isArray(article.sections)
    && article.sections.length > 0
    && article.sections.every((section) => section && requireText(section.heading)
      && Array.isArray(section.paragraphs) && section.paragraphs.every(requireText)
      && (section.items === undefined || (Array.isArray(section.items) && section.items.every(requireText))))
    && Array.isArray(article.sources)
    && article.sources.length > 0
    && article.sources.every(isSource);

  if (!valid) throw new Error(`Invalid published guide: ${path}`);
  return article;
}).sort((a, b) => b.publishedAt.localeCompare(a.publishedAt) || a.title.localeCompare(b.title, 'en-GB'));

export const guidePath = (slug: string) => `/blog/${slug}`;
