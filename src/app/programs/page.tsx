import { AnswerSection } from '@/components/AnswerBox';
import Footer from "@/components/Footer";
import { buildMetadata } from '@/lib/seo';
import Breadcrumbs from "@/components/Breadcrumbs";
import Faq from "@/components/Faq";
import RelatedLinks from "@/components/RelatedLinks";
import { programsFaqs } from "@/data/faqs";
import CareerAccelerationSection from "@/components/CareerAccelerationSection";
import VentureBuildingSection from "@/components/VentureBuildingSection";

import {generateWebPageSchema, generateBreadcrumbSchema } from '@/data/seoData';

export const metadata = buildMetadata({
  title: 'AI Programs, Internships & Hackathons for Students | Prompt Techies',
  description: 'Hands-on AI learning, internships, hackathons and startup support for students in India. Build real projects and grow your portfolio with Prompt Techies.',
  path: '/programs',
  keywords: ['Startup Incubation', 'Hackathons', 'AI Learning Platform', 'Software Development Internships', 'Resume Builder', 'Prompt Techies'],
});

export default function ProgramsPage() {
  const webpageSchema = generateWebPageSchema(
    "AI Programs, Internships & Hackathons for Students | Prompt Techies",
    "Hands-on AI learning, internships, hackathons and startup support for students in India. Build real projects and grow your portfolio with Prompt Techies.",
    "/programs"
  );
  
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", item: "" },
    { name: "Programs", item: "/programs" }
  ]);

  return (
    <main id="main" className="flex min-h-screen flex-col w-full">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webpageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="relative">
        <Breadcrumbs items={[{ name: "Programs" }]} />
        <CareerAccelerationSection />
      </div>

      <AnswerSection
        question="What programs does Prompt Techies offer students?"
        answer="Prompt Techies offers programs that take students from learning to launching: AI and technology bootcamps, hackathons, career readiness and startup building. The startup roadmap has five stages: Discover, Validate, Build, Launch and Scale. You can join without a startup idea, from any college or branch."
      />
      <VentureBuildingSection />
      <Faq items={programsFaqs} />
      <RelatedLinks links={[
        { title: 'Events & Workshops', desc: 'Join a bootcamp, hackathon, or summit.', href: '/events' },
        { title: 'Campus Chapters', desc: 'Bring our programs to your institution.', href: '/institutions' },
        { title: 'Contact Us', desc: 'Apply to the Startup Node or ask a question.', href: '/contact' },
      ]} />
      <Footer />
    </main>
  );
}
