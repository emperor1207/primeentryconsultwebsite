import { Compass, Eye, Lock, Scale, ShieldCheck, Sparkles, Target, UserCheck } from 'lucide-react';
import { PageHero } from '../components/ui/PageHero';
import { Section, SectionHeading } from '../components/ui/Section';
import { Reveal } from '../components/ui/Reveal';
import { ButtonLink } from '../components/ui/Button';
import { CtaBand } from '../components/ui/CtaBand';
import { LegalNotice } from '../components/ui/Notice';
import { usePageSeo } from '../hooks/usePageSeo';

const values = [
  { i: ShieldCheck, t: 'Accuracy', d: 'Every statement should trace back to a record.' }, { i: Scale, t: 'Integrity', d: 'We never invent or misrepresent evidence.' },
  { i: Lock, t: 'Privacy', d: 'Authorized, appropriately redacted materials only.' }, { i: Eye, t: 'Transparency', d: 'Clear scope, clear limits.' },
  { i: UserCheck, t: 'Individualization', d: 'Documents built around your actual record.' }, { i: Sparkles, t: 'Verifiability', d: 'Sources that can be independently checked.' },
];

export default function AboutPage() {
  usePageSeo('/about');
  return (
    <>
      <PageHero crumbs={[{ label: 'About' }]} eyebrow="About PrimeEntry Consult" title="Research-Driven Documentation. Evidence-Focused Preparation."
        intro="PrimeEntry Consult is an independent documentation consultancy focused on U.S. immigration-related administrative materials, professional plans, business plans and evidence organization. We support professionals and businesses seeking careful factual research, clear document structure and consistent supporting records." />
      <Section labelledBy="mv-t">
        <h2 id="mv-t" className="sr-only">Mission and vision</h2>
        <div className="grid gap-6 md:grid-cols-2">
          <Reveal><div className="card h-full p-8"><Target aria-hidden="true" className="text-gold-700" size={28} strokeWidth={1.5} /><h3 className="mt-4 font-serif text-2xl font-semibold text-navy">Mission</h3><p className="mt-2 text-ink/80">To help clients organize verifiable professional records and prepare clear, accurate administrative documentation.</p></div></Reveal>
          <Reveal delay={90}><div className="card h-full p-8"><Compass aria-hidden="true" className="text-gold-700" size={28} strokeWidth={1.5} /><h3 className="mt-4 font-serif text-2xl font-semibold text-navy">Vision</h3><p className="mt-2 text-ink/80">To be a trusted resource for precise, transparent and research-driven documentation support.</p></div></Reveal>
        </div>
      </Section>
      <Section tone="paper" labelledBy="val-t">
        <SectionHeading id="val-t" eyebrow="Values" title="The principles behind every document" />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{values.map((v, i) => (<li key={v.t}><Reveal delay={(i % 3) * 70} className="h-full"><div className="card h-full p-7"><v.i aria-hidden="true" className="text-gold-700" size={28} strokeWidth={1.5} /><h3 className="mt-4 font-serif text-xl font-semibold text-navy">{v.t}</h3><p className="mt-2 text-ink/75">{v.d}</p></div></Reveal></li>))}</ul>
      </Section>
      <Section labelledBy="ex-t">
        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal><h2 id="ex-t" className="h-section">Expertise</h2><div className="gold-rule mt-5" aria-hidden="true" />
            <p className="lead mt-6">Reviewing EB-2 NIW, EB-1A, L-1A, O-1, E-2, TN, F-1 and RFE matters, with particular focus on advanced-degree and STEM backgrounds. These are review counts, not claims of legal representation or guaranteed results.</p>
            <ButtonLink to="/our-work/historical-report" variant="secondary" className="mt-6" arrow>View Historical Report</ButtonLink></Reveal>
          <Reveal delay={100}><h2 className="h-section">Method</h2><div className="gold-rule mt-5" aria-hidden="true" />
            <p className="lead mt-6">We emphasize factual evidence mapping, independent source research, professional achievement records, realistic implementation plans and internal consistency. For EB-2 NIW matters, the Dhanasar framework may inform the organization of records, but legal interpretation and case-specific argumentation belong to an authorized professional.</p></Reveal>
        </div>
      </Section>
      <Section tone="navy" labelledBy="law-t">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8"><p className="eyebrow mb-3">For attorneys</p><h2 id="law-t" className="h-section !text-white">Documentation Support for Law Firms</h2><div className="gold-rule mt-5" aria-hidden="true" />
            <p className="lead mt-5">PrimeEntry Consult welcomes inquiries from U.S. immigration law firms seeking contract research, administrative drafting, professional-plan development, exhibit organization or factual document support. Work is performed within a defined scope under the retaining firm&apos;s attorney direction, supervision and final review. PrimeEntry Consult does not currently claim a law firm partnership or provide independent legal services.</p></div>
          <div className="lg:col-span-4 lg:text-right"><ButtonLink to="/contact?topic=law-firm" arrow>Discuss Law Firm Support</ButtonLink></div>
        </div>
      </Section>
      <Section><LegalNotice /></Section>
      <CtaBand />
    </>
  );
}
