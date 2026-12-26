/**
 * Central, configurable business details. Contact links can be overridden with VITE_* environment variables (see .env.example).
 * Nothing here is invented: no street address, landline, license numbers or staff names.
 */
const env = import.meta.env;
const whatsappDigits = (env.VITE_WHATSAPP_NUMBER as string | undefined) || '12706454050';

export const site = {
  name: 'PrimeEntry Consult',
  tagline: 'Evidence First. Precision Always.',
  description: 'Independent research, professional-plan, business-plan and immigration-related administrative documentation support. Not a law firm; no legal advice, eligibility determinations, filing or representation.',
  url: ((env.VITE_SITE_URL as string | undefined) || '').replace(/\/$/, ''),
  email: (env.VITE_CONTACT_EMAIL as string | undefined) || 'sulaimonhamzat16@gmail.com',
  whatsapp: {
    digits: whatsappDigits,
    display: '+1 (270) 645-4050',
    url: `https://wa.me/${whatsappDigits}?text=${encodeURIComponent('Hello PrimeEntry Consult, I would like to ask about your documentation support services.')}`,
  },
  social: {
    facebook: (env.VITE_FACEBOOK_URL as string | undefined) || 'https://www.facebook.com/profile.php?id=61551004392163',
    instagram: (env.VITE_INSTAGRAM_URL as string | undefined) || 'https://www.instagram.com/primeentry1',
    instagramHandle: '@primeentry1',
    threads: (env.VITE_THREADS_URL as string | undefined) || 'https://www.threads.net/@primeentry1',
    threadsHandle: '@primeentry1',
    upwork: (env.VITE_UPWORK_URL as string | undefined) || 'https://www.upwork.com/freelancers/~0164da7b69f0376f06',
  },
  responseInfo: 'We aim to reply to written inquiries within one to two business days. A reply is not a confirmation of engagement.',
  lastUpdated: 'December 26, 2026',
} as const;

export const HERO_DISCLOSURE = 'Independent documentation consultancy. Not a law firm. No immigration legal advice or representation.';
export const FOOTER_DISCLAIMER = 'PrimeEntry Consult provides non-legal documentation and research support. Not a law firm; no legal advice, filing or representation. No outcome guarantees.';
export const SHORT_DISCLAIMER = 'Independent documentation consultancy. Not a law firm. No legal advice, representation, filing or approval guarantees.';
export const SERVICE_DISCLAIMER = 'PrimeEntry Consult provides non-legal research, records organization and administrative drafting support. We do not determine eligibility, advise which classification to pursue, draft legal arguments, file petitions or represent applicants. Legal questions belong with the client or an appropriately authorized immigration professional. A list of documents alone does not prove eligibility, and no service or past result guarantees an outcome.';

export const ownerNote = 'Law firm support: PrimeEntry Consult welcomes contract research and administrative document work performed under a firm\u2019s attorney direction. We do not currently claim a law firm partnership.';
