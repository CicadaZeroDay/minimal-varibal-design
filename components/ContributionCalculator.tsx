import { useId, useState } from 'react';
import { track } from '@vercel/analytics';
import { ArrowUpRight } from 'lucide-react';
import { answeringPrice, estimateMissedCalls, pounds, type EstimateFigures } from '../src/contribution';
import { enquiryMessage, whatsAppLink, type EnquiryIndustry, type EnquiryService } from '../src/enquiry';
import '../src/missed-call-calculator.css';

const defaultFigures: EstimateFigures = {
  leadCount: 20,
  conversionPercent: 30,
  contributionPerJob: 120,
};

const inputs = [
  { key: 'leadCount', label: 'Missed enquiries per month', max: 10_000, whole: true, error: 'Enter a whole number from 0 to 10,000.' },
  { key: 'conversionPercent', label: 'Turn into paid jobs (%)', max: 100, whole: false, error: 'Enter a percentage from 0 to 100.' },
  { key: 'contributionPerJob', label: 'Profit per paid job (£)', max: 100_000, whole: false, error: 'Enter a figure from £0 to £100,000.' },
] as const;

interface ContributionCalculatorProps {
  source?: string;
  industry?: EnquiryIndustry;
  service?: EnquiryService;
  initialFigures?: EstimateFigures;
}

function signedPounds(value: number) {
  return value > 0 ? `+${pounds.format(value)}` : pounds.format(value || 0);
}

export default function ContributionCalculator({
  source = '/',
  industry,
  service,
  initialFigures = defaultFigures,
}: ContributionCalculatorProps) {
  const id = useId();
  const [values, setValues] = useState(() => ({
    leadCount: String(initialFigures.leadCount),
    conversionPercent: String(initialFigures.conversionPercent),
    contributionPerJob: String(initialFigures.contributionPerJob),
  }));

  const parsed = inputs.map(({ key, max, whole }) => {
    const text = values[key].trim();
    const number = Number(text);
    return text && Number.isFinite(number) && number >= 0 && number <= max && (!whole || Number.isInteger(number))
      ? number
      : undefined;
  });

  const [leadCount, conversionPercent, contributionPerJob] = parsed;
  const figures = leadCount === undefined || conversionPercent === undefined || contributionPerJob === undefined
    ? undefined
    : { leadCount, conversionPercent, contributionPerJob };
  const estimate = figures && estimateMissedCalls(figures);
  const href = figures && whatsAppLink(enquiryMessage(source, { estimate: true, figures, industry, service }));
  const periods = estimate ? [
    {
      title: 'First month',
      cost: `${pounds.format(answeringPrice.monthly + answeringPrice.setup)} incl. setup`,
      result: Math.round(estimate.firstMonthNet * 100) / 100,
      breakEven: estimate.firstMonthBreakEven,
    },
    {
      title: 'Ongoing per month',
      cost: `${pounds.format(answeringPrice.monthly)} per month`,
      result: Math.round(estimate.net * 100) / 100,
      breakEven: estimate.monthlyBreakEven,
    },
  ] : [];

  return (
    <div className="nmc-calculator">
      <p className="nmc-calculator-caption">Illustrative estimate</p>
      <div className="nmc-calculator-fields">
        {inputs.map(({ key, label, max, whole, error }, index) => {
          const fieldId = `${id}-${key}`;
          const invalid = values[key] !== '' && parsed[index] === undefined;
          const help = key === 'contributionPerJob' ? `${fieldId}-help` : undefined;
          const description = [help, invalid ? `${fieldId}-error` : undefined].filter(Boolean).join(' ') || undefined;

          return (
            <div className="nmc-calculator-field" key={key}>
              <label htmlFor={fieldId}>{label}</label>
              <input
                id={fieldId}
                type="number"
                inputMode={whole ? 'numeric' : 'decimal'}
                min={0}
                max={max}
                step={whole ? 1 : 'any'}
                aria-describedby={description}
                aria-invalid={invalid || undefined}
                value={values[key]}
                onChange={(event) => {
                  const value = event.currentTarget.value;
                  setValues((previous) => ({ ...previous, [key]: value }));
                }}
              />
              {help && <small id={help}>After direct costs.</small>}
              {invalid && <small className="nmc-calculator-error" id={`${fieldId}-error`}>{error}</small>}
            </div>
          );
        })}
      </div>

      <div aria-live="polite" aria-atomic="true">
        {estimate ? (
          <div className="nmc-calculator-cards">
            {periods.map(({ title, cost, result, breakEven }) => (
              <div className="nmc-calculator-card" key={title}>
                <p className="nmc-calculator-period">{title}</p>
                <p className="nmc-calculator-cost">{cost}</p>
                <strong className="nmc-calculator-total" data-sign={Math.sign(result)}>{signedPounds(result)}</strong>
                <p className="nmc-calculator-break-even">
                  {breakEven === null
                    ? 'Break-even needs profit per job.'
                    : `${breakEven.toLocaleString('en-GB')} extra paid ${breakEven === 1 ? 'job' : 'jobs'} to break even`}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="nmc-calculator-prompt">Enter all three figures to see your estimate.</p>
        )}
      </div>
      <p className="nmc-calculator-caption">Results show the profit or loss after service fees, before tax and other overheads.</p>
      {href && (
        <a
          className="nmc-button nmc-calculator-send"
          href={href}
          onClick={() => track('whatsapp_enquiry_open', {
            page: source,
            intent: 'estimate',
            placement: 'calculator',
            ...(industry ? { industry: industry.slug } : {}),
            ...(service ? { service: service.slug } : {}),
          })}
        >
          Send my figures in WhatsApp <ArrowUpRight aria-hidden="true" size={18} />
        </a>
      )}
    </div>
  );
}
