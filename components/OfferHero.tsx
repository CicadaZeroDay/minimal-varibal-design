import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowDown, BarChart3, Calculator, Check, ClipboardCheck, Pause, PhoneForwarded, Play, RotateCcw } from 'lucide-react';
import SetupEnquiry from './SetupEnquiry';
import type { EnquiryIndustry, EnquiryService } from '../src/enquiry';
import '../src/offer.css';

const previewSteps = [
  { name: 'Call forwarded', icon: PhoneForwarded, duration: 1050, title: 'Incoming call', detail: 'Forwarded from your number' },
  { name: 'Details captured', icon: ClipboardCheck, duration: 1350, title: 'Boiler service', detail: 'RG1 · Callback requested' },
  { name: 'Callback ready', icon: Check, duration: 750, title: 'Boiler service', detail: 'RG1 · Sent to your team' },
];
const finalStep = previewSteps.length - 1;
const reducedMotion = '(prefers-reduced-motion: reduce)';

function CallPreview() {
  const element = useRef<HTMLElement>(null);
  const [stage, setStage] = useState(finalStep);
  const [playing, setPlaying] = useState(false);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const figure = element.current;
    if (!figure) return;
    setReady(true);

    const preference = window.matchMedia(reducedMotion);
    function handlePreference() {
      if (preference.matches) {
        setStage(finalStep);
        setPlaying(false);
        setPaused(false);
      }
    }
    handlePreference();
    preference.addEventListener('change', handlePreference);

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (!preference.matches) {
        setStage(0);
        setPlaying(true);
      }
    }, { threshold: 0.45 });
    observer.observe(figure);

    return () => {
      observer.disconnect();
      preference.removeEventListener('change', handlePreference);
    };
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timeout = window.setTimeout(() => {
      if (stage === finalStep) setPlaying(false);
      else setStage(stage + 1);
    }, previewSteps[stage].duration);
    return () => window.clearTimeout(timeout);
  }, [stage, playing]);

  function togglePlayback() {
    if (playing) {
      setPlaying(false);
      setPaused(true);
      return;
    }
    if (!paused) setStage(0);
    setPaused(false);
    setPlaying(true);
  }

  const PlaybackIcon = playing ? Pause : paused ? Play : RotateCcw;
  const { icon: StatusIcon, title, detail } = previewSteps[stage];

  return (
    <figure className="nmc-offer-motion" ref={element} data-offer-motion="" data-stage={stage} data-playing={playing}>
      <figcaption className="nmc-offer-motion-head">
        <span>Example enquiry</span>
        <button className="nmc-offer-motion-control" type="button" onClick={togglePlayback} hidden={!ready}>
          <PlaybackIcon aria-hidden="true" size={14} />
          {playing ? 'Pause example' : paused ? 'Resume example' : 'Replay example'}
        </button>
      </figcaption>
      <ol className="nmc-offer-motion-steps" aria-label="Example call steps">
        {previewSteps.map(({ name, icon: Icon }, index) => (
          <li key={name} data-completed={index < stage} aria-current={index === stage ? 'step' : undefined}>
            <span><Icon aria-hidden="true" size={17} /></span>
            {name}
          </li>
        ))}
      </ol>
      <div className="nmc-offer-motion-result">
        <img src="/plumber-call-flow.webp" width="900" height="675" loading="lazy" decoding="async" alt="" />
        <div>
          <strong>{title}</strong>
          <span>{detail}</span>
        </div>
        <StatusIcon aria-hidden="true" className="nmc-offer-motion-check" size={20} />
      </div>
    </figure>
  );
}

interface OfferHeroProps {
  source: string;
  category: string;
  headline: ReactNode;
  description: string;
  industry?: EnquiryIndustry;
  service?: EnquiryService;
}

export default function OfferHero({ source, category, headline, description, industry, service }: OfferHeroProps) {
  return (
    <div className="nmc-offer-layout">
      <div className="nmc-offer-copy">
        <p className="nmc-kicker">{category}</p>
        <h1>{headline}</h1>
        <p className="nmc-intro">{description}</p>
        <SetupEnquiry estimate source={source} industry={industry} service={service} />
        <a className="nmc-quiet-link nmc-offer-calculator-link" href="#profit">Check your numbers <ArrowDown aria-hidden="true" size={16} /></a>
      </div>
      <CallPreview />
    </div>
  );
}

const setupSteps = [
  { icon: Calculator, heading: 'Estimate', copy: 'See how many extra paid jobs would cover the fee.' },
  { icon: PhoneForwarded, heading: 'Test your calls', copy: 'Choose when to forward calls. We test the greeting, questions and handoff with you.' },
  { icon: BarChart3, heading: 'Review each month', copy: 'Check calls answered and qualified enquiries. Your team confirms booked and paid work.' },
];

export function OfferSteps() {
  return (
    <section className="nmc-offer-steps" aria-labelledby="offer-steps-heading">
      <h2 id="offer-steps-heading">From estimate to live calls</h2>
      <ol>
        {setupSteps.map(({ icon: Icon, heading, copy }) => (
          <li key={heading}>
            <Icon aria-hidden="true" size={21} />
            <div>
              <h3>{heading}</h3>
              <p>{copy}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
