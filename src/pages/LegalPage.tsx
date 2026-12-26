import { Link } from 'react-router-dom';
import { PageHero } from '../components/ui/PageHero';
import { Section } from '../components/ui/Section';
import { WarningNotice } from '../components/ui/Notice';
import { disclaimerMain, disclaimerNotices, privacyIntro, privacyPolicy, termsIntro, termsOfService, type LegalSection } from '../data/legal';
import { SHORT_DISCLAIMER, site } from '../data/site';
import { usePageSeo } from '../hooks/usePageSeo';

function Sections({ sections }: { sections: readonly LegalSection[] }) {
  return (<div className="prose-pe">{sections.map((s, i) => (
    <section key={s.heading}><h2 className="font-serif">{i + 1}. {s.heading}</h2>{s.paragraphs.map((p) => <p key={p}>{p}</p>)}
      {s.bullets && <ul className="mb-4 list-disc space-y-1.5 pl-6 text-ink/85">{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}</section>))}</div>);
}
const Foot = () => <p className="mt-10 border-t border-navy/10 pt-6 text-sm text-ink/70">Questions? <Link to="/contact" className="font-semibold text-gold-700 underline">Contact us</Link> or email <a className="font-semibold text-gold-700 underline" href={`mailto:${site.email}`}>{site.email}</a>.</p>;

export function PrivacyPage() {
  usePageSeo('/privacy-policy');
  return (<><PageHero crumbs={[{ label: 'Privacy Policy' }]} title="Privacy Policy" intro={`Last updated ${site.lastUpdated}`} />
    <Section><div className="mx-auto max-w-3xl"><p className="lead mb-8">{privacyIntro}</p><Sections sections={privacyPolicy} /><Foot /></div></Section></>);
}
export function TermsPage() {
  usePageSeo('/terms');
  return (<><PageHero crumbs={[{ label: 'Terms of Service' }]} title="Terms of Service" intro={`Last updated ${site.lastUpdated}`} />
    <Section><div className="mx-auto max-w-3xl"><p className="lead mb-8">{termsIntro}</p><Sections sections={termsOfService} /><Foot /></div></Section></>);
}
export function DisclaimerPage() {
  usePageSeo('/disclaimer');
  return (<><PageHero crumbs={[{ label: 'Disclaimer' }]} title="Important Service Disclaimer" intro={`Last updated ${site.lastUpdated}`} />
    <Section><div className="mx-auto max-w-3xl">
      <div className="prose-pe text-lg">{disclaimerMain.map((p) => <p key={p}>{p}</p>)}</div>
      <WarningNotice className="mt-8"><strong>In short:</strong> {SHORT_DISCLAIMER}</WarningNotice>
      <ul className="mt-8 space-y-4">{disclaimerNotices.map((n) => <li key={n.title} className="card p-5"><p className="font-semibold text-navy">{n.title}</p><p className="mt-1 text-sm text-ink/80">{n.text}</p></li>)}</ul>
      <Foot /></div></Section></>);
}
