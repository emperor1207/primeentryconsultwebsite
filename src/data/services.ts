import type { Service } from '../types';

/** Pure data (no React) so the build-time SEO plugin can read it. Wording follows the approved service catalog. */
export const services: Service[] = [
  { slug: 'eb2-niw', shortName: 'EB-2 NIW', icon: 'Landmark', title: 'EB-2 NIW Documentation & Professional Plans',
    intro: 'Organize professional achievements, proposed-endeavor materials and supporting records for client or attorney review.',
    bullets: ['Credentials and work history', 'Research and publications', 'Proposed endeavor facts and implementation milestones', 'Public-source research references', 'Exhibit index and factual consistency checks'],
    metaDescription: 'Non-legal EB-2 NIW documentation support: organized professional records, proposed-endeavor materials and exhibit indexes for client or attorney review.' },
  { slug: 'eb1a', shortName: 'EB-1A', icon: 'Award', title: 'EB-1A Professional Achievement Documentation',
    intro: 'Bring professional recognition and achievement records into a clear, verifiable file.',
    bullets: ['Awards', 'Publications', 'Speaking and peer-review records', 'Documented original contributions', 'Independent media and professional memberships', 'Exhibit catalog'],
    limit: 'No independent legal assessment of criteria or final merits.',
    metaDescription: 'EB-1A professional achievement documentation: organized awards, publications, peer-review records and exhibit catalogs. No legal assessment of criteria.' },
  { slug: 'o1a', shortName: 'O-1A', icon: 'Sparkles', title: 'O-1A Achievement Record Organization',
    intro: 'Structure authorized records of work and recognition in science, education, business, athletics and related fields.',
    bullets: ['Credentials', 'Professional recognition', 'Project history', 'Contracts or engagements', 'Source references'],
    metaDescription: 'O-1A achievement record organization: credentials, recognition, project history and source references structured for client or attorney review.' },
  { slug: 'o1b', shortName: 'O-1B', icon: 'Clapperboard', title: 'O-1B Creative Portfolio Documentation',
    intro: 'Organize verified artistic and entertainment work history and recognition.',
    bullets: ['Credits', 'Portfolios', 'Reviews', 'Contracts', 'Awards', 'Professional correspondence'],
    metaDescription: 'O-1B creative portfolio documentation: credits, portfolios, reviews, contracts and awards organized into a verified, consistent record.' },
  { slug: 'e2', shortName: 'E-2', icon: 'Building2', title: 'E-2 Investor Business Documentation',
    intro: 'Develop clear business-plan materials and organize operational and financial records for attorney/client review.',
    bullets: ['Business description', 'Market research', 'Operational plan', 'Financial assumptions', 'Source documents'],
    metaDescription: 'E-2 investor business documentation: business-plan materials, market research and organized operational and financial records for attorney or client review.' },
  { slug: 'l1a', shortName: 'L-1A', icon: 'Network', title: 'L-1A Executive & Managerial Documentation',
    intro: 'Prepare structured business and organizational records.',
    bullets: ['Organizational charts', 'Job duty source records', 'Company operations', 'Expansion plans', 'Financial and operational support documents'],
    metaDescription: 'L-1A executive and managerial documentation: organizational charts, job-duty source records and operational documents prepared in a structured format.' },
  { slug: 'h1b', shortName: 'H-1B', icon: 'Briefcase', title: 'H-1B Employment Documentation Organization',
    intro: 'Support employer or attorney-directed collection and formatting of relevant employment records.',
    bullets: ['Role descriptions', 'Credentials', 'Employment history', 'Employer records', 'Document index'],
    limit: 'No sponsorship or eligibility decisions.',
    metaDescription: 'H-1B employment documentation organization: role descriptions, credentials and employer records collected and formatted under employer or attorney direction.' },
  { slug: 'f1', shortName: 'F-1', icon: 'GraduationCap', title: 'F-1 Student Documentation Organization',
    intro: 'Assist with administrative organization of student records.',
    bullets: ['Admission correspondence', 'Education history', 'Authorized financial records', 'Checklist tracking'],
    limit: 'No visa eligibility advice.',
    metaDescription: 'F-1 student documentation organization: admission correspondence, education history and checklist tracking. No visa eligibility advice.' },
  { slug: 'tn', shortName: 'TN', icon: 'Handshake', title: 'TN Professional Records Organization',
    intro: 'Help organize professional credentials and employer-provided documents for attorney/client review.',
    bullets: ['Credentials', 'Employment documentation', 'Professional history', 'Consistency checks'],
    metaDescription: 'TN professional records organization: credentials, employment documents and professional history organized for attorney or client review.' },
  { slug: 'rfe', shortName: 'RFE', icon: 'FileSearch', title: 'RFE Document Tracking & Exhibit Organization',
    intro: 'Track requests, deadlines and supporting records as directed by the client or their attorney.',
    bullets: ['RFE inventory', 'Deadline calendar', 'Source-document checklist', 'Exhibit naming', 'Factual cross-references'],
    limit: 'No legal interpretation of USCIS findings or substantive RFE response strategy.',
    metaDescription: 'RFE document tracking and exhibit organization: inventory, deadline calendar and source checklists as directed by the client or attorney. No legal interpretation.' },
  { slug: 'professional-plans', shortName: 'Professional Plans', icon: 'Compass', title: 'Professional & Proposed-Activity Plans',
    intro: 'Create factual plans describing professional objectives, activities, resources, milestones and realistic implementation assumptions.',
    bullets: ['Background', 'Activity roadmap', 'Milestones', 'Supporting research', 'Source documentation'],
    limit: 'Legal relevance is assessed separately by an authorized professional.',
    metaDescription: 'Professional and proposed-activity plans: factual objectives, activity roadmaps, milestones and realistic implementation assumptions with supporting research.' },
  { slug: 'immigration-business-plans', shortName: 'Immigration Business Plans', icon: 'BookOpenText', title: 'Research-Based Immigration Business Plans',
    intro: 'Prepare business documents using grounded assumptions, market research and transparent financial projections.',
    bullets: ['Executive summary', 'Market landscape', 'Operations', 'Staffing assumptions', 'Financial model', 'Implementation schedule'],
    limit: 'No guaranteed economic outcomes or immigration approvals.',
    metaDescription: 'Research-based immigration business plans with grounded assumptions, market research and transparent financial projections. No guaranteed outcomes.' },
];

export const featuredServiceSlugs = ['eb2-niw', 'eb1a', 'l1a', 'o1a', 'e2', 'rfe'];
export const servicePath = (s: Pick<Service, 'slug'>) => `/services/${s.slug}`;
export const getService = (slug: string) => services.find((s) => s.slug === slug);

export const workflow = [
  { title: 'Scope', text: 'We agree what administrative work is needed and what falls outside our non-legal scope.' },
  { title: 'Authorized materials', text: 'You provide records you are authorized to share, through a channel agreed individually.' },
  { title: 'Factual research and organization', text: 'We verify sources, organize records and check names, dates and figures for consistency.' },
  { title: 'Review and handoff', text: 'You or your attorney review the deliverables. Legal analysis and filing remain with the client or authorized representative.' },
];

export const notDo = ['Give eligibility advice', 'Draft legal arguments', 'File petitions', 'Represent clients before USCIS or any agency'];
