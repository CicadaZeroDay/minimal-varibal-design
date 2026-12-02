import type { Industry } from './industry-types';

export const pounds = new Intl.NumberFormat('en-GB', {
  style: 'currency',
  currency: 'GBP',
  maximumFractionDigits: 2,
  minimumFractionDigits: 0,
});

export function estimateContribution(example: Omit<Industry['example'], 'explanation'>) {
  const converted = example.leadCount * example.conversionPercent / 100;
  const net = converted * (example.revenuePerJob - example.variableCostPerJob)
    - example.monthlyServiceCost;
  return { converted, net };
}
