import { useParams } from 'react-router-dom';
import { PageHero } from '../components/ui/PageHero';
import { Section } from '../components/ui/Section';
import { CtaBand } from '../components/ui/CtaBand';
import { WarningNotice } from '../components/ui/Notice';
import { caseStudies } from '../data/caseStudies';
import { usePageSeo } from '../hooks/usePageSeo';
import NotFoundPage from './NotFoundPage';

const Block = ({ h, children }: { h: string; children: React.ReactNode }) => (<div><h2 className="text-xs font-semibold uppercase tracking-widest text-gold-700">{h}</h2><div className="mt-1.5 leading-relaxed text-ink/85">{children}</div></div>);

export default function CaseStudyDetailPage() {
  const { slug = '' } = useParams();
  const c = caseStudies.find((x) => x.slug === slug);
  usePageSeo(c ? `/our-work/case-studies/${c.slug}` : '/404');
  if (!c) return <NotFoundPage />;
  return (
    <>
      <PageHero crumbs={[{ label: 'Our Work', to: '/our-work' }, { label: 'Case Studies', to: '/our-work/case-studies' }, { label: c.caseId }]} eyebrow={`${c.caseId} \u00b7 ${c.service}`} title={c.title} />
      <Section>
        <div className="mx-auto max-w-3xl space-y-8">
          <Block h="Client background (anonymized)"><p>{c.background}</p></Block>
          <Block h="Context"><p>{c.context}</p></Block>
          <Block h="Documentation challenge"><p>{c.challenge}</p></Block>
          <Block h="PrimeEntry Consult's role"><p>{c.role}</p></Block>
          <Block h="Materials organized"><ul className="list-disc space-y-1.5 pl-5">{c.materials.map((m) => <li key={m}>{m}</li>)}</ul></Block>
          <Block h="Verified administrative milestone"><p>{c.milestone}</p></Block>
          {c.outcome && <Block h="Documented outcome"><p>{c.outcome}</p></Block>}
          {c.quote && <blockquote className="border-l-2 border-gold pl-5 font-serif text-xl italic text-navy">&ldquo;{c.quote.text}&rdquo;<footer className="mt-2 text-sm not-italic text-ink/70">{c.quote.attribution}</footer></blockquote>}
          <WarningNotice>Details may be anonymized with permission. Administrative milestones are not government approvals. Prior results do not guarantee future outcomes.</WarningNotice>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
