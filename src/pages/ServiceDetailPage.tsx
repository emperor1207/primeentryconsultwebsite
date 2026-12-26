import { Link, useParams } from 'react-router-dom';
import { Ban, Check } from 'lucide-react';
import { PageHero } from '../components/ui/PageHero';
import { Section, SectionHeading } from '../components/ui/Section';
import { Reveal } from '../components/ui/Reveal';
import { ButtonLink } from '../components/ui/Button';
import { LegalNotice } from '../components/ui/Notice';
import { getService, notDo, servicePath, workflow } from '../data/services';
import { usePageSeo } from '../hooks/usePageSeo';
import NotFoundPage from './NotFoundPage';

export default function ServiceDetailPage() {
  const { slug = '' } = useParams();
  const s = getService(slug);
  usePageSeo(s ? servicePath(s) : '/404', s ? { jsonLd: { '@context': 'https://schema.org', '@type': 'Service', name: s.title, description: s.metaDescription, provider: { '@type': 'ProfessionalService', name: 'PrimeEntry Consult' } } } : undefined);
  if (!s) return <NotFoundPage />;
  return (
    <>
      <PageHero crumbs={[{ label: 'Services', to: '/services' }, { label: s.shortName }]} eyebrow="Documentation support" title={s.title} intro={s.intro} />
      <Section labelledBy="org-t">
        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal><h2 id="org-t" className="h-section">What We Can Help Organize</h2><div className="gold-rule mt-5" aria-hidden="true" />
            <ul className="mt-7 space-y-3.5">{s.bullets.map((b) => <li key={b} className="flex gap-3 leading-snug text-ink/85"><Check aria-hidden="true" size={18} className="mt-0.5 shrink-0 text-gold-700" strokeWidth={2.5} />{b}</li>)}</ul></Reveal>
          <Reveal delay={100}>
            <div className="card p-8"><h2 className="font-serif text-2xl font-semibold text-navy">What We Do Not Do</h2>
              <ul className="mt-5 space-y-3">{notDo.map((d) => <li key={d} className="flex gap-3 text-ink/85"><Ban aria-hidden="true" size={18} className="mt-0.5 shrink-0 text-navy/60" />No — {d.toLowerCase()}</li>)}</ul>
              {s.limit && <p className="mt-5 border-t border-navy/10 pt-4 text-sm font-medium text-navy">{s.limit}</p>}</div>
          </Reveal>
        </div>
      </Section>
      <Section tone="paper" labelledBy="how-t">
        <SectionHeading id="how-t" eyebrow="Process" title="How We Work" />
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{workflow.map((w, i) => <li key={w.title}><Reveal delay={i * 70} className="h-full"><div className="card h-full p-6"><span className="font-serif text-3xl font-semibold text-gold-600" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span><h3 className="mt-2 font-serif text-lg font-semibold text-navy">{w.title}</h3><p className="mt-2 text-sm text-ink/75">{w.text}</p></div></Reveal></li>)}</ol>
        <div className="mt-12 flex flex-wrap items-center gap-4"><ButtonLink to={`/get-started?service=${s.slug}`} arrow>Request {s.shortName} Documentation Support</ButtonLink><Link to="/resources/faq" className="link-arrow">Read our FAQ &rarr;</Link></div>
        <LegalNotice variant="service" className="mt-10" />
      </Section>
    </>
  );
}
