import { useSearchParams } from 'react-router-dom';
import { FileLock2, MessageSquareText, ShieldCheck } from 'lucide-react';
import { PageHero } from '../components/ui/PageHero';
import { Section } from '../components/ui/Section';
import { GetStartedForm } from '../components/forms/GetStartedForm';
import { LegalNotice } from '../components/ui/Notice';
import { SERVICE_BY_SLUG } from '../lib/validation';
import { site } from '../data/site';
import { usePageSeo } from '../hooks/usePageSeo';

export default function GetStartedPage() {
  usePageSeo('/get-started');
  const [params] = useSearchParams();
  const svc = SERVICE_BY_SLUG[params.get('service') ?? ''] ?? '';
  const law = params.get('topic') === 'law-firm';
  return (
    <>
      <PageHero crumbs={[{ label: 'Get Started' }]} eyebrow="Get started" title="Request Documentation Support" intro="Share a brief overview of the administrative work you need. Please do not upload confidential immigration records here." />
      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <aside className="space-y-6 lg:col-span-4" aria-label="What happens next">
            {[{ i: MessageSquareText, t: 'We reply with scope', d: `We explain our non-legal service scope and next steps. ${site.responseInfo}` },
              { i: ShieldCheck, t: 'Non-legal support', d: 'We organize records, research and draft administrative materials. Legal analysis and filing stay with you or your authorized representative.' },
              { i: FileLock2, t: 'Keep it non-sensitive', d: 'Please do not include passports, full RFEs or notices, SSNs or bank details. The form rejects obvious sensitive patterns. We will agree a secure channel for records after scope is confirmed.' }].map(({ i: I, t, d }) => (
              <div key={t} className="flex gap-4"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy text-gold-300"><I aria-hidden="true" size={22} strokeWidth={1.6} /></span><div><h2 className="font-serif text-lg font-semibold text-navy">{t}</h2><p className="mt-1 text-sm leading-relaxed text-ink/75">{d}</p></div></div>))}
            {law && <p className="rounded-lg border border-gold/40 bg-[#FBF7EE] p-4 text-sm text-ink/85">We welcome contract research and administrative document-preparation inquiries from law firms. All legal analysis, strategy, review, client representation and filing remain with the retaining attorney.</p>}
          </aside>
          <div className="lg:col-span-8"><GetStartedForm defaultService={law ? SERVICE_BY_SLUG['law-firm'] : svc} /></div>
        </div>
        <LegalNotice variant="service" className="mt-14" />
      </Section>
    </>
  );
}
