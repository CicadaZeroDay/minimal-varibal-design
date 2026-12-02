import type { Industry } from './industry-types';

export const answeringPrice = { monthly: 399, setup: 450, annual: 2500 } as const;

export interface EstimateFigures {
  leadCount: number;
  conversionPercent: number;
  contributionPerJob: number;
}

export const pounds = new Intl.NumberFormat('en-GB', {
  style: 'currency',
  currency: 'GBP',
  maximumFractionDigits: 2,
  minimumFractionDigits: 0,
});

function projectContribution(figures: EstimateFigures, monthlyCost: number) {
  const converted = figures.leadCount * figures.conversionPercent / 100;
  const net = converted * figures.contributionPerJob - monthlyCost;
  return { converted, net };
}

export function estimateContribution(example: Omit<Industry['example'], 'explanation'>) {
  return projectContribution({
    leadCount: example.leadCount,
    conversionPercent: example.conversionPercent,
    contributionPerJob: example.revenuePerJob - example.variableCostPerJob,
  }, example.monthlyServiceCost);
}

export function estimateMissedCalls(figures: EstimateFigures) {
  const { converted, net } = projectContribution(figures, answeringPrice.monthly);
  const jobPennies = Math.round(figures.contributionPerJob * 100);
  const jobsToCover = (cost: number) => jobPennies > 0 ? Math.ceil(cost * 100 / jobPennies) : null;

  return {
    converted,
    net,
    firstMonthNet: net - answeringPrice.setup,
    monthlyBreakEven: jobsToCover(answeringPrice.monthly),
    firstMonthBreakEven: jobsToCover(answeringPrice.monthly + answeringPrice.setup),
  };
}
