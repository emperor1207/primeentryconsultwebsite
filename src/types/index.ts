export interface Faq { q: string; a: string }
export interface Step { title: string; text: string }

export interface Service {
  slug: string;
  shortName: string;
  /** H1 of the detail page */
  title: string;
  icon: string;
  /** Intro paragraph (also used as the card excerpt) */
  intro: string;
  bullets: string[];
  /** Service-specific limit shown under "What We Do Not Do" */
  limit?: string;
  metaDescription: string;
}

export interface SampleDoc {
  id: string;
  docType: string;
  /** Immigration category the document relates to, when identifiable */
  visa: string | null;
  title: string;
  description: string;
  cover: string;
  /** Every page of the document, in order (redacted, watermarked images) */
  pages: string[];
  /** width / height of a page image */
  ratio: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role?: string;
  country?: string;
  quote: string;
  rating: number;
  category: string;
  source?: 'Fiverr';
  screenshot?: string;
}

export interface CaseStudy {
  slug: string;
  caseId: string;
  title: string;
  service: string;
  background: string;
  context: string;
  challenge: string;
  role: string;
  materials: string[];
  milestone: string;
  /** Only when documented, attributable and authorized for publication */
  outcome?: string;
  quote?: { text: string; attribution: string };
}

export interface Post {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  readingMinutes: number;
  body: { heading?: string; paragraphs: string[] }[];
}

export interface ApprovalNotice { id: string; title: string; caption: string; image: string }

export interface ReviewStat { label: string; value: number; plus: boolean; rfe?: boolean }

export type ContactMethod = 'email' | 'whatsapp';
export type Topic = 'general' | 'law-firm' | 'testimonial';

export type ContactPayload = {
  name: string; email: string; country: string; service: string; message: string;
  contactMethod: ContactMethod; topic: Topic; consent: boolean;
};
export type GetStartedPayload = {
  name: string; email: string; country: string; service: string; field: string; stage: string;
  summary: string; contactMethod: ContactMethod; consent: boolean;
};
export type FormKind = 'contact' | 'get-started';
export type FieldErrors<T> = Partial<Record<keyof T, string>>;
