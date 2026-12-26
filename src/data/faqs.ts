import type { Faq } from '../types';

export const faqs: Faq[] = [
  { q: 'Why choose you over an AI-generated template?', a: 'Polished writing cannot replace verifiable records. We prioritize accurate sources, individualized document organization and factual consistency over generic language.' },
  { q: 'Do you use AI to prepare petitions?', a: 'Our stated workflow uses Grammarly and ProWritingAid for language refinement. Research, factual verification and documentation organization are reviewed individually; we do not offer automated legal petition strategy.' },
  { q: 'What makes your services different?', a: 'Our focus is evidence mapping, independent research, documented achievements, realistic plans and consistent supporting materials, not template volume.' },
  { q: 'Can you review my AI-generated or self-prepared petition?', a: 'We can review administrative completeness, factual consistency, citations and document organization. Legal sufficiency and strategy require an authorized immigration professional.' },
  { q: 'What if my professional evidence is confidential?', a: 'We can work with authorized redactions, verification letters, public records and legitimate alternatives. We never invent or misrepresent confidential evidence.' },
  { q: 'Can you assist with an RFE?', a: 'Yes, with document inventory, deadline tracking and exhibit organization. Interpretation of USCIS objections and legal response strategy belong to the client or authorized attorney.' },
  { q: 'Can you guarantee approval or file my petition?', a: 'No. USCIS decides outcomes. PrimeEntry Consult does not guarantee approval, file on clients\u2019 behalf, provide legal advice or represent applicants.' },
  { q: 'Does an RFE mean USCIS is correct?', a: 'Not necessarily. An RFE raises issues requiring a response; an authorized professional should assess the legal and factual significance.' },
  { q: 'Is Dhanasar the only authority relevant to NIW RFEs?', a: 'No. The Dhanasar framework operates alongside applicable statutes, regulations, USCIS policy and relevant decisions. Legal interpretation requires an authorized professional.' },
  { q: 'Does meeting three EB-1A criteria guarantee approval?', a: 'No. The initial criteria are not the entire determination; USCIS evaluates the overall record at final merits.' },
];
/** Homepage preview: FAQ #1, #3, #5, #6 and #7 */
export const homeFaqs: Faq[] = [0, 2, 4, 5, 6].map((i) => faqs[i]);
