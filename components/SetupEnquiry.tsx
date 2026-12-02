import { useId, useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { track } from '@vercel/analytics';
import { enquiryMessage, normaliseContact, salesEmail, whatsAppLink } from '../src/enquiry';

export default function SetupEnquiry({ source }: { source: string }) {
  const inputId = useId();
  const hintId = useId();
  const errorId = useId();
  const [contact, setContact] = useState('');
  const [error, setError] = useState(false);
  const hasWhatsApp = Boolean(whatsAppLink());

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validContact = normaliseContact(contact);
    if (!validContact) {
      setError(true);
      document.getElementById(inputId)?.focus();
      return;
    }

    const message = enquiryMessage(source, validContact);
    const href = whatsAppLink(message);
    if (!href) return;
    track('whatsapp_enquiry_open', { page: source });
    window.location.assign(href);
  }

  return (
    <section className="nmc-enquiry" id="setup" aria-labelledby="setup-heading">
      <MessageCircle aria-hidden="true" className="nmc-enquiry-icon" />
      <h2 id="setup-heading">Request a setup</h2>
      {hasWhatsApp ? (
        <>
          <p>Leave a contact so we can ask about your business and explain how we would handle your calls.</p>
          <form onSubmit={handleSubmit} className="nmc-enquiry-form">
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
              required
              aria-invalid={error || undefined}
              aria-describedby={error ? `${hintId} ${errorId}` : hintId}
            />
            {error && <p id={errorId} role="alert" className="nmc-enquiry-error">Enter a valid phone number or email address.</p>}
            <button className="nmc-button" type="submit">
              Continue in WhatsApp <ArrowUpRight aria-hidden="true" size={19} />
            </button>
            <p id={hintId} className="nmc-enquiry-hint">WhatsApp opens with your request filled in. Tap Send there to share it with us.</p>
          </form>
          <a className="nmc-enquiry-noscript" href={whatsAppLink() || undefined}>Open WhatsApp to ask about setup</a>
        </>
      ) : (
        <p>Email <a href={`mailto:${salesEmail}`}>{salesEmail}</a> with a number we can call and a little about your business.</p>
      )}
    </section>
  );
}
