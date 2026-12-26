import { Link } from 'react-router-dom';
import { ArrowUpRight, HelpCircle, Newspaper } from 'lucide-react';
import { PageHero } from '../components/ui/PageHero';
import { Section } from '../components/ui/Section';
import { Reveal } from '../components/ui/Reveal';
import { LegalNotice } from '../components/ui/Notice';
import { CtaBand } from '../components/ui/CtaBand';
import { usePageSeo } from '../hooks/usePageSeo';

export default function ResourcesPage() {
  usePageSeo('/resources');
  const card = 'card card-hover flex h-full flex-col p-7';
  return (
    <>
      <PageHero crumbs={[{ label: 'Resources' }]} eyebrow="Resources" title="Resources for Better Documentation" intro="Practical information on records organization, research standards, professional plans and confidentiality. Educational content only, not case-specific immigration legal advice." />
      <Section labelledBy="res-t">
        <h2 id="res-t" className="sr-only">Resource library</h2>
        <ul className="grid gap-6 md:grid-cols-3">
          <li><Reveal className="h-full"><Link to="/resources/faq" className={card}><HelpCircle aria-hidden="true" className="text-gold-700" size={30} strokeWidth={1.5} /><h3 className="mt-4 font-serif text-xl font-semibold text-navy">FAQs</h3><p className="mt-2 flex-1 text-sm text-ink/75">Clear answers about our documentation services and their limits.</p><span className="link-arrow mt-5 text-sm">Read the FAQs &rarr;</span></Link></Reveal></li>
          <li><Reveal delay={80} className="h-full"><Link to="/resources/insights" className={card}><Newspaper aria-hidden="true" className="text-gold-700" size={30} strokeWidth={1.5} /><h3 className="mt-4 font-serif text-xl font-semibold text-navy">Insights</h3><p className="mt-2 flex-1 text-sm text-ink/75">Articles on evidence organization, source verification and professional plans.</p><span className="link-arrow mt-5 text-sm">Read insights &rarr;</span></Link></Reveal></li>
          <li><Reveal delay={160} className="h-full"><a href="https://www.uscis.gov/" target="_blank" rel="noopener noreferrer" className={card}><ArrowUpRight aria-hidden="true" className="text-gold-700" size={30} strokeWidth={1.5} /><h3 className="mt-4 font-serif text-xl font-semibold text-navy">Official USCIS Information</h3><p className="mt-2 flex-1 text-sm text-ink/75">The official source for forms, policy and case information. This link goes to an external government website.</p><span className="link-arrow mt-5 text-sm">Visit uscis.gov (external) <span className="sr-only">opens in a new tab</span></span></a></Reveal></li>
        </ul>
        <LegalNotice className="mt-12" />
      </Section>
      <CtaBand />
    </>
  );
}
