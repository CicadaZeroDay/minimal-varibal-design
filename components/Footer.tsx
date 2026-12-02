import { Mail, MessageCircle, Phone } from 'lucide-react';
import { salesEmail, salesPhone, whatsAppLink } from '../src/enquiry';

export default function Footer() {
  const whatsapp = whatsAppLink();
  return (
    <footer className="nmc-footer">
      <div className="nmc-shell">
        <div className="nmc-footer-main">
          <div>
            <a href="/" className="nmc-brand" aria-label="No Missed Calls home">
              <img src="/favicon.svg" width="34" height="34" alt="" />
              <span>No Missed <em>Calls</em></span>
            </a>
            <p>AI call answering for UK businesses.</p>
          </div>
          <nav aria-label="Footer navigation">
            <a href="/#services">Services</a>
            <a href="/#how-it-works">How it works</a>
            <a href="/industries">Industry guides</a>
            <a href="/blog">Blog</a>
          </nav>
          <address>
            <a href={`mailto:${salesEmail}`}><Mail aria-hidden="true" size={16} /> {salesEmail}</a>
            <a href={`tel:${salesPhone.replace(/\s/g, '')}`}><Phone aria-hidden="true" size={16} /> {salesPhone}</a>
            {whatsapp && <a href={whatsapp}><MessageCircle aria-hidden="true" size={16} /> WhatsApp</a>}
          </address>
        </div>
        <p className="nmc-footer-legal">No Missed Calls · AI10P Ltd (UK company 16542108)</p>
      </div>
    </footer>
  );
}
