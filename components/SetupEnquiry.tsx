import { useId, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { track } from '@vercel/analytics';
import { enquiryMessage, normaliseContact, salesEmail, whatsAppLink } from '../src/enquiry';
import type { EnquiryIndustry, EnquiryService } from '../src/enquiry';

export default function SetupEnquiry({ source, industry, service }: {
  source: string;
  industry?: EnquiryIndustry;
  service?: EnquiryService;
}) {
  const inputId = useId();
  const hintId = useId();
  const errorId = useId();
  const contactDetails = useRef<HTMLDetailsElement>(null);
  const [contact, setContact] = useState('');
  const [error, setError] = useState(false);
  const directMessage = enquiryMessage(source, { industry, service });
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

    const message = enquiryMessage(source, { contact: validContact ?? undefined, industry, service });
    const href = whatsAppLink(message);
    if (!href) return;
    track('whatsapp_enquiry_open', {
      page: source,
      ...(industry ? { industry: industry.slug } : {}),
      ...(service ? { service: service.slug } : {}),
      contact_added: Boolean(validContact),
    });
    window.location.assign(href);
  }

  return (
    <section className="nmc-enquiry" id="setup" aria-labelledby="setup-heading">
      <MessageCircle aria-hidden="true" className="nmc-enquiry-icon" />
      <h2 id="setup-heading">Request a setup</h2>
      {directLink ? (
        <>
          <p>{service ? <>Ask us about <strong>{service.name.toLowerCase()}</strong> for your business.</> : 'Tell us which calls you miss. We’ll show you what the AI receptionist could handle.'}</p>
          <form onSubmit={handleSubmit} className="nmc-enquiry-form">
            <button className="nmc-button" type="submit" aria-describedby={hintId}>
              Continue in WhatsApp <ArrowUpRight aria-hidden="true" size={19} />
            </button>
            <p id={hintId} className="nmc-enquiry-hint">Tap Send in WhatsApp to share your request.</p>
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
          <a className="nmc-enquiry-noscript" href={directLink}>Open WhatsApp to ask about setup</a>
        </>
      ) : (
        <p>Email <a href={`mailto:${salesEmail}?body=${encodeURIComponent(directMessage)}`}>{salesEmail}</a> to ask about your call setup.</p>
      )}
    </section>
  );
}
