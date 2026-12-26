import type { ReviewStat } from '../types';

/**
 * Owner-reported MINIMUM review counts. They are review activity, not unique clients, completed projects or government outcomes.
 * TN and F-1 are reported as exact figures; the others as minimums ("+"). RFE is not a visa category and may overlap other rows.
 * Approval rates are intentionally NOT published until a verified methodology exists.
 */
export const reviewStats: ReviewStat[] = [
  { label: 'EB-2 NIW', value: 213, plus: true },
  { label: 'EB-1A', value: 97, plus: true },
  { label: 'L-1A', value: 55, plus: true },
  { label: 'O-1A', value: 11, plus: true },
  { label: 'E-2', value: 10, plus: true },
  { label: 'O-1B', value: 7, plus: true },
  { label: 'H-1B', value: 3, plus: true },
  { label: 'TN', value: 5, plus: false },
  { label: 'F-1', value: 3, plus: false },
  { label: 'RFE', value: 101, plus: true, rfe: true },
];
export const totalReviews = reviewStats.reduce((n, s) => n + s.value, 0);
export const homeStrip = ['EB-2 NIW', 'EB-1A', 'L-1A', 'RFE'].map((l) => reviewStats.find((s) => s.label === l)!);
export const fmt = (s: ReviewStat) => `${s.value}${s.plus ? '+' : ''}`;

export const statsNotice = 'Owner-reported review activity; categories may overlap. Counts are not unique clients or approvals. Outcome percentages are not published without verified methodology.';
export const methodology = [
  { q: 'What do these numbers count?', a: 'They count matters PrimeEntry Consult reviewed, by category, as reported by the business owner. They are not unique clients, completed projects or government outcomes.' },
  { q: 'Why do some figures show a plus sign?', a: 'A plus sign means "at least". The owner supplied minimum counts for most categories. TN and F-1 are shown as exact figures.' },
  { q: 'Do categories overlap?', a: 'Yes, possibly. RFE reviews may refer to matters that are also counted in another category. The sum of category counts is therefore not a count of unique matters.' },
  { q: 'Has this been verified?', a: 'No. Figures were supplied by the business owner. The reporting period and the removal of duplicate matters are still pending verification, and the figures have not been independently audited.' },
  { q: 'Why are there no approval statistics?', a: 'We distinguish reviewed matters from government decisions. Approval percentages will be published only after a verified methodology exists. We do not publish unverified outcome claims.' },
];
