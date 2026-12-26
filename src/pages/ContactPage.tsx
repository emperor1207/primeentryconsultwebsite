import { useSearchParams } from 'react-router-dom';
import { Briefcase, Clock3, MessageSquareQuote } from 'lucide-react';
import { PageHero } from '../components/ui/PageHero';
import { Section, SectionHeading } from '../components/ui/Section';
import { ContactChannels } from '../components/sections/ContactChannels';
import { ContactForm } from '../components/forms/ContactForm';
import { LegalNotice } from '../components/ui/Notice';
import { SERVICE_BY_SLUG } from '../lib/validation';
import { site } from '../data/site';
import type { Topic } from '../types';
import { usePageSeo } from '../hooks/usePageSeo';

export default function ContactPage() {
  usePageSeo('/contact');
  const [params] = useSearchParams();
  const t = params.get('topic');
  const topic: Topic = t === 'law-firm' || t === 'testimonial' ? t : 'general';
  const law = topic === 'law-firm';
  return (
    <>
      <PageHero crumbs={[{ label: 'Contact' }]} eyebrow="Contact" title="Contact PrimeEntry Consult" intro="Tell us about the documentation support you need. We will explain our non-legal service scope and next steps." />
      <Section labelledBy="ch-t">
        <SectionHeading id="ch-t" eyebrow="Contact options" title="Reach us where it suits you" />
        <ContactChannels />
      </Section>
      <Section tone="paper" labelledBy="msg-t">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div><p className="eyebrow mb-3">{law ? 'Law firm inquiry' : topic === 'testimonial' ? 'Share your experience' : 'Send an inquiry'}</p><h2 id="msg-t" className="h-section">{law ? 'Contract Documentation Support for Law Firms' : topic === 'testimonial' ? 'Tell Us About Your Experience' : 'Write to Us'}</h2><div className="gold-rule mt-5" aria-hidden="true" /></div>
            {law && <div className="card p-6"><div className="flex gap-3"><Briefcase aria-hidden="true" className="mt-0.5 shrink-0 text-gold-700" size={22} strokeWidth={1.6} /><p className="text-sm leading-relaxed text-ink/80">We welcome contract research and administrative document-preparation inquiries from law firms. All legal analysis, strategy, review, client representation and filing remain with the retaining attorney.</p></div></div>}
            {topic === 'testimonial' && <div className="card p-6"><div className="flex gap-3"><MessageSquareQuote aria-hidden="true" className="mt-0.5 shrink-0 text-gold-700" size={22} strokeWidth={1.6} /><p className="text-sm leading-relaxed text-ink/80">Thank you for considering sharing your experience. Submissions are reviewed and are never published automatically; we publish only with your permission.</p></div></div>}
            <div className="card p-6"><div className="flex gap-3"><Clock3 aria-hidden="true" className="mt-0.5 shrink-0 text-gold-700" size={22} strokeWidth={1.6} /><div><h3 className="font-serif text-lg font-semibold text-navy">Response information</h3><p className="mt-1 text-sm leading-relaxed text-ink/75">{site.responseInfo}</p></div></div></div>
          </div>
          <div className="lg:col-span-7"><ContactForm key={topic} topic={topic} defaultService={law ? SERVICE_BY_SLUG['law-firm'] : ''} /></div>
        </div>
        <LegalNotice className="mt-14" />
      </Section>
    </>
  );
}
