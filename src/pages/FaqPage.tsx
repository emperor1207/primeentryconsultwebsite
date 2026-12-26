import { PageHero } from '../components/ui/PageHero';
import { Section } from '../components/ui/Section';
import { Accordion } from '../components/ui/Accordion';
import { CtaBand } from '../components/ui/CtaBand';
import { LegalNotice } from '../components/ui/Notice';
import { faqs } from '../data/faqs';
import { usePageSeo } from '../hooks/usePageSeo';

export default function FaqPage() {
  usePageSeo('/resources/faq', { jsonLd: { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) } });
  return (
    <>
      <PageHero crumbs={[{ label: 'Resources', to: '/resources' }, { label: 'FAQ' }]} eyebrow="FAQ" title="Frequently Asked Questions" intro="Clear answers about our documentation services and their limits." />
      <Section><div className="mx-auto max-w-4xl"><Accordion items={faqs} level={2} /><LegalNotice className="mt-10" /></div></Section>
      <CtaBand />
    </>
  );
}
