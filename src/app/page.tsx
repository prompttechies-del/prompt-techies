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
  title: 'Prompt Techies | Hackathons, AI Bootcamps & Student Innovation',
  description: 'Prompt Techies is a Hyderabad edtech startup running hackathons, AI bootcamps, workshops and startup programs that help students build real technology.',
  path: '',
  keywords: ['Prompt Techies', 'PROMPTTECHIES PRIVATE LIMITED', 'edtech startup Hyderabad', 'AI bootcamps for students', 'AI workshops for colleges', 'hackathons for students', 'student innovation programs', 'startup incubation for students', 'TPO training partner'],
});

export default function Home() {
  const webpageSchema = generateWebPageSchema(
    "Prompt Techies Homepage",
    "Prompt Techies is a Hyderabad edtech startup running hackathons, AI bootcamps, workshops and startup programs that help students build real technology.",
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
