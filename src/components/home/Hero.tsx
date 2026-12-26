import { ButtonLink } from '../ui/Button';
import { HERO_DISCLOSURE } from '../../data/site';

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="on-dark relative isolate overflow-hidden bg-navy text-white">
      <div className="pattern-grid absolute inset-0 -z-10 opacity-70" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-navy-950 via-navy to-navy-800" aria-hidden="true" />
      <div className="absolute -left-40 top-1/3 -z-10 h-[28rem] w-[28rem] rounded-full bg-gold/10 blur-3xl" aria-hidden="true" />
      <div className="container-x grid items-center gap-14 py-16 sm:py-24 lg:grid-cols-12 lg:py-28">
        <div className="animate-fade-up lg:col-span-7">
          <p className="eyebrow mb-5">PrimeEntry Consult | U.S. Immigration Documentation Support</p>
          <h1 id="hero-title" className="h-display !text-white">Evidence-Driven Documentation for U.S. Immigration Matters</h1>
          <p className="mt-6 font-serif text-xl italic text-gold-300">Your professional achievements deserve more than a generic template.</p>
          <p className="lead mt-5 max-w-xl">PrimeEntry Consult provides research-driven document organization, professional plans, immigration business plans and administrative drafting support for professionals and businesses navigating U.S. immigration-related documentation. We focus on verifiable achievements, accurate sources and clear, consistent records.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink to="/get-started" arrow>Request Documentation Support</ButtonLink>
            <ButtonLink to="/services" variant="light">Explore Services</ButtonLink>
          </div>
          <p className="mt-8 max-w-xl border-l-2 border-gold pl-4 text-sm leading-relaxed text-white/75">{HERO_DISCLOSURE}</p>
        </div>
        <div className="relative hidden lg:col-span-5 lg:block" aria-hidden="true">
          <div className="relative mx-auto h-[28rem] w-full max-w-md">
            <img src="/samples/business-plan-2/cover.webp" alt="" width={520} height={293} className="absolute -right-4 top-2 w-72 -rotate-[5deg] rounded-md bg-white shadow-lift ring-1 ring-white/20" />
            <img src="/samples/proposed-endeavor-statement-3/cover.webp" alt="" width={520} height={673} className="absolute left-0 top-24 w-60 rotate-[-4deg] rounded-md bg-white shadow-lift ring-1 ring-white/20" />
            <img src="/samples/petition-letter-3/cover.webp" alt="" width={520} height={673} className="absolute bottom-0 right-6 w-64 rotate-[3deg] rounded-md bg-white shadow-lift ring-1 ring-white/25" />
            <div className="absolute -bottom-2 left-2 rounded-lg border border-gold/50 bg-navy/90 px-4 py-3 text-xs text-white/85 shadow-lift backdrop-blur"><span className="font-semibold text-gold-300">Redacted &amp; watermarked</span><br />portfolio previews</div>
          </div>
        </div>
      </div>
    </section>
  );
}
