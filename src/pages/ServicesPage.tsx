import { Link } from 'react-router-dom';
import { ArrowRight, Ban } from 'lucide-react';
import { PageHero } from '../components/ui/PageHero';
import { Section } from '../components/ui/Section';
import { Icon } from '../components/ui/Icon';
import { Reveal } from '../components/ui/Reveal';
import { CtaBand } from '../components/ui/CtaBand';
import { LegalNotice } from '../components/ui/Notice';
import { notDo, services, servicePath } from '../data/services';
import { usePageSeo } from '../hooks/usePageSeo';

export default function ServicesPage() {
  usePageSeo('/services');
  return (
    <>
      <PageHero crumbs={[{ label: 'Services' }]} eyebrow="Our services" title="Specialized Documentation Services"
        intro="Choose the documentation area relevant to your inquiry. We provide non-legal research, records organization, administrative drafting and planning deliverables within an agreed scope. We do not determine eligibility or advise which immigration classification to pursue." />
      <Section labelledBy="all-t">
        <h2 id="all-t" className="sr-only">All services</h2>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <li key={s.slug}><Reveal delay={(i % 3) * 70} className="h-full">
              <Link to={servicePath(s)} className="card card-hover group flex h-full flex-col p-7">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-navy text-gold-300"><Icon name={s.icon} size={22} /></span>
                <h3 className="mt-5 font-serif text-xl font-semibold text-navy">{s.shortName}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/75">{s.intro}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy group-hover:text-gold-700">Explore Documentation Support <ArrowRight aria-hidden="true" size={15} className="transition group-hover:translate-x-1" /></span>
              </Link></Reveal></li>))}
        </ul>
        <div className="mt-14 rounded-xl border border-navy/15 bg-paper p-8">
          <h2 className="font-serif text-2xl font-semibold text-navy">What we do not do</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">{notDo.map((d) => <li key={d} className="flex gap-3 text-ink/85"><Ban aria-hidden="true" size={18} className="mt-0.5 shrink-0 text-navy/60" />{d}</li>)}</ul>
        </div>
        <LegalNotice variant="service" className="mt-10" />
      </Section>
      <CtaBand />
    </>
  );
}
