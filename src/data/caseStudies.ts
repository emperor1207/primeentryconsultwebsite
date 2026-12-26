import type { CaseStudy } from '../types';

/**
 * Add REAL, client-approved case studies here (fields below mirror the case-study page).
 * Leave the array empty until you have verified, authorized material: the site then shows a clear explanatory empty state
 * and never displays placeholder or invented cases.
 * Outcome: include ONLY when it is documented, attributable to this engagement and authorized for publication.
 */
export const caseStudies: CaseStudy[] = [
  {
    slug: 'samuel-adeyemi-eb1a-rfe',
    caseId: 'CS-01',
    title: 'From RFE uncertainty to EB-1A approval',
    service: 'EB-1A · RFE response',
    background: 'Samuel Adeyemi is an engineering faculty member at an R2 university who pursued self-petitioning extraordinary ability relief.',
    context: 'The petition was filed January 7 and received an RFE on day 14 of premium processing. The RFE challenged claimed original contributions, critical role, compensation and scientific publications.',
    challenge: 'The client considered several RFE assertions inaccurate and needed a response that could address the record clearly and accurately. Only judging the work of others had been accepted initially, so the response required disciplined analysis rather than simply adding volume.',
    role: 'PrimeEntry Consult helped organize the response, assess the RFE issues against the existing record and prepare the documentation requested for the client’s rebuttal. Only one additional independent expert letter was added.',
    materials: [
      'RFE issue matrix and focused response structure',
      'Record reconciliation for original contributions, publications and citations',
      'Role and compensation support',
      'Judging evidence and publication record',
      'One additional independent expert letter',
    ],
    milestone: 'The RFE response was submitted April 23. The EB-1A petition was approved May 6.',
    outcome: 'At filing, the client held a PhD, had 17 publications (11 first-authored), approximately 160 citations and 200-plus journal reviews primarily in electrical engineering. The client reports having both EB-2 NIW and EB-1A approved and notes that both categories are current.',
    quote: {
      text: 'PrimeEntry helped me with all of the documents needed to respond to the RFE, and I received approval.',
      attribution: 'Samuel Adeyemi',
    },
  },
  {
    slug: 'daniel-okafo-niw-cancer-modeling',
    caseId: 'CS-02',
    title: 'A focused NIW case for computational cancer-biology research',
    service: 'EB-2 NIW',
    background: 'Daniel Okafo is a physics PhD with postdoctoral work in computational cancer biology.',
    context: 'At filing, the proposed endeavor was improving model predictions in cancer to improve patient outcomes. The client’s profile included 2 papers and 8 citations at the time of filing.',
    challenge: 'The client needed a concise, credible account of how specialized physics, computation, machine-learning and artificial-intelligence skills could support a proposed endeavor in cancer immunotherapy research.',
    role: 'PrimeEntry Consult helped organize and document the case, including the research narrative and supporting administrative materials. The client supplied four recommendation letters: one from a PhD advisor, one from a postdoctoral advisor and two independent professionals from physics.',
    materials: [
      'Proposed-endeavor development',
      'Research-skills and national-interest narrative',
      'Four-letter recommendation package',
      'Administrative petition and supporting-document organization',
    ],
    milestone: 'The client’s I-140 petition was approved.',
    outcome: 'The client reports that PrimeEntry Consult helped with the documentation and that the approval was an important milestone in continuing cancer-modeling and immunotherapy-related work.',
    quote: {
      text: 'I was referred by a friend to PrimeEntry and they helped me with all the documentation. I am glad to know them and to have worked with them.',
      attribution: 'Daniel Okafo',
    },
  },
  {
    slug: 'sophia-david-marriage-based-adjustment',
    caseId: 'CS-03',
    title: 'Marriage-based application completed with a disciplined document record',
    service: 'Marriage-based adjustment',
    background: 'Sophia David and her spouse met at a previous workplace after her spouse had entered on F-1 status and was working under STEM OPT.',
    context: 'The couple filed on March 20, 2026 and had known each other for almost three years, including a period of long distance.',
    challenge: 'The client and spouse wanted to organize an extensive family-based record accurately, including relationship evidence and immigration history, while avoiding confusion or unnecessary duplication.',
    role: 'The supplied record does not document PrimeEntry Consult’s role in this matter. The couple hired a lawyer for guidance and handled much of the document collection themselves; no PrimeEntry involvement should be inferred beyond the approved publication record.',
    materials: [
      'Relationship and shared-history chronology',
      'Supporting-document index',
      'Status and filing-history record',
      'Final application and evidence organization',
    ],
    milestone: 'The application was approved June 27, 2026.',
    outcome: 'The couple reported a turnaround they considered decent and described the process as an opportunity to reconsider how much supporting documentation was necessary.',
  },
  {
    slug: 'david-morgan-o1a',
    caseId: 'CS-04',
    title: 'Presenting exceptional professional achievement in an O-1A story',
    service: 'O-1A',
    background: 'David Morgan is an artificial-intelligence specialist whose client-approved testimonial describes a need to communicate professional accomplishments and industry contributions clearly.',
    context: 'The engagement focused on organizing achievement-oriented documentation for an O-1A presentation.',
    challenge: 'Translate a substantial professional record into an orderly, readable narrative that helps decision-makers understand the scope and significance of the client’s work.',
    role: 'PrimeEntry Consult helped prepare a well-organized O-1A documentation package and maintained clear communication throughout the process.',
    materials: [
      'Professional-achievement chronology',
      'O-1A documentation package',
      'Industry-contribution narrative',
    ],
    milestone: 'Client-approved publication material documents the completed engagement.',
    quote: {
      text: 'PrimeEntry Consult helped me prepare a well-organized O-1A documentation package reflecting my professional accomplishments and industry contributions. The process was smooth, and communication was excellent throughout.',
      attribution: 'David Morgan',
    },
  },
];
export const caseStudyFilters = ['EB-2 NIW', 'EB-1A', 'O-1', 'L-1A', 'RFE', 'Other'] as const;
