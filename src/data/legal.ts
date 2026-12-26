/**
 * Legal pages. Section lists follow the required outlines. Wording describes what the site actually does
 * (no analytics or advertising cookies, forms delivered by email, nothing stored in a website database). Update if practices change.
 */
export interface LegalSection { heading: string; paragraphs: string[]; bullets?: string[] }

export const privacyIntro = 'PrimeEntry Consult respects the privacy of individuals who contact us or use our services. We aim to collect only the information reasonably necessary to respond to inquiries and provide agreed documentation services.';

export const privacyPolicy: LegalSection[] = [
  { heading: 'Information collected', paragraphs: ['We collect only what you choose to send us through the Contact form, the Get Started form, email, WhatsApp or our social media and Upwork profiles.'],
    bullets: ['Your name, email address and country', 'The service you are interested in and a brief, non-sensitive description of your needs', 'Your optional professional field and document stage', 'Your preferred contact method and any message you write'] },
  { heading: 'Purpose of collection', paragraphs: ['We use your information to respond to your inquiry, explain our non-legal service scope, discuss and deliver agreed documentation services, and communicate with you about them. We do not sell personal information and do not use it for third-party advertising.',
    'Please do not send passport numbers, full immigration forms or notices, Social Security numbers, bank or card details or other sensitive records through the website forms. The forms reject some obviously sensitive patterns, but you remain responsible for what you send. If source records are needed, we will agree a suitable channel with you after the scope of work is confirmed.'] },
  { heading: 'Legal basis and consent, where applicable', paragraphs: ['Where the law of your location requires a legal basis, we rely on your consent when you submit a form and acknowledge the privacy notice, on steps you ask us to take before an agreement, and on our legitimate interest in responding to inquiries and running our service. You may withdraw consent for future processing by contacting us.'] },
  { heading: 'Service providers and information sharing', paragraphs: ['The website is hosted on Netlify, which processes technical data such as IP addresses to deliver the site and run the form function. Form submissions are sent to our business inbox through an email provider. If you contact us through WhatsApp, Facebook, Instagram, Threads or Upwork, those platforms handle your messages under their own policies.',
    'We share information with third parties only where needed to deliver an agreed service, where you ask us to (for example, with your attorney), or where the law requires it.'] },
  { heading: 'Document storage and security', paragraphs: ['The website uses encrypted (HTTPS) connections, input validation and anti-spam measures. The website does not store form submissions in a database and does not write message contents to server logs; submissions are delivered by email. No online transmission or storage is completely secure, and we cannot guarantee absolute security. Client records are handled only for the agreed project and, where possible, in redacted form.'] },
  { heading: 'Retention and deletion', paragraphs: ['We keep correspondence and project records only as long as needed to respond to you, deliver agreed services and meet any legal or accounting obligations. You may ask us to delete information we are not required to keep.'] },
  { heading: 'International data transfers', paragraphs: ['We serve clients in many countries. Our hosting and email providers may process information in countries other than your own. By contacting us you understand that your information may be transferred and processed internationally, subject to the protections described in this policy.'] },
  { heading: 'Client privacy rights', paragraphs: ['Depending on where you live, you may have the right to ask what personal information we hold about you, request correction or deletion, object to or restrict processing, or withdraw consent. To make a request, contact us using the details below. We will respond as required by applicable law.'] },
  { heading: 'Cookies and analytics', paragraphs: ['At the time of writing, this website does not set advertising or tracking cookies and does not use third-party analytics. If that changes, we will update this policy before enabling them.'] },
  { heading: 'Contact information', paragraphs: ['For privacy questions or requests, contact PrimeEntry Consult through the Contact page or by email at the address shown there.'] },
  { heading: 'Policy updates', paragraphs: ['We may update this policy from time to time. The date at the top of the page shows when it was last changed.'] },
];

export const termsIntro = 'These terms describe the scope of PrimeEntry Consult\u2019s non-legal documentation services. Specific deliverables, fees, revisions and schedules are defined in a separate written agreement.';

