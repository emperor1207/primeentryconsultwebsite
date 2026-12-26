import type { ContactPayload, GetStartedPayload, FieldErrors } from '../types';

/**
 * Validation shared by the browser (instant feedback) and the Netlify function (the authoritative check).
 * Pure TypeScript: no DOM, no Node APIs.
 */

export const SERVICE_OPTIONS = [
  'EB-2 NIW', 'EB-1A', 'O-1A', 'O-1B', 'E-2', 'L-1A', 'H-1B', 'F-1', 'TN', 'RFE document tracking and exhibit organization',
  'Professional and proposed-activity plans', 'Immigration business plans', 'Law firm contract support', 'Other or not sure yet',
] as const;
export const STAGE_OPTIONS = ['Just starting', 'Gathering records', 'Drafting in progress', 'Ready for review', 'Responding to a notice', 'Not sure'] as const;
export const CONTACT_METHODS = ['email', 'whatsapp'] as const;
export const TOPICS = ['general', 'law-firm', 'testimonial'] as const;

export const LIMITS = { name: 100, email: 254, country: 80, field: 100, summary: 1200, message: 1500, minText: 20 } as const;

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[A-Za-z]{2,}$/;
// eslint-disable-next-line no-control-regex
const CONTROL_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

export const clean = (v: unknown, max: number): string =>
  typeof v === 'string' ? v.replace(CONTROL_RE, '').replace(/\r\n?/g, '\n').trim().slice(0, max) : '';

const luhn = (digits: string): boolean => {
  let sum = 0, alt = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let n = Number(digits[i]);
    if (alt) { n *= 2; if (n > 9) n -= 9; }
    sum += n; alt = !alt;
  }
  return sum % 10 === 0;
};

/** Detects obviously sensitive identifiers so they are never accepted through a public form. */
export const looksSensitive = (text: string): boolean => {
  if (/\b\d{3}[-\s]\d{2}[-\s]\d{4}\b/.test(text)) return true;                      // SSN-style
  if (/\bpassport\s*(no\.?|number|#|num)\s*[:#]?\s*[A-Z0-9]{6,9}\b/i.test(text)) return true;
  if (/\bA[-\s]?\d{8,9}\b/.test(text)) return true;                                    // A-number
  if (/\b(EAC|WAC|LIN|SRC|IOE|MSC|NBC|YSC)\s?\d{10}\b/i.test(text)) return true;     // USCIS receipt number
  for (const m of text.matchAll(/\b(?:\d[ -]?){13,19}\b/g)) {                           // payment card (Luhn-checked)
    const digits = m[0].replace(/\D/g, '');
    if (digits.length >= 13 && digits.length <= 19 && luhn(digits)) return true;
  }
  if (/\b(iban|routing number|account number|cvv|cvc)\b/i.test(text)) return true;
  return false;
};

const urlCount = (text: string) => (text.match(/https?:\/\/|www\./gi) || []).length;
export const SENSITIVE_MESSAGE = 'This looks like sensitive information (such as an ID, receipt, card or account number). Please remove it. We will arrange a secure way to exchange documents later.';


export type Result<T> = { ok: true; data: T } | { ok: false; errors: FieldErrors<T> };

const common = (i: Record<string, unknown>) => ({
  name: clean(i.name, LIMITS.name),
  email: clean(i.email, LIMITS.email).toLowerCase(),
  country: clean(i.country, LIMITS.country),
  service: clean(i.service, 80),
  contactMethod: (CONTACT_METHODS as readonly string[]).includes(String(i.contactMethod)) ? (i.contactMethod as 'email' | 'whatsapp') : 'email',
  consent: i.consent === true,
});

function checkCommon(d: ReturnType<typeof common>, e: Record<string, string>) {
  if (d.name.length < 2) e.name = 'Please enter your full name.';
  else if (/[<>]/.test(d.name)) e.name = 'Names cannot contain < or > characters.';
  if (!d.email) e.email = 'Please enter your email address.';
  else if (!EMAIL_RE.test(d.email)) e.email = 'Please enter a valid email address, for example name@example.com.';
  if (d.country.length < 2) e.country = 'Please enter your country.';
  else if (/[<>]/.test(d.country)) e.country = 'Please remove < or > characters.';
  if (!(SERVICE_OPTIONS as readonly string[]).includes(d.service)) e.service = 'Please choose a service.';
}

function checkText(label: string, text: string, e: Record<string, string>, key: string) {
  if (text.length < LIMITS.minText) e[key] = `Please write at least ${LIMITS.minText} characters about ${label}.`;
  else if (looksSensitive(text)) e[key] = SENSITIVE_MESSAGE;
  else if (urlCount(text) > 2) e[key] = 'Please include no more than two links.';
}

export function validateContact(input: unknown): Result<ContactPayload> {
  const i = (input ?? {}) as Record<string, unknown>;
  const c = common(i);
  const data: ContactPayload = { ...c, message: clean(i.message, LIMITS.message), topic: (TOPICS as readonly string[]).includes(String(i.topic)) ? (i.topic as ContactPayload['topic']) : 'general' };
  const e: Record<string, string> = {};
  checkCommon(c, e); checkText('your inquiry', data.message, e, 'message');
  if (!data.consent) e.consent = 'Please confirm that you have read the privacy notice.';
  return Object.keys(e).length ? { ok: false, errors: e as FieldErrors<ContactPayload> } : { ok: true, data };
}

export function validateGetStarted(input: unknown): Result<GetStartedPayload> {
  const i = (input ?? {}) as Record<string, unknown>;
  const c = common(i);
  const stage = clean(i.stage, 40);
  const data: GetStartedPayload = { ...c, field: clean(i.field, LIMITS.field), stage: (STAGE_OPTIONS as readonly string[]).includes(stage) ? stage : '', summary: clean(i.summary, LIMITS.summary) };
  const e: Record<string, string> = {};
  checkCommon(c, e); checkText('the support you need', data.summary, e, 'summary');
  if (data.field && (/[<>]/.test(data.field) || looksSensitive(data.field))) e.field = 'Please enter only your general professional field.';
  if (!data.consent) e.consent = 'Please confirm that you understand the scope of our services.';
  return Object.keys(e).length ? { ok: false, errors: e as FieldErrors<GetStartedPayload> } : { ok: true, data };
}

/** Maps a service page slug (?service=eb2-niw) to the matching dropdown option. */
export const SERVICE_BY_SLUG: Record<string, (typeof SERVICE_OPTIONS)[number]> = {
  'eb2-niw': 'EB-2 NIW', eb1a: 'EB-1A', o1a: 'O-1A', o1b: 'O-1B', e2: 'E-2', l1a: 'L-1A', h1b: 'H-1B', f1: 'F-1', tn: 'TN',
  rfe: 'RFE document tracking and exhibit organization', 'professional-plans': 'Professional and proposed-activity plans',
  'immigration-business-plans': 'Immigration business plans', 'law-firm': 'Law firm contract support',
};
