import { CONTACT_METHODS } from '../../lib/validation';

export function ContactMethodField({ value, onChange }: { value: string; onChange: (v: 'email' | 'whatsapp') => void }) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-semibold text-navy">Preferred contact method <span className="sr-only">(required)</span></legend>
      <div className="flex flex-wrap gap-6">
        {CONTACT_METHODS.map((m) => (
          <label key={m} className="flex cursor-pointer items-center gap-2.5 text-sm text-ink/90">
            <input type="radio" name="contactMethod" value={m} checked={value === m} onChange={() => onChange(m)} className="h-5 w-5 border-navy/40 text-gold-600 focus:ring-gold-500" />
            {m === 'email' ? 'Email' : 'WhatsApp'}
          </label>))}
      </div>
    </fieldset>
  );
}
