import { services, servicePath } from '../../data/services';

export const serviceLinks = services.map((s) => ({ label: s.shortName, to: servicePath(s), icon: s.icon }));
export const ourWorkLinks = [
  { label: 'Portfolio Overview', to: '/our-work', blurb: 'Redacted sample documents, every page viewable' },
  { label: 'Client Case Studies', to: '/our-work/case-studies', blurb: 'Documentation challenges and practical solutions' },
  { label: 'Historical Report', to: '/our-work/historical-report', blurb: 'Owner-reported review activity by category' },
];
