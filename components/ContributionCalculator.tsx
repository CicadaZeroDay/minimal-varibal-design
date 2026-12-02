import { useId, useState } from 'react';
import { estimateContribution, pounds } from '../src/contribution';

const inputs = [
  { key: 'leadCount', label: 'Missed enquiries we could capture each month', initial: 20, max: 10000 },
  { key: 'conversionPercent', label: 'Share that become completed jobs (%)', initial: 30, max: 100 },
  { key: 'revenuePerJob', label: 'Revenue per completed job (£)', initial: 180, max: 100000 },
  { key: 'variableCostPerJob', label: 'Direct costs per job (£)', initial: 60, max: 100000 },
  { key: 'monthlyServiceCost', label: 'Monthly answering cost (£)', initial: 399, max: 100000 },
] as const;

type Values = Record<(typeof inputs)[number]['key'], number>;

export default function ContributionCalculator() {
  const id = useId();
  const [values, setValues] = useState<Values>(() => Object.fromEntries(inputs.map(({ key, initial }) => [key, initial])) as Values);
  const { net, converted } = estimateContribution(values);

  return (
    <div className="nmc-calculator">
      <div className="nmc-calculator-fields">
        {inputs.map(({ key, label, max }) => (
          <label key={key} htmlFor={`${id}-${key}`}>
            {label}
            <input
              id={`${id}-${key}`}
              type="number"
              inputMode="decimal"
              min={0}
              max={max}
              step="any"
              value={values[key]}
              onChange={(event) => {
                const value = event.target.valueAsNumber;
                setValues((previous) => ({
                  ...previous,
                  [key]: Number.isFinite(value) ? Math.min(Math.max(value, 0), max) : 0,
                }));
              }}
            />
          </label>
        ))}
      </div>
      <output>
        <span>Estimated monthly contribution</span>
        <strong>{pounds.format(net)}</strong>
        <span>{converted.toLocaleString('en-GB', { maximumFractionDigits: 1 })} additional completed jobs on average</span>
      </output>
    </div>
  );
}
