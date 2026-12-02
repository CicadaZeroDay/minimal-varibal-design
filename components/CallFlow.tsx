import { useEffect, useRef, useState } from 'react';
import {
  ArrowDownRight,
  ArrowRight,
  Check,
  ClipboardCheck,
  GitBranch,
  Pause,
  PhoneIncoming,
  Play,
  ReceiptText,
  RotateCcw,
  Wrench,
} from 'lucide-react';
import '../src/call-flow.css';

const steps = [
  { title: 'Call forwarded', icon: PhoneIncoming, duration: 2600 },
  { title: 'Lead qualified', icon: ClipboardCheck, duration: 4900 },
  { title: 'Next step', icon: GitBranch, duration: 1100 },
] as const;

const routes = {
  team: {
    question: 'Can someone look at my brakes this week?',
    fields: ['Brake repair', 'Registration', 'Callback number'],
    outcome: 'Ready for a callback',
    detail: 'The service desk gets the vehicle details and the caller’s preferred time. Your team checks availability and prepares the quote.',
  },
  invoice: {
    question: 'Can I book your £79 winter check?',
    fields: ['Winter check', 'Registration', 'Billing details'],
    outcome: 'Example invoice sent',
    detail: 'Once the customer confirms the service and its agreed price, connected billing sends an invoice with a payment link.',
  },
} as const;

type Outcome = keyof typeof routes;
type Playback = 'waiting' | 'playing' | 'paused' | 'complete';

export default function CallFlow() {
  const consoleElement = useRef<HTMLDivElement>(null);
  const hasEntered = useRef(false);
  const [ready, setReady] = useState(false);
  const [step, setStep] = useState(0);
  const [outcome, setOutcome] = useState<Outcome>('team');
  const [playback, setPlayback] = useState<Playback>('waiting');
  const current = routes[outcome];
  const playing = playback === 'playing';
  const lastStep = steps.length - 1;

  useEffect(() => {
    const element = consoleElement.current;
    if (!element) return;
    setReady(true);

    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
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
  }, [playing, step, lastStep]);

  function selectStep(index: number) {
    hasEntered.current = true;
    setStep(index);
    setPlayback(index === lastStep ? 'complete' : 'paused');
  }

  function selectOutcome(next: Outcome) {
    setOutcome(next);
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
      aria-label="Garage call example"
      data-step={step}
      data-playing={playing}
      data-ready={ready}
    >
      <div className="nmc-flow-bar">
        <p><span aria-hidden="true" /> Garage call example</p>
        <button className="nmc-flow-playback" disabled={!ready} type="button" onClick={togglePlayback}>
          <PlaybackIcon aria-hidden="true" size={15} />
          {playbackLabel}
        </button>
      </div>

      <div className="nmc-flow-body">
        <div className="nmc-flow-workshop">
          <img src="/workshop-call-flow.webp" alt="" loading="lazy" decoding="async" width="900" height="675" />
          <div className="nmc-flow-workshop-copy">
            <Wrench aria-hidden="true" size={22} />
            <p>Your team keeps working</p>
            <span>The next caller still gets an answer.</span>
          </div>
        </div>

        <div className="nmc-flow-console" ref={consoleElement}>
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
                  <span className="nmc-flow-step-icon"><Icon aria-hidden="true" size={18} /></span>
                  {title}
                </button>
              </li>
            ))}
          </ol>

          <div className="nmc-flow-screen">
            <div id="call-flow-stage-0" className="nmc-flow-frame nmc-flow-ring" aria-hidden={step !== 0}>
              <div className="nmc-flow-ring-icon"><PhoneIncoming aria-hidden="true" size={32} /></div>
              <div>
                <p className="nmc-flow-label">Business line</p>
                <p className="nmc-flow-title">Incoming call</p>
                <p>When the line is busy, the AI receptionist picks up.</p>
              </div>
              <div className="nmc-flow-wave" aria-hidden="true"><i /><i /><i /><i /><i /></div>
            </div>

            <div id="call-flow-stage-1" className="nmc-flow-frame nmc-flow-dialogue" aria-hidden={step !== 1}>
              <div className="nmc-flow-dialogue-row">
                <span>Caller</span>
                <p>“{current.question}”</p>
              </div>
              <div className="nmc-flow-dialogue-row nmc-flow-dialogue-agent">
                <span>AI receptionist</span>
                <p>“Of course. What’s your vehicle registration?”</p>
              </div>
              <ul className="nmc-flow-fields" aria-label="Details captured">
                {current.fields.map((field) => <li key={field}><Check aria-hidden="true" size={13} />{field}</li>)}
              </ul>
            </div>

            <div id="call-flow-stage-2" className="nmc-flow-frame nmc-flow-result" aria-hidden={step !== 2}>
              {outcome === 'team' ? (
                <div className="nmc-flow-result-card" key="team">
                  <ClipboardCheck aria-hidden="true" size={25} />
                  <div><p className="nmc-flow-label">Team follow-up</p><p className="nmc-flow-title">{current.outcome}</p></div>
                </div>
              ) : (
                <div className="nmc-flow-result-card nmc-flow-invoice" key="invoice">
                  <ReceiptText aria-hidden="true" size={25} />
                  <div><p className="nmc-flow-label">Winter check</p><p className="nmc-flow-title">{current.outcome}</p></div>
                  <strong>£79</strong>
                </div>
              )}
              <p className="nmc-flow-result-copy">{current.detail}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="nmc-flow-bottom">
        <p>Choose the next step</p>
        <div className="nmc-flow-routes" role="group" aria-label="Choose a call outcome">
          <button disabled={!ready} type="button" aria-pressed={outcome === 'team'} onClick={() => selectOutcome('team')}>
            Team follow-up <ArrowRight aria-hidden="true" size={15} />
          </button>
          <button disabled={!ready} type="button" aria-pressed={outcome === 'invoice'} onClick={() => selectOutcome('invoice')}>
            Send an invoice <ArrowDownRight aria-hidden="true" size={15} />
          </button>
        </div>
      </div>
      <figcaption>A quote request goes to your team. An invoice needs an approved price and connected billing.</figcaption>
    </figure>
  );
}
