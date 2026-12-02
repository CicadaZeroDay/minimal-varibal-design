import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useLocation } from 'react-router-dom';

export default function Navbar() {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const home = pathname === '/';
  const estimate = home || pathname === '/industries/plumbers';
  const onArticle = pathname.startsWith('/blog/') && pathname !== '/blog/';
  const setup = home || pathname.startsWith('/industries') || onArticle ? '#setup' : '/#setup';

  return (
    <header className="nmc-header">
      <div className="nmc-shell nmc-header-inner">
        <a href="/" className="nmc-brand" aria-label="No Missed Calls home">
          <img src="/favicon.svg" width="34" height="34" alt="" />
          <span>No Missed <em>Calls</em></span>
        </a>
        <button
          type="button"
          className="nmc-menu-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-controls="site-menu"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav id="site-menu" className={mobileOpen ? 'nmc-menu nmc-menu-open' : 'nmc-menu'} aria-label="Main navigation">
          <a href={home ? '#services' : '/#services'} onClick={() => setMobileOpen(false)}>Services</a>
          <a href={home ? '#how-it-works' : '/#how-it-works'} onClick={() => setMobileOpen(false)}>How it works</a>
          <a href="/industries" aria-current={pathname === '/industries' ? 'page' : undefined}>Industries</a>
          <a href={home ? '#pricing' : '/#pricing'} onClick={() => setMobileOpen(false)}>Pricing</a>
          <a href="/blog" aria-current={pathname === '/blog' ? 'page' : undefined}>Blog</a>
          <a href={setup} className="nmc-header-cta" onClick={() => setMobileOpen(false)}>
            {estimate ? 'Get an estimate' : 'Request a setup'} <ArrowUpRight aria-hidden="true" size={16} />
          </a>
        </nav>
      </div>
    </header>
  );
}
