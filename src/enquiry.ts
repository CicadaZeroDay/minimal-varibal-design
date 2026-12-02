import { pounds, type EstimateFigures } from './contribution';

export const salesEmail = 'sales@nomissedcalls.uk';
export const salesPhone = '+44 7476 947803';

export interface EnquiryIndustry {
  slug: string;
  name: string;
}

export interface EnquiryService {
  slug: string;
  name: string;
}

export function normaliseContact(value: string) {
  const contact = value.trim();
  if (contact.length > 160) return null;

  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)) return contact;

  const phone = contact.replace(/[ ().-]/g, '');
  return /^(?:\+\d{8,15}|0\d{9,10})$/.test(phone) ? phone : null;
}

export interface EnquiryDetails {
  contact?: string;
  industry?: EnquiryIndustry;
  service?: EnquiryService;
  estimate?: boolean;
  figures?: EstimateFigures;
}

export function enquiryMessage(source: string, { contact, industry, service, estimate, figures }: EnquiryDetails) {
  return [
    estimate
      ? 'Hi, could you help me estimate the value of missed calls for my business?'
      : "Hi, I'm interested in setting up an AI receptionist for my business.",
    ...(industry ? [`Industry: ${industry.name}`] : []),
    ...(service ? [`Service: ${service.name}`] : []),
    ...(figures ? [
      'My estimate inputs (including any assumptions):',
      `Missed enquiries per month: ${figures.leadCount}`,
      `Share becoming paid jobs: ${figures.conversionPercent}%`,
      `Profit per paid job after direct costs: ${pounds.format(figures.contributionPerJob)}`,
    ] : []),
    ...(contact ? [`My contact details are ${contact}.`] : []),
    `Page: ${source}`,
  ].join('\n');
}

export function whatsAppLink(message?: string) {
  const number = import.meta.env.VITE_WHATSAPP_NUMBER;
  if (typeof number !== 'string' || !/^[1-9]\d{7,14}$/.test(number)) return null;
  return `https://wa.me/${number}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
}
