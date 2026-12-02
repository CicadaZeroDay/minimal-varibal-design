import { tradeIndustries } from './industry-trades';
import { serviceIndustries } from './industry-services';

export const industries = [...tradeIndustries, ...serviceIndustries];
export const industryPath = (slug: string) => `/industries/${slug}`;
export const domain = 'https://nomissedcalls.uk';
