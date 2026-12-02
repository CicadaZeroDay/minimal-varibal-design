import { useEffect, useId, useRef, useState } from 'react';
import { track } from '@vercel/analytics';
import {
  ArrowRight,
  BriefcaseBusiness,
  Check,
  ClipboardCheck,
  Coins,
  GitBranch,
  Pause,
  PhoneIncoming,
  Play,
  ReceiptText,
  RotateCcw,
  Smile,
} from 'lucide-react';
import { callFlowIndustries, type CallFlowIndustry } from '../src/call-flow-industries';
import type { EnquiryIndustry } from '../src/enquiry';
import '../src/call-flow.css';

const steps = [
  { title: 'Call forwarded', icon: PhoneIncoming, duration: 2600 },
  { title: 'Lead qualified', icon: ClipboardCheck, duration: 4900 },
  { title: 'Next step', icon: GitBranch, duration: 1100 },
] as const;
const lastStep = steps.length - 1;
const reducedMotionQuery = '(prefers-reduced-motion: reduce)';

type Playback = 'waiting' | 'playing' | 'paused' | 'complete';

interface CallFlowProps {
  source: string;
  estimate?: boolean;
  initialIndustry?: CallFlowIndustry;
  onIndustryChange?: (industry: EnquiryIndustry) => void;
}

