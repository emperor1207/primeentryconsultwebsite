import { Hero } from '../components/home/Hero';
import { AboutPreview, ExperienceStrip, FaqPreview, FeaturedCaseStudies, HistoricalPreview, ProcessPreview, ServicesPreview, TestimonialsHome, WhyChoose } from '../components/home/Sections';
import { CtaBand } from '../components/ui/CtaBand';
import { LegalNotice } from '../components/ui/Notice';
import { usePageSeo } from '../hooks/usePageSeo';

export default function HomePage() {
  usePageSeo('/');
  return (
    <>
      <Hero />
      <ExperienceStrip />
      <AboutPreview />
      <ServicesPreview />
      <WhyChoose />
      <ProcessPreview />
      <HistoricalPreview />
      <FeaturedCaseStudies />
      <TestimonialsHome />
      <FaqPreview />
      <CtaBand />
      <div className="container-x py-12"><LegalNotice /></div>
    </>
  );
}
