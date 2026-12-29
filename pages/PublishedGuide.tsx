import { track } from '@vercel/analytics';
import { ArrowUpRight } from 'lucide-react';
import Footer from '../components/Footer';
import GuideLinks from '../components/GuideLinks';
import Navbar from '../components/Navbar';
import SetupEnquiry from '../components/SetupEnquiry';
import { guideArticles, guidePath, type GuideArticle } from '../src/guide-articles';
import { domain, industries, industryPath } from '../src/industries';
import '../src/published-guides.css';

const dateFormat = new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' });

export default function PublishedGuide({ article }: { article: GuideArticle }) {
  const source = guidePath(article.slug);
  const industry = industries.find((item) => item.slug === article.industry);
  const related = guideArticles.filter((item) => item.slug !== article.slug)
    .sort((a, b) => Number(b.category === article.category) - Number(a.category === article.category)).slice(0, 3);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    datePublished: article.publishedAt,
    inLanguage: 'en-GB',
    author: { '@type': 'Organization', name: 'No Missed Calls', url: domain },
    publisher: { '@type': 'Organization', name: 'No Missed Calls', url: domain },
    mainEntityOfPage: domain + source,
  };

  return (
    <div className="nmc-site">
      <Navbar />
      <main className="nmc-shell nmc-guide nmc-published-guide">
        <nav aria-label="Breadcrumb" className="nmc-breadcrumb">
          <a href="/">Home</a><a href="/blog">Blog</a><span aria-current="page">{article.category}</span>
        </nav>
        <article>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
          <header>
            <h1>{article.title}</h1>
            <p className="nmc-intro">{article.description}</p>
            <p className="nmc-guide-byline">No Missed Calls · <time dateTime={article.publishedAt}>{dateFormat.format(new Date(article.publishedAt))}</time></p>
          </header>

          <details className="nmc-guide-contents">
            <summary>In this guide</summary>
            <nav aria-label="In this guide">
              <ul>
                {article.sections.map(({ heading }, index) => (
                  <li key={heading}><a href={`#guide-section-${index + 1}`}>{heading}</a></li>
                ))}
              </ul>
            </nav>
          </details>

          {article.sections.map(({ heading, paragraphs, items }, index) => (
            <section className="nmc-guide-section" id={`guide-section-${index + 1}`} key={heading}>
              <h2>{heading}</h2>
              {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {items?.length ? <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul> : null}
            </section>
          ))}

          <aside className="nmc-guide-section nmc-guide-action" aria-label="Get help with business calls">
            <p>Keep your number. We answer forwarded calls and send the details to your team.</p>
            <SetupEnquiry estimate source={source} industry={industry} />
            <a className="nmc-quiet-link" onClick={() => track('guide_service_click', { source, service: industry?.slug ?? 'how-it-works' })} href={industry ? industryPath(industry.slug) : '/#how-it-works'}>
              {industry ? `See how it works for ${industry.name.toLowerCase()}` : 'See a call example'}
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </aside>

          <section className="nmc-guide-section nmc-guide-references">
            <h2>Sources</h2>
            <ul>{article.sources.map(({ label, url }) => <li key={url}><a href={url}>{label}</a></li>)}</ul>
          </section>
        </article>

        <GuideLinks articles={related} heading="More call handling guides" />
      </main>
      <Footer />
    </div>
  );
}
