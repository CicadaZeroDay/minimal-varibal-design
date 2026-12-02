import { track } from '@vercel/analytics';
import { ArrowUpRight, CalendarCheck, ClipboardCheck, GitBranch, MessageSquareText, PhoneIncoming, ReceiptText } from 'lucide-react';
import type { EnquiryService } from '../src/enquiry';

const services = [
  {
    slug: 'call-answering',
    name: 'Business call answering',
    description: 'Cover calls when the line is busy, your team is with a customer or you’re closed. Callers keep using the number they know.',
    action: 'Discuss call answering',
    icon: PhoneIncoming,
  },
  {
    slug: 'lead-qualification',
    name: 'Lead qualification',
    description: 'Ask about the job, postcode and best callback number. Send your team the details it needs to quote or arrange a visit.',
    action: 'Discuss lead qualification',
    icon: ClipboardCheck,
  },
  {
    slug: 'appointment-booking',
    name: 'Appointment booking',
    description: 'Collect preferred times for your team to confirm, or offer eligible slots when your diary and booking rules are connected.',
    action: 'Discuss bookings',
    icon: CalendarCheck,
  },
  {
    slug: 'messages-and-summaries',
    name: 'Messages and summaries',
    description: 'Get a short summary of the call with the caller’s details and the requested next step, so your team can follow up.',
    action: 'Discuss call summaries',
    icon: MessageSquareText,
  },
  {
    slug: 'call-transfers',
    name: 'Call transfers',
    description: 'Route calls to the department or person you choose using your transfer rules. Take a message when nobody can pick up.',
    action: 'Discuss call transfers',
    icon: GitBranch,
  },
  {
    slug: 'invoices-and-payments',
    name: 'Invoices and payment links',
    description: 'Send a link for an agreed price or deposit when your billing system is connected and the workflow supports it.',
    action: 'Discuss payment links',
    icon: ReceiptText,
  },
];

export default function Services({ onSelect }: { onSelect: (service: EnquiryService) => void }) {
  return (
    <section className="nmc-band" id="services" aria-labelledby="services-heading">
      <div className="nmc-section nmc-shell">
        <div className="nmc-section-heading">
          <h2 id="services-heading">AI receptionist services</h2>
          <p>Choose what happens after the phone rings. We’ll work out which options fit the way your business takes calls.</p>
        </div>
        <div className="nmc-service-grid">
          {services.map(({ slug, name, description, action, icon: Icon }) => (
            <article key={slug}>
              <span className="nmc-service-icon"><Icon aria-hidden="true" size={22} /></span>
              <h3>{name}</h3>
              <p>{description}</p>
              <a
                href="#setup"
                className="nmc-quiet-link"
                onClick={() => {
                  onSelect({ slug, name });
                  track('service_cta_click', { page: '/', service: slug });
                }}
              >
                {action} <ArrowUpRight aria-hidden="true" size={16} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
