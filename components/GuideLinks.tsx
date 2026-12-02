import { ArrowUpRight } from 'lucide-react';
import { guideArticles, guidePath, type GuideArticle } from '../src/guide-articles';

export default function GuideLinks({ articles = guideArticles, heading = 'Call handling guides' }: {
  articles?: GuideArticle[];
  heading?: string;
}) {
  if (!articles.length) return null;

  return (
    <section className="nmc-guide-links">
      <h2>{heading}</h2>
      <ul>
        {articles.map(({ slug, title, description }) => (
          <li key={slug}>
            <a href={guidePath(slug)}>
              <strong>{title} <ArrowUpRight aria-hidden="true" size={16} /></strong>
              <span>{description}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
