import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Section, SectionHeading } from '../ui/Section';
import { Reveal } from '../ui/Reveal';
import { Icon } from '../ui/Icon';
import { Accordion } from '../ui/Accordion';
import { ButtonLink } from '../ui/Button';
import { TestimonialCard } from '../sections/TestimonialCard';
import { ReviewChart } from '../sections/ReviewChart';
import { featuredServiceSlugs, getService, servicePath } from '../../data/services';
import { fmt, homeStrip } from '../../data/historical';
import { homeFaqs } from '../../data/faqs';
import { testimonials } from '../../data/testimonials';
import { caseStudies } from '../../data/caseStudies';

export function ExperienceStrip() {
  return (
    <Section tone="paper" labelledBy="exp-t" className="!py-14 sm:!py-16">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div><p className="eyebrow mb-3">Reported review activity</p><h2 id="exp-t" className="h-section">Experience Grounded in Detailed Case Review</h2></div>
        <Link to="/our-work/historical-report" className="link-arrow">View Historical Report <ArrowRight aria-hidden="true" size={16} /></Link>
      </div>
      <ul className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {homeStrip.map((s, i) => (
          <li key={s.label}><Reveal delay={i * 70} className="h-full"><div className="card h-full p-6"><p className="font-serif text-5xl font-semibold text-navy">{fmt(s)}</p><p className="mt-2 text-sm font-medium text-ink/80">{s.label} reviews</p></div></Reveal></li>
        ))}
      </ul>
      <p className="mt-5 text-xs text-ink/70">Owner-reported minimum review counts, not approvals or unique clients.</p>
    </Section>
  );
}

export function AboutPreview() {
  return (
    <Section labelledBy="about-t">
      <div className="grid items-center gap-14 lg:grid-cols-2">
        <Reveal>
          <p className="eyebrow mb-3">About PrimeEntry Consult</p>
          <h2 id="about-t" className="h-section">Specialized Documentation. Individualized Attention.</h2>
          <div className="gold-rule mt-5" aria-hidden="true" />
          <p className="lead mt-5">We support advanced-degree professionals, researchers, entrepreneurs, executives and other skilled individuals, with particular experience in STEM, business, accounting and healthcare. Our emphasis is on accurate records, practical plans and evidence that can be independently verified.</p>
          <ButtonLink to="/about" variant="dark" className="mt-8" arrow>About PrimeEntry Consult</ButtonLink>
        </Reveal>
        <Reveal delay={120}>
          <figure className="card p-8 sm:p-10"><blockquote className="font-serif text-2xl leading-snug text-navy">&ldquo;Polished writing cannot replace verifiable records.&rdquo;</blockquote>
            <figcaption className="mt-4 text-sm text-ink/70">Our working principle: accurate sources, individualized organization and factual consistency before anything else.</figcaption></figure>
        </Reveal>
      </div>
    </Section>
  );
}

export function ServicesPreview() {
  const list = featuredServiceSlugs.map((s) => getService(s)!);
  return (
    <Section tone="paper" labelledBy="svc-t">
      <SectionHeading id="svc-t" eyebrow="Our services" title="Documentation Support Across U.S. Immigration Categories" />
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((s, i) => (
          <li key={s.slug}><Reveal delay={(i % 3) * 70} className="h-full">
            <Link to={servicePath(s)} className="card card-hover group flex h-full flex-col p-7">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-navy text-gold-300"><Icon name={s.icon} size={22} /></span>
              <h3 className="mt-5 font-serif text-xl font-semibold text-navy">{s.shortName}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/75">{s.intro}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy group-hover:text-gold-700">Explore Documentation Support <ArrowRight aria-hidden="true" size={15} className="transition group-hover:translate-x-1" /></span>
            </Link></Reveal></li>))}
      </ul>
      <div className="mt-10 text-center"><ButtonLink to="/services" variant="secondary" arrow>Explore All Services</ButtonLink></div>
    </Section>
  );
}

const why = [
  { icon: 'ShieldCheck', t: 'Verifiable Records', d: 'Claims grounded in documents, not filler.' },
  { icon: 'Search', t: 'Independent Research', d: 'Traceable sources and careful factual checks.' },
  { icon: 'ListChecks', t: 'Document Mapping', d: 'Organized exhibits and clear references.' },
  { icon: 'Compass', t: 'Professional Plans', d: 'Specific milestones and realistic implementation assumptions.' },
  { icon: 'Scale', t: 'Consistency Checks', d: 'Names, dates, figures and source details aligned.' },
  { icon: 'Lock', t: 'Privacy-Conscious Work', d: 'Use authorized, appropriately redacted materials.' },
];
export function WhyChoose() {
  return (
    <Section labelledBy="why-t">
      <SectionHeading id="why-t" eyebrow="Why PrimeEntry Consult" title="Evidence First. Precision Always." align="center" />
      <ul className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {why.map((p, i) => (<li key={p.t}><Reveal delay={(i % 3) * 80}>
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/50 text-gold-700"><Icon name={p.icon} size={26} /></span>
          <h3 className="mt-5 font-serif text-xl font-semibold text-navy">{p.t}</h3><p className="mt-2 leading-relaxed text-ink/75">{p.d}</p></Reveal></li>))}
      </ul>
    </Section>
  );
}

