import { ArrowUpRight, CalendarCheck, ClipboardList, PhoneCall, Play } from 'lucide-react';
import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SetupEnquiry from '../components/SetupEnquiry';
import IndustryLinks from '../components/IndustryLinks';
import ContributionCalculator from '../components/ContributionCalculator';
import CallFlow from '../components/CallFlow';
import Services from '../components/Services';
import type { EnquiryIndustry, EnquiryService } from '../src/enquiry';

const setupSteps = [
  { icon: PhoneCall, heading: 'Choose when we pick up', copy: 'Keep the business number your customers already know. Divert calls when you are busy, closed or unable to answer. Your team can continue picking up as usual.' },
  { icon: ClipboardList, heading: 'Tell us what to ask', copy: 'We set up a greeting, approved answers and the details you need to follow up. For example, the caller’s name, number, postcode and what they need help with.' },
  { icon: CalendarCheck, heading: 'Get the details and follow up', copy: 'Your team gets a summary and a callback number. Depending on your setup, the receptionist can also request a slot or transfer calls to the right person.' },
];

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
          <div className="nmc-shell nmc-hero-grid">
            <div>
              <p className="nmc-kicker">AI receptionist for UK businesses</p>
              <h1>Give every caller<br className="nmc-desktop-break" /> a chance to <em>book.</em></h1>
              <p className="nmc-intro">Keep your business number. When you’re busy or closed, the AI receptionist answers, captures what the caller needs and sends the details to your team.</p>
              <a className="nmc-quiet-link" href="#how-it-works"><Play aria-hidden="true" size={16} /> Watch the call flow</a>
            </div>
            <SetupEnquiry source="/" industry={interestedIndustry} service={interestedService} />
          </div>
        </section>

        <section className="nmc-section nmc-shell" id="how-it-works">
          <div className="nmc-section-heading">
            <h2>While you work, the next call moves forward.</h2>
            <p>Pick a business to see what the agent asks and what happens for the caller and your team.</p>
          </div>
          <CallFlow source="/" onIndustryChange={setInterestedIndustry} />
          <div className="nmc-steps">
            {setupSteps.map(({ icon: Icon, heading, copy }) => (
              <div key={heading}>
                <Icon aria-hidden="true" size={25} />
                <h3>{heading}</h3>
                <p>{copy}</p>
              </div>
            ))}
          </div>
        </section>

        <Services onSelect={setInterestedService} />

        <section id="profit">
          <div className="nmc-section nmc-shell nmc-profit-grid">
            <div className="nmc-section-heading">
              <h2>What are missed calls worth to your business?</h2>
              <p>Start with new enquiries you currently miss. Count the jobs that actually go ahead, subtract their direct costs and then deduct the cost of answering the calls.</p>
              <p className="nmc-footnote">Illustrative figures. Use your own conversion rate and costs. Allow separately for setup fees, tax and any other overheads.</p>
            </div>
            <ContributionCalculator />
          </div>
        </section>

        <section className="nmc-section nmc-shell" id="industries">
          <div className="nmc-section-heading">
            <h2>See how it works in your industry</h2>
            <p>Find out what to ask callers, where to send each enquiry and how to measure the value of the extra work.</p>
          </div>
          <IndustryLinks />
          <a href="/industries" className="nmc-quiet-link">All industry guides <ArrowUpRight aria-hidden="true" size={17} /></a>
        </section>

        <section className="nmc-band" id="pricing">
          <div className="nmc-section nmc-shell nmc-price">
            <div className="nmc-section-heading">
              <h2>Pricing</h2>
              <p>Tell us how you take calls today. We’ll confirm which features fit and what the setup will cost before you decide.</p>
            </div>
            <dl>
              <div><dt>Monthly</dt><dd>£399 per month + £450 setup</dd></div>
              <div><dt>Annual</dt><dd>£2,500 per year, setup included</dd></div>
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
            <h2>Cover the calls your team can’t get to.</h2>
            <p>Tell us how your business answers the phone. We’ll talk through the simplest setup.</p>
          </div>
          <a className="nmc-button" href="#setup">Request a setup <ArrowUpRight aria-hidden="true" size={19} /></a>
        </section>
      </main>
      <Footer />
    </div>
  );
}
