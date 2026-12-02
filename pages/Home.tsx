import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import OfferHero, { OfferSteps } from '../components/OfferHero';
import IndustryLinks from '../components/IndustryLinks';
import GuideLinks from '../components/GuideLinks';
import ContributionCalculator from '../components/ContributionCalculator';
import CallFlow from '../components/CallFlow';
import Services from '../components/Services';
import { answeringPrice, pounds } from '../src/contribution';
import { guideArticles } from '../src/guide-articles';
import type { EnquiryIndustry, EnquiryService } from '../src/enquiry';

const questions = [
  ['Can I keep my existing business number?', 'Yes. Customers keep calling the same number. We help you set up call forwarding with your phone provider for the hours or situations you want covered.'],
  ['Can I use it only after hours or when my team is busy?', 'Yes. If your phone provider supports it, you can forward calls after hours, when the line is busy or when no one picks up. We test your chosen routing with you before you switch it on.'],
  ['Can it book appointments or transfer calls?', 'We can set up appointment requests or transfers where your tools and routing support them. We agree when to offer a slot, when to take a message and how to reach your team.'],
  ['What happens when the receptionist is unsure?', 'It follows your instructions, takes a message or routes the call if you have a transfer rule in place. You decide which questions it can answer and which should go straight to your team.'],
];

export default function Home() {
  const [interestedIndustry, setInterestedIndustry] = useState<EnquiryIndustry>();
  const [interestedService, setInterestedService] = useState<EnquiryService>();

  return (
    <div className="nmc-site">
      <Navbar />
      <main>
        <section className="nmc-hero">
          <div className="nmc-shell nmc-offer-shell">
            <OfferHero
              source="/"
              category="AI call answering for UK businesses"
              headline={<>Turn missed calls into <em>enquiries.</em></>}
              description="Keep your number. We answer when you’re busy and send your team the caller’s details."
              industry={interestedIndustry}
              service={interestedService}
            />
          </div>
        </section>

        <section className="nmc-section nmc-shell" id="how-it-works">
          <div className="nmc-section-heading">
            <h2>See how we handle a call</h2>
            <p>Pick your industry to see what we ask and what your team gets.</p>
          </div>
          <CallFlow source="/" estimate onIndustryChange={setInterestedIndustry} />
          <OfferSteps />
        </section>

        <section id="profit">
          <div className="nmc-section nmc-shell nmc-profit-grid">
            <div className="nmc-section-heading">
              <h2>How many jobs would cover the cost?</h2>
              <p>Enter your numbers to see what the extra work could add after the answering fee.</p>
            </div>
            <ContributionCalculator source="/" industry={interestedIndustry} service={interestedService} />
          </div>
        </section>

        <Services onSelect={setInterestedService} />

        <section className="nmc-section nmc-shell" id="industries">
          <div className="nmc-section-heading">
            <h2>See how it works in your industry</h2>
            <p>Find out what to ask callers, where to send each enquiry and how to measure the value of the extra work.</p>
          </div>
          <IndustryLinks />
          <a href="/industries" className="nmc-quiet-link">All industry guides <ArrowUpRight aria-hidden="true" size={17} /></a>
          <GuideLinks articles={guideArticles.slice(0, 3)} />
        </section>

        <section className="nmc-band" id="pricing">
          <div className="nmc-section nmc-shell nmc-price">
            <div className="nmc-section-heading">
              <h2>Pricing</h2>
              <p>We agree your call coverage and any integrations before setup.</p>
            </div>
            <dl>
              <div><dt>First month</dt><dd>{pounds.format(answeringPrice.monthly + answeringPrice.setup)} <small>{pounds.format(answeringPrice.monthly)} service + {pounds.format(answeringPrice.setup)} setup</small></dd></div>
              <div><dt>Ongoing monthly</dt><dd>{pounds.format(answeringPrice.monthly)} per month</dd></div>
              <div><dt>Annual, setup included</dt><dd>{pounds.format(answeringPrice.annual)} per year</dd></div>
            </dl>
          </div>
        </section>

        <section className="nmc-section nmc-shell nmc-faq" id="faq">
          <h2>Common questions</h2>
          <div>
            {questions.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="nmc-closing nmc-shell">
          <div>
            <h2>What could your missed calls be worth?</h2>
            <p>Tell us which calls you miss and we’ll work it out with you.</p>
          </div>
          <a className="nmc-button" href="#setup">Get my missed-call estimate <ArrowUpRight aria-hidden="true" size={19} /></a>
        </section>
      </main>
      <Footer />
    </div>
  );
}
