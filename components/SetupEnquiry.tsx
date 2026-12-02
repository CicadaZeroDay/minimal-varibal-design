import { useId, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { track } from '@vercel/analytics';
import { enquiryMessage, normaliseContact, salesEmail, whatsAppLink } from '../src/enquiry';
import type { EnquiryIndustry, EnquiryService } from '../src/enquiry';

export default function SetupEnquiry({ source, industry, service, estimate = false }: {
  source: string;
  industry?: EnquiryIndustry;
  service?: EnquiryService;
  estimate?: boolean;
}) {
  const inputId = useId();
  const hintId = useId();
  const errorId = useId();
  const contactDetails = useRef<HTMLDetailsElement>(null);
  const [contact, setContact] = useState('');
  const [error, setError] = useState(false);
  const directMessage = enquiryMessage(source, { industry, service, estimate });
  const directLink = whatsAppLink(directMessage);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validContact = normaliseContact(contact);
    if (contact.trim() && !validContact) {
      setError(true);
      if (contactDetails.current) contactDetails.current.open = true;
      document.getElementById(inputId)?.focus();
      return;
    }

    const message = enquiryMessage(source, { contact: validContact ?? undefined, industry, service, estimate });
    const href = whatsAppLink(message);
    if (!href) return;
    track('whatsapp_enquiry_open', {
      page: source,
      ...(industry ? { industry: industry.slug } : {}),
      ...(service ? { service: service.slug } : {}),
      ...(estimate ? { intent: 'estimate', placement: 'hero' } : {}),
      contact_added: Boolean(validContact),
    });
    window.location.assign(href);
  }

  return (
    <section className={estimate ? 'nmc-enquiry nmc-enquiry-estimate' : 'nmc-enquiry'} id="setup" aria-labelledby="setup-heading">
      {!estimate && <MessageCircle aria-hidden="true" className="nmc-enquiry-icon" />}
      <h2 id="setup-heading" className={estimate ? 'sr-only' : undefined}>{estimate ? 'Missed-call estimate' : 'Request a setup'}</h2>
      {directLink ? (
        <>
          {service ? (
            <p>Ask us about <strong>{service.name.toLowerCase()}</strong> for your business.</p>
          ) : !estimate && (
            <p>Tell us which calls you miss. We’ll show you what the AI receptionist could handle.</p>
          )}
          <form onSubmit={handleSubmit} className="nmc-enquiry-form">
            <button className="nmc-button" type="submit" aria-describedby={hintId}>
              {estimate ? 'Get my missed-call estimate' : 'Continue in WhatsApp'} <ArrowUpRight aria-hidden="true" size={19} />
            </button>
            <p id={hintId} className="nmc-enquiry-hint">
              {estimate ? 'Opens WhatsApp. Tap Send to ask for your estimate.' : 'Tap Send in WhatsApp to share your request.'}
            </p>
            <details className="nmc-enquiry-details" ref={contactDetails}>
              <summary>Add a callback number or email</summary>
              <label htmlFor={inputId}>Phone number or email</label>
              <input
                id={inputId}
                type="text"
                placeholder="e.g. 07700 900123"
                value={contact}
                onChange={(event) => {
                  setContact(event.target.value);
                  setError(false);
                }}
                maxLength={160}
                autoCapitalize="none"
                spellCheck={false}
                aria-invalid={error || undefined}
                aria-describedby={error ? errorId : undefined}
              />
              {error && <p id={errorId} role="alert" className="nmc-enquiry-error">Enter a valid phone number or email address.</p>}
            </details>
          </form>
          <a className="nmc-enquiry-noscript" href={directLink}>{estimate ? 'Open WhatsApp to get an estimate' : 'Open WhatsApp to ask about setup'}</a>
        </>
      ) : (
        <p>Email <a href={`mailto:${salesEmail}?body=${encodeURIComponent(directMessage)}`}>{salesEmail}</a> to ask about your call setup.</p>
      )}
    </section>
  );
}