export default function CallFlow({ source, estimate = false, initialIndustry, onIndustryChange }: CallFlowProps) {
  const industryInputId = useId();
  const consoleElement = useRef<HTMLDivElement>(null);
  const hasEntered = useRef(false);
  const [industry, setIndustry] = useState(initialIndustry ?? callFlowIndustries[0]);
  const [ready, setReady] = useState(false);
  const [step, setStep] = useState(0);
  const [usingInvoice, setUsingInvoice] = useState(false);
  const [playback, setPlayback] = useState<Playback>('waiting');
  const current = (usingInvoice && industry.invoice) || industry.team;
  const playing = playback === 'playing';
  const RoutedIcon = usingInvoice ? ReceiptText : ClipboardCheck;

  useEffect(() => {
    const element = consoleElement.current;
    if (!element) return;
    setReady(true);

    const preference = window.matchMedia(reducedMotionQuery);
    const stopForReducedMotion = () => {
      if (preference.matches) {
        setPlayback((previous) => previous === 'playing' ? 'paused' : previous);
      }
    };
    preference.addEventListener('change', stopForReducedMotion);

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || entry.intersectionRatio < 0.3) return;
      observer.disconnect();
      if (hasEntered.current) return;
      hasEntered.current = true;
      if (!preference.matches) {
        setPlayback((previous) => previous === 'waiting' ? 'playing' : previous);
      }
    }, { threshold: 0.3 });
    observer.observe(element);

    return () => {
      observer.disconnect();
      preference.removeEventListener('change', stopForReducedMotion);
    };
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timeout = window.setTimeout(() => {
      if (step === lastStep) setPlayback('complete');
      else setStep(step + 1);
    }, steps[step].duration);
    return () => window.clearTimeout(timeout);
  }, [playing, step, industry.slug]);

  function selectIndustry(next: CallFlowIndustry) {
    if (industry.slug === next.slug) return;
    hasEntered.current = true;
    setIndustry(next);
    setUsingInvoice(false);
    setStep(0);
    setPlayback(window.matchMedia(reducedMotionQuery).matches ? 'waiting' : 'playing');
    onIndustryChange?.(next);
    track('industry_demo_select', { page: source, industry: next.slug });
  }

  function selectStep(index: number) {
    hasEntered.current = true;
    setStep(index);
    setPlayback(index === lastStep ? 'complete' : 'paused');
  }

  function selectOutcome(invoice: boolean) {
    setUsingInvoice(invoice);
    selectStep(lastStep);
  }

  function togglePlayback() {
    hasEntered.current = true;
    if (playing) {
      setPlayback('paused');
      return;
    }
    if (playback === 'complete') setStep(0);
    setPlayback('playing');
  }

  function requestSetup() {
    onIndustryChange?.(industry);
    track('setup_cta_click', { page: source, industry: industry.slug, placement: 'call_flow', ...(estimate ? { intent: 'estimate' } : {}) });
  }

  const playbackLabel = {
    waiting: 'Play demo',
    playing: 'Pause demo',
    paused: 'Resume demo',
    complete: 'Replay demo',
  }[playback];
  const PlaybackIcon = playing ? Pause : playback === 'complete' ? RotateCcw : Play;

  return (
    <figure
      id="call-flow"
      className="nmc-flow"
      aria-label={`${industry.name} call example`}
      data-industry={industry.slug}
      data-step={step}
      data-playing={playing}
      data-ready={ready}
    >
      <div className="nmc-flow-bar">
        {initialIndustry ? (
          <p className="nmc-flow-example-label">{industry.name} call example</p>
        ) : (
          <>
            <div className="nmc-flow-picker" role="group" aria-label="Choose your industry">
              {callFlowIndustries.map((option) => (
                <button
                  key={option.slug}
                  type="button"
                  disabled={!ready}
                  aria-pressed={option.slug === industry.slug}
                  onClick={() => selectIndustry(option)}
                >
                  {option.name}
                </button>
              ))}
            </div>
            <div className="nmc-flow-mobile-picker">
              <label htmlFor={industryInputId}>Choose your industry</label>
              <select
                id={industryInputId}
                disabled={!ready}
                value={industry.slug}
                onChange={(event) => {
                  const option = callFlowIndustries.find((item) => item.slug === event.target.value);
                  if (option) selectIndustry(option);
                }}
              >
                {callFlowIndustries.map((option) => (
                  <option key={option.slug} value={option.slug}>{option.name}</option>
                ))}
              </select>
            </div>
          </>
        )}
        <button className="nmc-flow-playback" disabled={!ready} type="button" onClick={togglePlayback}>
          <PlaybackIcon aria-hidden="true" size={15} />
          {playbackLabel}
        </button>
      </div>

      <div className="nmc-flow-body">
        <div className="nmc-flow-workshop">
          <img src={industry.photo} alt="" loading="lazy" decoding="async" width="900" height="675" />
          <div className="nmc-flow-workshop-copy">
            <p>{industry.atWork}</p>
            <span>{industry.context}</span>
          </div>
        </div>

        <div className="nmc-flow-connector" data-active={step >= 1} aria-hidden="true"><ArrowRight /></div>

        <div className="nmc-flow-console" ref={consoleElement}>
          <p className="nmc-flow-panel-title">AI receptionist</p>
          <ol className="nmc-flow-steps" aria-label="Call stages">
            {steps.map(({ icon: Icon, title }, index) => (
              <li key={title} data-complete={index < step}>
                <button
                  type="button"
                  disabled={!ready}
                  aria-current={index === step ? 'step' : undefined}
                  aria-controls={`call-flow-stage-${index}`}
                  onClick={() => selectStep(index)}
                >
                  <span className="nmc-flow-step-icon"><Icon aria-hidden="true" size={17} /></span>
                  {title}
                </button>
              </li>
            ))}
          </ol>

          <div className="nmc-flow-screen">
            <div id="call-flow-stage-0" className="nmc-flow-frame nmc-flow-ring" aria-hidden={step !== 0}>
              <div className="nmc-flow-ring-icon"><PhoneIncoming aria-hidden="true" size={30} /></div>
              <div>
                <p className="nmc-flow-label">Business line</p>
                <p className="nmc-flow-title">Incoming call</p>
                <p>When the line is busy, the AI receptionist picks up.</p>
              </div>
            </div>

            <div id="call-flow-stage-1" className="nmc-flow-frame nmc-flow-dialogue" aria-hidden={step !== 1}>
              <div className="nmc-flow-dialogue-row">
                <span>Caller</span>
                <p>“{current.question}”</p>
              </div>
              <div className="nmc-flow-dialogue-row nmc-flow-dialogue-agent">
                <span>AI receptionist</span>
                <p>“{current.reply}”</p>
              </div>
              <ul className="nmc-flow-fields" aria-label="Details captured">
                {current.fields.map((field) => <li key={field}><Check aria-hidden="true" size={13} />{field}</li>)}
              </ul>
            </div>

            <div id="call-flow-stage-2" className="nmc-flow-frame nmc-flow-result" aria-hidden={step !== 2}>
              <div className="nmc-flow-result-card" key={current.status}>
                <RoutedIcon aria-hidden="true" size={23} />
                <div>
                  <p className="nmc-flow-label">{usingInvoice ? 'With connected billing' : 'Sent to your team'}</p>
                  <p className="nmc-flow-title">{current.status}</p>
                </div>
              </div>
              <ul className="nmc-flow-fields" aria-label="Details passed on">
                {current.fields.map((field) => <li key={field}><Check aria-hidden="true" size={13} />{field}</li>)}
              </ul>
            </div>
          </div>
        </div>

        <div className="nmc-flow-connector" data-active={step === lastStep} aria-hidden="true"><ArrowRight /></div>

        <div className="nmc-flow-outcome" data-active={step === lastStep}>
          <p className="nmc-flow-panel-title">Example outcome</p>
          <dl>
            <div>
              <dt><Smile aria-hidden="true" size={17} /> Customer</dt>
              <dd>{current.customer}</dd>
            </div>
            <div>
              <dt><BriefcaseBusiness aria-hidden="true" size={16} /> Business</dt>
              <dd>{current.team}</dd>
            </div>
          </dl>
          {current.value && (
            <div className="nmc-flow-value">
              <p><Coins aria-hidden="true" size={17} /> {current.value.label}</p>
              <strong>{current.value.amount}</strong>
              <span>{current.value.note}</span>
            </div>
          )}
        </div>
      </div>

      <div className="nmc-flow-bottom">
        {industry.invoice && (
          <div className="nmc-flow-routes" role="group" aria-label="Choose a call outcome">
            <button disabled={!ready} type="button" aria-pressed={!usingInvoice} onClick={() => selectOutcome(false)}>
              {industry.team.label}
            </button>
            <button disabled={!ready} type="button" aria-pressed={usingInvoice} onClick={() => selectOutcome(true)}>
              {industry.invoice.label}
            </button>
          </div>
        )}
        <a className="nmc-button nmc-flow-cta" href="#setup" onClick={requestSetup}>
          {estimate ? 'Get my estimate' : 'Ask about setup'} <ArrowRight aria-hidden="true" size={16} />
        </a>
      </div>
    </figure>
  );
}
