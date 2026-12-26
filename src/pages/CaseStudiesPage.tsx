import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PageHero } from '../components/ui/PageHero';
import { Section } from '../components/ui/Section';
import { Reveal } from '../components/ui/Reveal';
import { CtaBand } from '../components/ui/CtaBand';
import { ButtonLink } from '../components/ui/Button';
import { caseStudies, caseStudyFilters } from '../data/caseStudies';
import { usePageSeo } from '../hooks/usePageSeo';
import { cn } from '../lib/cn';

const bucket = (service: string) => (/NIW/i.test(service) ? 'EB-2 NIW' : /EB-?1A/i.test(service) ? 'EB-1A' : /O-?1/i.test(service) ? 'O-1' : /L-?1A/i.test(service) ? 'L-1A' : /RFE/i.test(service) ? 'RFE' : 'Other');

export default function CaseStudiesPage() {
  usePageSeo('/our-work/case-studies');
  const [f, setF] = useState('All');
  const list = caseStudies.filter((c) => f === 'All' || bucket(c.service) === f);
  return (
    <>
      <PageHero crumbs={[{ label: 'Our Work', to: '/our-work' }, { label: 'Case Studies' }]} eyebrow="Case studies" title="Client Case Studies"
        intro="Real examples of documentation challenges, administrative contributions and verified outcomes, anonymized where necessary." />
      <Section labelledBy="cs-t">
        <h2 id="cs-t" className="sr-only">Case studies</h2>
        <div role="group" aria-label="Filter case studies" className="mb-10 flex flex-wrap gap-2.5">
          {['All', ...caseStudyFilters].map((c) => <button key={c} type="button" aria-pressed={f === c} onClick={() => setF(c)} className={cn('rounded-full border px-4 py-2 text-sm font-medium transition', f === c ? 'border-navy bg-navy text-white' : 'border-navy/20 bg-white text-navy hover:border-navy')}>{c}</button>)}
        </div>
        {list.length ? (
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{list.map((c, i) => (<li key={c.slug}><Reveal delay={(i % 3) * 70} className="h-full"><article className="card card-hover flex h-full flex-col p-7"><p className="eyebrow">{c.service}</p><h3 className="mt-2 font-serif text-xl font-semibold text-navy">{c.title}</h3><p className="mt-3 flex-1 text-sm text-ink/75">{c.challenge}</p><Link to={`/our-work/case-studies/${c.slug}`} className="link-arrow mt-5 text-sm">Read the case study &rarr;</Link></article></Reveal></li>))}</ul>
        ) : (
          <div className="card mx-auto max-w-3xl p-10 text-center">
            <h3 className="font-serif text-2xl font-semibold text-navy">{caseStudies.length ? 'No case studies in this category yet' : 'Case studies will appear here when approved for publication.'}</h3>
            <p className="mt-3 text-ink/75">We publish a case study only when it is real, verified and authorized by the client. Until then, you can browse redacted portfolio documents or read client testimonials.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3"><ButtonLink to="/our-work" arrow>View Portfolio</ButtonLink><ButtonLink to="/testimonials" variant="secondary">Client Testimonials</ButtonLink></div>
          </div>)}
        <p className="mt-10 text-sm text-ink/70">Case study notice: details may be anonymized with permission. Administrative milestones are not government approvals. Prior results do not guarantee future outcomes.</p>
      </Section>
      <CtaBand />
    </>
  );
}
