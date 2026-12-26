import { Link } from 'react-router-dom';
import { Logo } from '../ui/Logo';
import { channels } from './channels';
import { FOOTER_DISCLAIMER, site } from '../../data/site';
import { serviceLinks, ourWorkLinks } from './navData';

const H = ({ children }: { children: React.ReactNode }) => <h2 className="mb-4 font-sans text-sm font-semibold uppercase tracking-widest !text-white">{children}</h2>;

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="on-dark no-print bg-navy-950 text-white/80">
      <div className="container-x py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo onDark />
            <p className="mt-5 max-w-sm font-serif text-lg italic text-gold-300">{site.tagline}</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">Research-driven documentation support for professionals and businesses navigating U.S. immigration-related documentation.</p>
            <ul className="mt-6 flex flex-wrap gap-2.5" aria-label="Contact and social links">
              {channels.map((c) => (
                <li key={c.id}><a href={c.href} aria-label={`${c.label}: ${c.value}`} {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/85 transition hover:border-gold hover:bg-gold hover:text-navy"><c.icon size={18} aria-hidden={true} strokeWidth={1.8} /></a></li>))}
            </ul>
          </div>
          <nav aria-label="Services" className="lg:col-span-3">
            <H>Services</H>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm lg:grid-cols-1">{serviceLinks.map((s) => <li key={s.to}><Link to={s.to} className="hover:text-gold-300">{s.label}</Link></li>)}</ul>
          </nav>
          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-5">
            <nav aria-label="Company"><H>Company</H><ul className="space-y-2.5 text-sm">
              {[['/about', 'About'], ['/testimonials', 'Testimonials'], ['/resources', 'Resources'], ['/resources/faq', 'FAQ'], ['/contact', 'Contact'], ['/get-started', 'Get Started']].map(([to, l]) => <li key={to}><Link to={to} className="hover:text-gold-300">{l}</Link></li>)}</ul></nav>
            <nav aria-label="Our work"><H>Our Work</H><ul className="space-y-2.5 text-sm">{ourWorkLinks.map((l) => <li key={l.to}><Link to={l.to} className="hover:text-gold-300">{l.label}</Link></li>)}</ul></nav>
            <nav aria-label="Legal"><H>Legal</H><ul className="space-y-2.5 text-sm">
              {[['/privacy-policy', 'Privacy Policy'], ['/terms', 'Terms of Service'], ['/disclaimer', 'Disclaimer']].map(([to, l]) => <li key={to}><Link to={to} className="hover:text-gold-300">{l}</Link></li>)}</ul></nav>
          </div>
        </div>
        <div className="mt-12 grid gap-6 border-t border-white/10 pt-8 text-sm md:grid-cols-2">
          <div>
            <p className="font-semibold text-white">Contact</p>
            <p className="mt-2"><a className="hover:text-gold-300" href={`mailto:${site.email}`}>{site.email}</a></p>
            <p className="mt-1"><a className="hover:text-gold-300" href={site.whatsapp.url} target="_blank" rel="noopener noreferrer">WhatsApp {site.whatsapp.display}</a></p>
            <p className="mt-1 flex flex-wrap gap-x-4"><a className="hover:text-gold-300" href={site.social.upwork} target="_blank" rel="noopener noreferrer">Upwork</a><a className="hover:text-gold-300" href={site.social.facebook} target="_blank" rel="noopener noreferrer">Facebook</a><a className="hover:text-gold-300" href={site.social.instagram} target="_blank" rel="noopener noreferrer">Instagram {site.social.instagramHandle}</a><a className="hover:text-gold-300" href={site.social.threads} target="_blank" rel="noopener noreferrer">Threads {site.social.threadsHandle}</a></p>
          </div>
          <p className="text-xs leading-relaxed text-white/65">{FOOTER_DISCLAIMER}</p>
        </div>
        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/55 sm:flex-row"><p>&copy; {year} {site.name}. All rights reserved.</p><p>Not affiliated with USCIS or any government agency.</p></div>
      </div>
    </footer>
  );
}
