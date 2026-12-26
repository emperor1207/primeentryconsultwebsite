import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import HomePage from './pages/HomePage';

const lz = <T extends { default: React.ComponentType }>(f: () => Promise<T>) => lazy(f);
const AboutPage = lz(() => import('./pages/AboutPage'));
const ServicesPage = lz(() => import('./pages/ServicesPage'));
const ServiceDetailPage = lz(() => import('./pages/ServiceDetailPage'));
const OurWorkPage = lz(() => import('./pages/OurWorkPage'));
const CaseStudiesPage = lz(() => import('./pages/CaseStudiesPage'));
const CaseStudyDetailPage = lz(() => import('./pages/CaseStudyDetailPage'));
const HistoricalReportPage = lz(() => import('./pages/HistoricalReportPage'));
const TestimonialsPage = lz(() => import('./pages/TestimonialsPage'));
const ResourcesPage = lz(() => import('./pages/ResourcesPage'));
const FaqPage = lz(() => import('./pages/FaqPage'));
const InsightsPage = lz(() => import('./pages/InsightsPage'));
const PostPage = lz(() => import('./pages/PostPage'));
const ContactPage = lz(() => import('./pages/ContactPage'));
const GetStartedPage = lz(() => import('./pages/GetStartedPage'));
const PrivacyPage = lazy(() => import('./pages/LegalPage').then((m) => ({ default: m.PrivacyPage })));
const TermsPage = lazy(() => import('./pages/LegalPage').then((m) => ({ default: m.TermsPage })));
const DisclaimerPage = lazy(() => import('./pages/LegalPage').then((m) => ({ default: m.DisclaimerPage })));
const NotFoundPage = lz(() => import('./pages/NotFoundPage'));

const Fallback = () => <div className="container-x py-32 text-center text-ink/60" role="status">Loading&hellip;</div>;

export default function App() {
  return (
    <Suspense fallback={<Fallback />}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="services/:slug" element={<ServiceDetailPage />} />
          <Route path="our-work" element={<OurWorkPage />} />
          <Route path="our-work/case-studies" element={<CaseStudiesPage />} />
          <Route path="our-work/case-studies/:slug" element={<CaseStudyDetailPage />} />
          <Route path="our-work/historical-report" element={<HistoricalReportPage />} />
          <Route path="testimonials" element={<TestimonialsPage />} />
          <Route path="resources" element={<ResourcesPage />} />
          <Route path="resources/faq" element={<FaqPage />} />
          <Route path="resources/insights" element={<InsightsPage />} />
          <Route path="resources/insights/:slug" element={<PostPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="get-started" element={<GetStartedPage />} />
          <Route path="privacy-policy" element={<PrivacyPage />} />
          <Route path="terms" element={<TermsPage />} />
          <Route path="disclaimer" element={<DisclaimerPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
