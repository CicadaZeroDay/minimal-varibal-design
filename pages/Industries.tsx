import { useParams } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import IndustryLinks from '../components/IndustryLinks';
import GuideLinks from '../components/GuideLinks';
import SetupEnquiry from '../components/SetupEnquiry';
import CallFlow from '../components/CallFlow';
import ContributionCalculator from '../components/ContributionCalculator';
import OfferHero, { OfferSteps } from '../components/OfferHero';
import { callFlowIndustries } from '../src/call-flow-industries';
import { estimateContribution, pounds } from '../src/contribution';
import { industries, industryPath } from '../src/industries';
import { guideArticles } from '../src/guide-articles';
import NotFound from './NotFound';

export default function Industries() {
  const { slug } = useParams();
  const industry = industries.find((item) => item.slug === slug);
  if (slug && !industry) return <NotFound />;

  if (!industry) {
    return (
      <div className="nmc-site">
        <Navbar />
        <main className="nmc-shell nmc-directory">
          <nav aria-label="Breadcrumb" className="nmc-breadcrumb"><a href="/">Home</a><span aria-current="page">Industries</span></nav>
          <h1>AI call answering by industry</h1>
          <p className="nmc-intro">Find out how an AI receptionist handles calls in your business, from MOT bookings and quote requests to property viewings and restaurant reservations.</p>
          <IndustryLinks />
          <SetupEnquiry source="/industries" />
        </main>
        <Footer />
      </div>
    );
  }

  const example = industry.example;
  const { net, converted } = estimateContribution(example);
  const source = industryPath(industry.slug);
  const demo = callFlowIndustries.find((item) => item.slug === industry.slug);
  const estimate = industry.slug === 'plumbers';

  return (
    <div className="nmc-site">
      <Navbar />
      <main className="nmc-shell nmc-guide">
        <nav aria-label="Breadcrumb" className="nmc-breadcrumb">
          <a href="/">Home</a><a href="/industries">Industries</a><span aria-current="page">{industry.name}</span>
        </nav>
        {estimate ? (
          <OfferHero
            source={source}
            category="AI receptionist for plumbers"
            headline={<>Catch plumbing enquiries <em>while you’re on a job.</em></>}
            description="Keep your number. We capture the job, postcode and callback number."
            industry={demo ?? industry}
          />
        ) : (
          <div className="nmc-guide-grid nmc-guide-heading">
            <div>
              <h1>{industry.heading}</h1>
              <p className="nmc-intro">{industry.summary}</p>
              {demo && <a className="nmc-quiet-link" href="#call-flow">Watch a call example <ArrowUpRight aria-hidden="true" size={17} /></a>}
            </div>
            <SetupEnquiry source={source} industry={demo ?? industry} />
          </div>
        )}
        {demo && <CallFlow key={demo.slug} source={source} initialIndustry={demo} estimate={estimate} />}
        {estimate && <OfferSteps />}
        <article className="nmc-guide-content">
          {estimate && (
            <section className="nmc-guide-section nmc-guide-estimate" id="profit">
              <h2>How many plumbing jobs would cover the cost?</h2>
              <p>Change the example figures to reflect your calls and what you make after parts, travel and direct labour.</p>
              <ContributionCalculator
                source={source}
                industry={demo ?? industry}
                initialFigures={{
                  leadCount: example.leadCount,
                  conversionPercent: example.conversionPercent,
                  contributionPerJob: example.revenuePerJob - example.variableCostPerJob,
                }}
              />
            </section>
          )}
          {industry.sections.map((section) => (
            <section className="nmc-guide-section" key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </section>
          ))}
          {!estimate && <section className="nmc-guide-section nmc-guide-example">
            <h2>What it could add to your bottom line</h2>
            <p>{example.explanation}</p>
            <dl>
              <div><dt>Extra enquiries captured per month</dt><dd>{example.leadCount}</dd></div>
              <div><dt>Share that convert</dt><dd>{example.conversionPercent}%</dd></div>
              <div><dt>Extra completed sales or bookings, on average</dt><dd>{converted.toLocaleString('en-GB', { maximumFractionDigits: 1 })}</dd></div>
              <div><dt>Revenue per completed sale or booking</dt><dd>{pounds.format(example.revenuePerJob)}</dd></div>
              <div><dt>Direct costs per completed sale or booking</dt><dd>{pounds.format(example.variableCostPerJob)}</dd></div>
              <div><dt>Assumed monthly answering cost</dt><dd>{pounds.format(example.monthlyServiceCost)}</dd></div>
              <div><dt>Estimated monthly contribution</dt><dd>{pounds.format(net)}</dd></div>
            </dl>
            <p className="nmc-footnote">Illustrative calculation before setup fees, tax and other overheads. The value depends on the extra work you can complete and collect payment for.</p>
          </section>}
          <section className="nmc-guide-section nmc-faq">
            <h2>Common questions</h2>
            {industry.faqs.map(({ question, answer }) => (
              <details key={question}><summary>{question}</summary><p>{answer}</p></details>
            ))}
          </section>
          {industry.source && <p className="nmc-source">Further reading <a href={industry.source.url}>{industry.source.label}</a></p>}
          <div className="nmc-guide-actions">
            <a className="nmc-button" href="#setup">{estimate ? 'Get my missed-call estimate' : 'Request a setup'} <ArrowUpRight aria-hidden="true" size={17} /></a>
            <a className="nmc-quiet-link" href={estimate ? '#profit' : '/#profit'}>Estimate the value with your own figures <ArrowUpRight aria-hidden="true" size={17} /></a>
          </div>
        </article>
        <GuideLinks articles={guideArticles.filter((guide) => guide.industry === industry.slug).slice(0, 3)} />
        <section className="nmc-section">
          <h2>Other industry guides</h2>
          <IndustryLinks exclude={industry.slug} />
        </section>
      </main>
      <Footer />
    </div>
  );
}