export const termsOfService: LegalSection[] = [
  { heading: 'Description of PrimeEntry Consult', paragraphs: ['PrimeEntry Consult is an independent documentation consultancy that provides research, administrative document preparation, records organization, professional plans and business plans. It is not a law firm, is not affiliated with USCIS or any government agency, and does not currently claim a partnership with any law firm.'] },
  { heading: 'Scope of non-legal services', paragraphs: ['We provide factual research, records organization and administrative drafting within an agreed scope. We do not provide immigration legal advice, determine eligibility, select legal strategy, draft legal arguments, interpret regulations or USCIS findings, file petitions or represent anyone before USCIS or any agency. Where we support a law firm, the work is performed under that firm\u2019s attorney direction, supervision and final review.'] },
  { heading: 'Client responsibilities', paragraphs: ['You are responsible for deciding what to submit, for obtaining legal advice where needed, for meeting all deadlines, and for filing. You agree to provide only materials you are authorized to share.'] },
  { heading: 'Accuracy of information', paragraphs: ['You are responsible for the accuracy and completeness of the information and records you provide and for reviewing every deliverable before use. We rely on what you supply and will not knowingly create false statements, credentials or signatures. We may ask you to confirm or correct information we cannot verify.'] },
  { heading: 'Fees and payment terms', paragraphs: ['Fees and payment terms are set out in a separate written agreement before work begins. A website inquiry is not an engagement and creates no obligation to pay.'] },
  { heading: 'Deliverables and revisions', paragraphs: ['The specific deliverables, number of revisions and timelines are defined in the written agreement. Documents prepared for you are for your use for the purpose agreed.'] },
  { heading: 'Confidentiality', paragraphs: ['We treat client information as confidential and use it only to deliver the agreed services, except where disclosure is required by law or you ask us to share it (for example, with your attorney). Sample documents shown on this website are published with client approval and have names and identifying information concealed.'] },
  { heading: 'Cancellation and refunds', paragraphs: ['Cancellation and refund terms are defined in the written agreement for each engagement.'] },
  { heading: 'No guarantee of immigration outcomes', paragraphs: ['USCIS and other authorities decide outcomes. We do not guarantee approval of any petition, visa or other result. Review counts, testimonials, case studies and sample documents describe past activity and individual experiences; they do not predict future outcomes.'] },
  { heading: 'Limitations of liability', paragraphs: ['To the fullest extent permitted by law, PrimeEntry Consult is not liable for indirect or consequential losses or for decisions made by government authorities. Nothing in these terms excludes liability that cannot be excluded by law.'] },
  { heading: 'Dispute resolution', paragraphs: ['We encourage you to contact us first so that we can try to resolve any concern directly. The process for any dispute that cannot be resolved informally is stated in the written agreement for the engagement.'] },
  { heading: 'Applicable law', paragraphs: ['The governing law and venue for an engagement are stated in the written agreement.'] },
  { heading: 'Contact information', paragraphs: ['Questions about these terms can be sent through the Contact page.'] },
];

export const disclaimerMain = [
  'PrimeEntry Consult is an independent non-law-firm documentation consultancy. We provide administrative document preparation, factual research, records organization and professional/business planning within a defined scope. We do not provide U.S. immigration legal advice, determine eligibility, select legal strategies, represent applicants before USCIS, or file petitions on their behalf.',
  'Legal questions, case-specific evidence decisions and substantive RFE responses should be addressed by the applicant or an appropriately authorized immigration professional.',
  'No service or past result guarantees a visa, petition approval or other immigration outcome.',
  'We are not affiliated with USCIS or any U.S. government agency. We do not currently claim an affiliation or partnership with a law firm; we are available for attorney-directed contract documentation support.',
];
export const disclaimerNotices = [
  { title: 'Case study notice', text: 'Details may be anonymized with permission. Administrative milestones are not government approvals. Prior results do not guarantee future outcomes.' },
  { title: 'Statistics notice', text: 'Owner-reported review activity; categories may overlap. Counts are not unique clients or approvals. Outcome percentages are not published without verified methodology.' },
  { title: 'Samples and testimonials', text: 'Sample documents are published with client approval and have names and identifying information concealed. Testimonials reflect individual experiences and do not predict government outcomes.' },
];
