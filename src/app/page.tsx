import { buildMetadata } from '@/lib/seo';
import Faq from '@/components/Faq';
import { generalFaqs } from '@/data/faqs';
import Hero from "@/components/Hero";
import CoverflowCarousel from "@/components/CoverflowCarousel";
import AboutSection from "@/components/AboutSection";
import PartnersSection from "@/components/PartnersSection";
import UpdateSection from "@/components/UpdateSection";
import ImpactSection from "@/components/ImpactSection";
import QuoteSection from "@/components/QuoteSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

import {localBusinessSchema, saahilSchema, generateWebPageSchema } from '@/data/seoData';

export const metadata = buildMetadata({
  title: 'Prompt Techies | Websites, Apps, SEO & AI Workshops, Hyderabad',
  description: 'Hyderabad tech company building websites and apps, running SEO and digital marketing for businesses, and AI workshops and hackathons for colleges in India.',
  path: '',
  keywords: ['Prompt Techies', 'PROMPTTECHIES PRIVATE LIMITED', 'website development Hyderabad', 'app development Hyderabad', 'SEO services Hyderabad', 'digital marketing Hyderabad', 'AI workshops for colleges', 'hackathons for colleges', 'TPO training partner'],
});

export default function Home() {
  const webpageSchema = generateWebPageSchema(
    "Prompt Techies Homepage",
    "Prompt Techies builds websites and apps and runs SEO and digital marketing for businesses, plus AI workshops and hackathons for colleges and students across India.",
    ""
  );

  return (
    <main id="main" className="flex min-h-screen flex-col w-full">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webpageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(saahilSchema) }}
      />
      <Hero />
      <CoverflowCarousel />
      <AboutSection />
      <PartnersSection />
      <UpdateSection />
      <ImpactSection />
      <QuoteSection />
      <TestimonialsSection />
      <Faq items={generalFaqs} />
      <CTASection />
      <Footer />
    </main>
  );
}
