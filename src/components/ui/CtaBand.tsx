import { ButtonLink } from './Button';

export function CtaBand({ title = 'Build Your Documentation Around Evidence, Not Assumptions.', text = 'Tell us what administrative documentation support you need. We will explain our scope and what requires review by an authorized immigration professional.' }: { title?: string; text?: string }) {
  return (
    <section aria-labelledby="cta-title" className="on-dark relative isolate overflow-hidden bg-navy-800 py-16 text-white sm:py-20">
      <div className="pattern-grid absolute inset-0 -z-10 opacity-60" aria-hidden="true" />
      <div className="container-x flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <h2 id="cta-title" className="h-section !text-white">{title}</h2>
          <p className="lead mt-4">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <ButtonLink to="/get-started" arrow>Get Started</ButtonLink>
          <ButtonLink to="/contact" variant="light">Contact Us</ButtonLink>
        </div>
      </div>
    </section>
  );
}
