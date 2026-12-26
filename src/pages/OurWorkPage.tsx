import { Link } from 'react-router-dom';
import { BarChart3, BookOpenCheck, FolderOpen } from 'lucide-react';
import { PageHero } from '../components/ui/PageHero';
import { Section, SectionHeading } from '../components/ui/Section';
import { Reveal } from '../components/ui/Reveal';
import { CtaBand } from '../components/ui/CtaBand';
import { WarningNotice } from '../components/ui/Notice';
import { Portfolio } from '../components/work/Portfolio';
import { NoticesGallery } from '../components/sections/NoticesGallery';
import { disclaimerNotices } from '../data/legal';
import { samples, totalPages } from '../data/samples';
import { usePageSeo } from '../hooks/usePageSeo';

const tiles = [
  { to: '#portfolio', t: 'Portfolio Overview', d: 'Client-approved documents with every page viewable.', i: FolderOpen },
  { to: '/our-work/case-studies', t: 'Client Case Studies', d: 'Documentation challenges and the administrative work we performed.', i: BookOpenCheck },
  { to: '/our-work/historical-report', t: 'Historical Report', d: 'Owner-reported review activity by category.', i: BarChart3 },
];

export default function OurWorkPage() {
  usePageSeo('/our-work');
  return (
    <>
      <PageHero crumbs={[{ label: 'Our Work' }]} eyebrow="Portfolio" title="Our Work, Documented Transparently."
        intro="Explore verified administrative projects, case-study narratives and historical review activity. We distinguish documentation work from legal representation and government adjudication." />
      <Section labelledBy="tiles-t">
        <h2 id="tiles-t" className="sr-only">Explore our work</h2>
        <ul className="grid gap-5 md:grid-cols-3">{tiles.map((t, i) => (
          <li key={t.t}><Reveal delay={i * 80} className="h-full">
            {t.to.startsWith('#') ? <a href={t.to} className="card card-hover block h-full p-7"><t.i aria-hidden="true" className="text-gold-700" size={30} strokeWidth={1.5} /><h3 className="mt-4 font-serif text-xl font-semibold text-navy">{t.t}</h3><p className="mt-2 text-sm text-ink/75">{t.d}</p></a>
              : <Link to={t.to} className="card card-hover block h-full p-7"><t.i aria-hidden="true" className="text-gold-700" size={30} strokeWidth={1.5} /><h3 className="mt-4 font-serif text-xl font-semibold text-navy">{t.t}</h3><p className="mt-2 text-sm text-ink/75">{t.d}</p></Link>}
          </Reveal></li>))}</ul>
      </Section>
      <Section tone="paper" labelledBy="port-t" className="scroll-mt-24">
        <SectionHeading id="port-t" eyebrow="Portfolio" title="Portfolio Examples" intro={`${samples.length} documents, ${totalPages} pages in total. Published with client approval; names and identifying information are concealed for confidentiality.`} />
        <WarningNotice className="mb-10"><strong>View only.</strong> Each document opens in a reader where every page can be viewed. Pages are watermarked and cannot be downloaded. Documents illustrate structure and style, are not legal advice, and may not be copied or reused. Any legal argument in a filing comes from the client or their attorney.</WarningNotice>
        <Portfolio />
      </Section>
      <Section labelledBy="notice-t">
        <SectionHeading id="notice-t" eyebrow="Approval notices" title="Notices from our portfolio" intro="Names, addresses, receipt numbers, barcodes and legal-counsel details are covered to protect confidentiality." />
        <NoticesGallery />
        <WarningNotice className="mt-10">Approval notices show decisions made by USCIS on individual filings. They are not a promise of any result and do not describe how much of any filing was prepared by PrimeEntry Consult. Prior results do not guarantee future outcomes.</WarningNotice>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">{disclaimerNotices.map((n) => <li key={n.title} className="rounded-lg bg-paper p-5 text-sm text-ink/80"><p className="font-semibold text-navy">{n.title}</p><p className="mt-1">{n.text}</p></li>)}</ul>
      </Section>
      <CtaBand />
    </>
  );
}
