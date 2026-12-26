import { PageHero } from '../components/ui/PageHero';
import { Section, SectionHeading } from '../components/ui/Section';
import { Reveal } from '../components/ui/Reveal';
import { Accordion } from '../components/ui/Accordion';
import { CtaBand } from '../components/ui/CtaBand';
import { WarningNotice } from '../components/ui/Notice';
import { ReviewChart } from '../components/sections/ReviewChart';
import { fmt, methodology, reviewStats, statsNotice, totalReviews } from '../data/historical';
import { usePageSeo } from '../hooks/usePageSeo';

export default function HistoricalReportPage() {
  usePageSeo('/our-work/historical-report');
  const nonRfe = reviewStats.filter((s) => !s.rfe);
  const cards = [
    { v: `${totalReviews}+`, l: 'Summed category counts', n: 'Includes RFE reviews; categories may overlap' },
    { v: String(reviewStats.length), l: 'Categories reported', n: `${nonRfe.length} visa categories plus RFE reviews` },
    { v: fmt(reviewStats[0]), l: 'EB-2 NIW reviews', n: 'Largest reported category' },
    { v: fmt(reviewStats.find((s) => s.rfe)!), l: 'RFE reviews', n: 'RFE is not a visa category' },
  ];
  return (
    <>
      <PageHero crumbs={[{ label: 'Our Work', to: '/our-work' }, { label: 'Historical Report' }]} eyebrow="Transparency" title="Historical Portfolio & Activity Report" intro="A transparent view of PrimeEntry Consult's review activity across immigration-related documentation categories." />
      <Section labelledBy="cards-t">
        <h2 id="cards-t" className="sr-only">Summary figures</h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{cards.map((c, i) => (<li key={c.l}><Reveal delay={i * 70} className="h-full"><div className="card h-full p-6"><p className="font-serif text-5xl font-semibold text-navy">{c.v}</p><p className="mt-2 text-sm font-semibold text-ink/85">{c.l}</p><p className="mt-1 text-xs text-ink/70">{c.n}</p></div></Reveal></li>))}</ul>
        <p className="mt-4 text-sm font-medium text-navy">{totalReviews}+ summed category counts</p>
      </Section>
      <Section tone="paper" labelledBy="chart-t">
        <SectionHeading id="chart-t" eyebrow="By category" title="Minimum reported reviews" />
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="card p-6 sm:p-8 lg:col-span-7"><ReviewChart /></div>
          <div className="lg:col-span-5">
            <table className="w-full overflow-hidden rounded-xl border border-navy/10 bg-white text-left text-sm">
              <caption className="sr-only">Owner-reported minimum review counts by category</caption>
              <thead className="bg-navy text-white"><tr><th scope="col" className="px-4 py-3 font-semibold">Category</th><th scope="col" className="px-4 py-3 text-right font-semibold">Reported reviews</th></tr></thead>
              <tbody>{reviewStats.map((s) => <tr key={s.label} className="border-t border-navy/10"><th scope="row" className="px-4 py-2.5 font-medium text-navy">{s.label}{s.rfe && <span className="font-normal text-ink/70"> (not a visa category)</span>}</th><td className="px-4 py-2.5 text-right font-serif text-base font-semibold text-navy">{fmt(s)}</td></tr>)}</tbody>
              <tfoot><tr className="border-t-2 border-navy/20 bg-paper"><th scope="row" className="px-4 py-3 text-navy">Summed category counts</th><td className="px-4 py-3 text-right font-serif text-base font-semibold text-navy">{totalReviews}+</td></tr></tfoot>
            </table>
          </div>
        </div>
      </Section>
      <Section labelledBy="meth-t">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4"><p className="eyebrow mb-3">Methodology</p><h2 id="meth-t" className="h-section">How to read these figures</h2><div className="gold-rule mt-5" aria-hidden="true" /></div>
          <div className="lg:col-span-8">
            <Accordion items={methodology} level={3} />
            <WarningNotice className="mt-8"><strong>Methodology note.</strong> Figures supplied by the business owner; period and unique-case deduplication pending verification. RFEs may refer to matters also counted in other categories. Not independently audited. {statsNotice}</WarningNotice>
          </div>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