const steps = ['Inquiry', 'Scope and non-legal boundaries', 'Secure intake of authorized records', 'Research and administrative organization', 'Agreed drafts and deliverables', 'Client or attorney review and handoff'];
export function ProcessPreview() {
  return (
    <Section tone="paper" labelledBy="proc-t" id="process">
      <SectionHeading id="proc-t" eyebrow="How we work" title="A Clear Documentation Workflow" />
      <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {steps.map((s, i) => (<li key={s}><Reveal delay={(i % 3) * 70} className="h-full"><div className="card h-full p-6"><span className="font-serif text-4xl font-semibold text-gold-600" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span><h3 className="mt-2 font-serif text-lg font-semibold text-navy"><span className="sr-only">Step {i + 1}: </span>{s}</h3></div></Reveal></li>))}
      </ol>
      <p className="mt-8 rounded-lg border border-gold/40 bg-[#FBF7EE] px-5 py-4 text-sm text-ink/85">Legal analysis and filing remain with the client or authorized representative.</p>
      <div className="mt-8"><ButtonLink to="/get-started" arrow>Get Started</ButtonLink></div>
    </Section>
  );
}

export function HistoricalPreview() {
  return (
    <Section tone="navy" labelledBy="hist-t">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow mb-3">Historical report</p>
          <h2 id="hist-t" className="h-section !text-white">Our Work in Numbers</h2><div className="gold-rule mt-5" aria-hidden="true" />
          <p className="lead mt-5">Explore category-level review activity and how we report our experience. We distinguish reviewed matters from unique clients, completed projects and government outcomes.</p>
          <ButtonLink to="/our-work/historical-report" className="mt-8" arrow>Explore Historical Portfolio</ButtonLink>
        </div>
        <div className="rounded-xl border border-white/15 bg-white/[0.04] p-6 sm:p-8 lg:col-span-7"><ReviewChart onDark /></div>
      </div>
    </Section>
  );
}

export function FeaturedCaseStudies() {
  const list = caseStudies.slice(0, 3);
  return (
    <Section labelledBy="cs-t">
      <SectionHeading id="cs-t" eyebrow="Featured case studies" title="Documentation Challenges. Practical Solutions." intro="Verified, anonymized examples of the administrative work we perform." />
      {list.length ? (
        <div className="grid gap-6 lg:grid-cols-3">{list.map((c, i) => (<Reveal key={c.slug} delay={i * 80} className="h-full"><article className="card card-hover flex h-full flex-col p-7"><p className="eyebrow">{c.service}</p><h3 className="mt-2 font-serif text-xl font-semibold text-navy">{c.title}</h3><p className="mt-3 flex-1 text-sm leading-relaxed text-ink/75">{c.challenge}</p><Link to={`/our-work/case-studies/${c.slug}`} className="link-arrow mt-5 text-sm">Read the case study &rarr;</Link></article></Reveal>))}</div>
      ) : (
        <Reveal><div className="card mx-auto max-w-3xl p-8 text-center sm:p-10"><p className="font-serif text-xl text-navy">Case studies will appear here when approved for publication.</p><p className="mt-3 text-ink/75">We publish a case study only when it is real, verified and authorized by the client. Meanwhile, you can browse redacted portfolio samples.</p></div></Reveal>
      )}
      <div className="mt-10 text-center"><ButtonLink to="/our-work/case-studies" variant="secondary" arrow>View Case Studies</ButtonLink></div>
    </Section>
  );
}

export function TestimonialsHome() {
  const two = testimonials.slice(0, 2);
  return (
    <Section tone="paper" labelledBy="tst-t">
      <SectionHeading id="tst-t" eyebrow="Client testimonials" title="What Our Clients Say" />
      <div className="grid gap-6 md:grid-cols-2">{two.map((t, i) => <Reveal key={t.id} delay={i * 90} className="h-full"><TestimonialCard t={t} /></Reveal>)}</div>
      <div className="mt-10 flex justify-center"><ButtonLink to="/testimonials" arrow>View All Testimonials</ButtonLink></div>
    </Section>
  );
}

export function FaqPreview() {
  return (
    <Section labelledBy="faq-t">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4"><p className="eyebrow mb-3">FAQ</p><h2 id="faq-t" className="h-section">Questions Worth Asking</h2><div className="gold-rule mt-5" aria-hidden="true" /><ButtonLink to="/resources/faq" variant="dark" className="mt-8" arrow>View All FAQs</ButtonLink></div>
        <div className="lg:col-span-8"><Accordion items={homeFaqs} /></div>
      </div>
    </Section>
  );
}
