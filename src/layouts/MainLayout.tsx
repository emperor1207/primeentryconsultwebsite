import { Outlet } from 'react-router-dom';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { ScrollToTop } from '../components/layout/ScrollToTop';
import { site } from '../data/site';

export default function MainLayout() {
  return (
    <>
      <a href="#main" className="fixed left-4 top-4 z-50 -translate-y-24 rounded-md bg-gold px-4 py-2 font-semibold text-navy shadow-lift transition focus:translate-y-0">Skip to main content</a>
      <ScrollToTop />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none"><Outlet /></main>
      <Footer />
      <a
        href={site.whatsapp.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with PrimeEntry Consult on WhatsApp ${site.whatsapp.display}`}
        className="fixed bottom-5 right-5 z-40 h-16 w-16 rounded-full bg-white shadow-[0_10px_30px_rgba(16,29,49,.28)] ring-1 ring-navy/10 transition hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(16,29,49,.34)] focus:outline-none focus:ring-4 focus:ring-gold/50"
      >
        <img src="/images/whatsapp-logo.png" alt="" className="h-full w-full rounded-full object-cover" />
      </a>
    </>
  );
}
