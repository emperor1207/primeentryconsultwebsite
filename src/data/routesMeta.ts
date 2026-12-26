import { services, servicePath } from './services';
import { posts } from './posts';
import { caseStudies } from './caseStudies';

/** Pure data used (1) by the app for per-page SEO and (2) by the Vite plugin to pre-generate head tags, sitemap and robots. */
export interface RouteMeta { path: string; title: string; description: string; noindex?: boolean }
const BRAND = 'PrimeEntry Consult';

export const staticRoutes: RouteMeta[] = [
  { path: '/', title: `${BRAND} | Evidence-Driven Documentation for U.S. Immigration Matters`, description: 'Research-driven document organization, professional plans and immigration business plans. Evidence First. Precision Always. Independent documentation consultancy, not a law firm.' },
  { path: '/about', title: `About | ${BRAND}`, description: 'PrimeEntry Consult is an independent documentation consultancy focused on verifiable records, careful research and consistent supporting documents. Not a law firm.' },
  { path: '/services', title: `Specialized Documentation Services | ${BRAND}`, description: 'Non-legal documentation support for EB-2 NIW, EB-1A, O-1A, O-1B, E-2, L-1A, H-1B, F-1, TN, RFE tracking, professional plans and immigration business plans.' },
  { path: '/our-work', title: `Our Work | ${BRAND}`, description: 'Redacted, watermarked sample documents with every page viewable, plus case studies and historical review activity. Names and identifying information are concealed.' },
  { path: '/our-work/case-studies', title: `Client Case Studies | ${BRAND}`, description: 'Real, approved examples of documentation challenges and administrative contributions, anonymized where necessary.' },
  { path: '/our-work/historical-report', title: `Historical Portfolio & Activity Report | ${BRAND}`, description: 'Owner-reported review activity by category (minimum counts), with a clear methodology note. Reviews are not unique clients or approvals.' },
  { path: '/testimonials', title: `Client Experiences | ${BRAND}`, description: 'Genuine client feedback about PrimeEntry Consult documentation support. Testimonials reflect individual experiences and do not predict government outcomes.' },
  { path: '/resources', title: `Resources | ${BRAND}`, description: 'Practical, educational information on records organization, research standards, professional plans and confidentiality. Not legal advice.' },
  { path: '/resources/faq', title: `Frequently Asked Questions | ${BRAND}`, description: 'Clear answers about our documentation services and their limits, including AI use, RFEs, confidentiality and approval guarantees.' },
  { path: '/resources/insights', title: `Documentation Insights | ${BRAND}`, description: 'Articles on business planning, financial modeling, documentation best practices, market research and evidence organization.' },
  { path: '/contact', title: `Contact PrimeEntry Consult | ${BRAND}`, description: 'Contact PrimeEntry Consult by email, WhatsApp, Facebook, Instagram, Threads or Upwork, or use the contact form. Law firm inquiries welcome.' },
  { path: '/get-started', title: `Request Documentation Support | ${BRAND}`, description: 'Share a brief overview of the administrative documentation support you need. Please do not include confidential immigration records.' },
  { path: '/privacy-policy', title: `Privacy Policy | ${BRAND}`, description: 'How PrimeEntry Consult handles information submitted through this website.' },
  { path: '/terms', title: `Terms of Service | ${BRAND}`, description: 'Terms describing the scope of PrimeEntry Consult\u2019s non-legal documentation services.' },
  { path: '/disclaimer', title: `Important Service Disclaimer | ${BRAND}`, description: 'PrimeEntry Consult is an independent non-law-firm documentation consultancy. No legal advice, eligibility determinations, filing, representation or guarantees.' },
];

export const allRoutes = (): RouteMeta[] => [
  ...staticRoutes,
  ...services.map((s) => ({ path: servicePath(s), title: `${s.title} | ${BRAND}`, description: s.metaDescription })),
  ...posts.map((p) => ({ path: `/resources/insights/${p.slug}`, title: `${p.title} | ${BRAND}`, description: p.excerpt })),
  ...caseStudies.map((c) => ({ path: `/our-work/case-studies/${c.slug}`, title: `${c.title} | ${BRAND}`, description: c.context.slice(0, 155) })),
];
export const notFoundMeta: RouteMeta = { path: '/404', title: `Page not found | ${BRAND}`, description: 'The page you are looking for could not be found.', noindex: true };
