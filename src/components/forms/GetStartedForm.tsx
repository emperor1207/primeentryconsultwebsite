import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { CheckField, Honeypot, SelectField, TextArea, TextField } from './Field';
import { ContactMethodField } from './ContactFields';
import { ErrorSummary } from './ErrorSummary';
import { useFormSubmit } from './useFormSubmit';
import { LIMITS, SERVICE_OPTIONS, STAGE_OPTIONS, validateGetStarted } from '../../lib/validation';
import { site } from '../../data/site';
import { Button } from '../ui/Button';

const labels: Record<string, string> = { name: 'Full name', email: 'Email', country: 'Country', service: 'Service', field: 'Professional field', stage: 'Document stage', summary: 'Summary', consent: 'Acknowledgment', form: 'Form' };

export function GetStartedForm({ defaultService = '' }: { defaultService?: string }) {
  const [v, setV] = useState({ name: '', email: '', country: '', service: defaultService, field: '', stage: '', summary: '', contactMethod: 'email', consent: false });
  const f = useFormSubmit('get-started', validateGetStarted);
  const set = <K extends keyof typeof v>(k: K, val: (typeof v)[K]) => setV((p) => ({ ...p, [k]: val }));
  const onSubmit = (e: FormEvent) => { e.preventDefault(); void f.submit(v); };

  if (f.status === 'sent') {
    return (
      <div role="status" className="rounded-xl border border-gold/50 bg-[#FBF7EE] p-8 text-center sm:p-10">
        <CheckCircle2 aria-hidden="true" className="mx-auto text-gold-700" size={44} strokeWidth={1.5} />
        <h2 className="mt-4 font-serif text-2xl font-semibold text-navy">Your request has been sent</h2>
        <p className="mx-auto mt-3 max-w-md text-ink/80">Thank you. Your request was delivered to PrimeEntry Consult. We will reply by {v.contactMethod === 'whatsapp' ? 'WhatsApp or email' : 'email'} to explain our non-legal service scope and next steps. {site.responseInfo}</p>
        <p className="mx-auto mt-3 max-w-md text-sm text-ink/70">Please do not send passports, full immigration notices or other sensitive records by email or message. We will agree a suitable channel once the scope is confirmed.</p>
        <Button className="mt-6" variant="secondary" onClick={() => { f.reset(); setV({ ...v, summary: '', consent: false }); }}>Send another request</Button>
      </div>
    );
  }
  const e = f.errors;
  return (
    <form onSubmit={onSubmit} noValidate className="relative space-y-6 rounded-xl border border-navy/10 bg-white p-6 shadow-card sm:p-9">
      <ErrorSummary innerRef={f.summary} errors={e} message={f.message} labels={labels} />
      <p className="rounded-md bg-paper px-4 py-3 text-sm text-ink/80"><strong>Please do not include</strong> passport numbers, full immigration records, notices, Social Security numbers, or bank or card details. Fields marked * are required.</p>
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField label="Full name" required autoComplete="name" value={v.name} onChange={(x) => set('name', x.target.value)} error={e.name} maxLength={LIMITS.name} />
        <TextField label="Email address" required type="email" autoComplete="email" inputMode="email" value={v.email} onChange={(x) => set('email', x.target.value)} error={e.email} maxLength={LIMITS.email} />
        <TextField label="Country" required autoComplete="country-name" value={v.country} onChange={(x) => set('country', x.target.value)} error={e.country} maxLength={LIMITS.country} />
        <SelectField label="Service" required value={v.service} onChange={(x) => set('service', x.target.value)} error={e.service} options={SERVICE_OPTIONS} placeholder="Select a service" />
        <TextField label="Professional field (optional)" value={v.field} onChange={(x) => set('field', x.target.value)} error={e.field} maxLength={LIMITS.field} hint="For example: biomedical research, civil engineering." />
        <SelectField label="Document stage (optional)" value={v.stage} onChange={(x) => set('stage', x.target.value)} options={STAGE_OPTIONS} placeholder="Select a stage" />
      </div>
      <TextArea label="Summary of the administrative work you need" required rows={5} value={v.summary} onChange={(x) => set('summary', x.target.value)} error={e.summary} maxLength={LIMITS.summary} hint={`${v.summary.length}/${LIMITS.summary} characters.`} />
      <ContactMethodField value={v.contactMethod} onChange={(m) => set('contactMethod', m)} />
      <Honeypot value={f.hp} onChange={f.setHp} />
      <CheckField checked={v.consent} onChange={(x) => set('consent', x.target.checked)} error={e.consent}>
        I understand PrimeEntry Consult provides non-legal documentation and research support, not immigration legal advice or representation, and does not guarantee outcomes. I have read the <Link to="/privacy-policy" className="font-semibold text-gold-700 underline">Privacy Policy</Link>.
      </CheckField>
      <Button type="submit" arrow={f.status !== 'submitting'} disabled={f.status === 'submitting'}>{f.status === 'submitting' ? <><Loader2 aria-hidden="true" className="animate-spin" size={18} /> Sending&hellip;</> : 'Submit Request'}</Button>
    </form>
  );
}
