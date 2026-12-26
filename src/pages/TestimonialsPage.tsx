import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import { PageHero } from '../components/ui/PageHero';
import { Section } from '../components/ui/Section';
import { Reveal } from '../components/ui/Reveal';
import { TestimonialCard } from '../components/sections/TestimonialCard';
import { CtaBand } from '../components/ui/CtaBand';
import { LegalNotice } from '../components/ui/Notice';
import { testimonialCategories, testimonials } from '../data/testimonials';
import { useFocusTrap } from '../hooks/useFocusTrap';
import { usePageSeo } from '../hooks/usePageSeo';
import { cn } from '../lib/cn';
import type { Testimonial } from '../types';

function Lightbox({ t, onClose }: { t: Testimonial; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useFocusTrap(ref, true, onClose);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/85 p-4 backdrop-blur-sm" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div ref={ref} role="dialog" aria-modal="true" aria-label={`${t.source ? `Original ${t.source} review` : 'Supporting screenshot'} by ${t.name}`} className="w-full max-w-3xl rounded-xl bg-white p-5 shadow-lift">
      <div className="mb-3 flex items-center justify-between"><p className="font-semibold text-navy">{t.source ? `Original ${t.source} review` : 'Supporting screenshot'} &middot; {t.name}</p><button type="button" onClick={onClose} aria-label="Close" className="rounded p-1.5 hover:bg-paper"><X aria-hidden="true" size={20} /></button></div>
      <div className="max-h-[75vh] overflow-auto rounded-md border border-navy/10 bg-paper"><img src={t.screenshot} alt={`${t.source ? `Screenshot of the original ${t.source} review` : 'Supporting screenshot'} for ${t.name}: "${t.quote}"`} className="mx-auto h-auto w-full" /></div>
      </div>
    </div>
  );
}

export default function TestimonialsPage() {
  usePageSeo('/testimonials');
  const [open, setOpen] = useState<Testimonial | null>(null);
  const [cat, setCat] = useState('All');
  const counts = useMemo(() => Object.fromEntries(testimonialCategories.map((c) => [c, testimonials.filter((t) => t.category === c).length])), []);
  const shown = cat === 'All' ? testimonials : testimonials.filter((t) => t.category === cat);
  return (
    <>
      <PageHero crumbs={[{ label: 'Testimonials' }]} eyebrow="Testimonials" title="Client Experiences" intro="Read genuine feedback from people who have received PrimeEntry Consult documentation support. Testimonials reflect individual experiences and do not predict government outcomes." />
      <Section labelledBy="tl-t">
        <h2 id="tl-t" className="sr-only">All testimonials</h2>
        <div role="group" aria-label="Filter testimonials by service" className="mb-10 flex flex-wrap gap-2.5">
          {['All', ...testimonialCategories].map((c) => (
            <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={cn('rounded-full border px-4 py-2 text-sm font-medium transition', cat === c ? 'border-navy bg-navy text-white' : 'border-navy/20 bg-white text-navy hover:border-navy')}>
              {c} <span className={cn('ml-1 text-xs', cat === c ? 'text-gold-300' : 'text-ink/80')}>{c === 'All' ? testimonials.length : counts[c]}</span></button>))}
        </div>
        <p className="sr-only" aria-live="polite">{shown.length} testimonials shown</p>
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{shown.map((t, i) => <li key={t.id}><Reveal delay={(i % 3) * 80} className="h-full"><TestimonialCard t={t} onView={setOpen} /></Reveal></li>)}</ul>
        <p className="mt-10 text-center"><Link to="/contact?topic=testimonial" className="link-arrow">Share Your Experience &rarr;</Link></p>
        <LegalNotice className="mt-10" />
      </Section>
      <CtaBand />
      {open && <Lightbox t={open} onClose={() => setOpen(null)} />}
    </>
  );
}
