import SeoLanding from '@/components/SeoLanding';
import { buildMetadata } from '@/lib/seo';
import { generateWebPageSchema, generateBreadcrumbSchema, generateServiceSchema } from '@/data/seoData';
import { servicesFaqs } from '@/data/faqs';

const TITLE = 'Hackathons, AI Bootcamps & Startup Programs | Prompt Techies';
const DESCRIPTION =
  'Prompt Techies is a Hyderabad edtech startup running hackathons, AI and technology bootcamps, career-readiness programs, campus chapters and startup building for students.';
const PATH = '/services';

const cards = [
  {
    title: 'Technical Hackathons',
    desc: 'Intensive innovation challenges where students collaborate, solve real problems, prototype ideas and build solutions under pressure.',
  },
  {
    title: 'AI & Technology Bootcamps',
    desc: 'Hands-on programs on Artificial Intelligence, emerging technologies, development and product building, where students learn by building.',
  },
  {
    title: 'Prompt Techies Innovation Summit',
    desc: 'High-energy gatherings that connect students with founders, industry professionals, mentors, creators and technology leaders.',
  },
  {
    title: 'Career Readiness Programs',
    desc: 'Focused experiences that strengthen technical skills, build professional confidence, improve portfolios and prepare students for internships and careers.',
  },
  {
    title: 'Campus Chapters',
    desc: 'Partnerships with colleges and universities that build an innovation culture on campus through workshops, hackathons, mentorship and project-based learning.',
  },
  {
    title: 'Startup Node',
    desc: 'Venture building for student founders: MVP guidance, mentorship, market validation and support to move from project to company.',
  },
];

const steps = [
  { title: 'Learn', desc: 'Pick up practical, future-facing skills in AI and emerging technology.' },
  { title: 'Build', desc: 'Turn ideas into real projects, prototypes and products.' },
  { title: 'Compete & connect', desc: 'Test your work at hackathons and meet mentors, founders and industry leaders.' },
  { title: 'Launch', desc: 'Grow your portfolio, find opportunities or start your own venture.' },
];

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  keywords: [
    'hackathons for students',
    'AI bootcamp for students',
    'student innovation programs',
    'startup incubation for students',
    'edtech startup Hyderabad',
    'Prompt Techies programs',
  ],
});

export default function ServicesPage() {
  return (
    <SeoLanding
      crumb="What We Offer"
      eyebrow="What we offer students & colleges"
      h1={<>Hackathons, Bootcamps &amp; <span className="text-[#004bff]">Startup Programs</span> for Students</>}
      question="What does Prompt Techies do?"
      answer="Prompt Techies is an edtech startup in Hyderabad that helps students learn AI and technology by building real projects. It runs hackathons, AI and technology bootcamps, the Innovation Summit, career-readiness programs, campus chapters with colleges, and the Startup Node program for student founders."
      intro={[
        'Prompt Techies is an edtech startup from Hyderabad building a student innovation ecosystem. We help students move beyond textbooks: learn emerging technologies, build real projects, compete at hackathons and turn ideas into startups.',
        'Our philosophy goes beyond earning certificates. Every program is about building something real, growing a strong portfolio and connecting with mentors, founders and opportunities.',
      ]}
      cta={{ label: 'Get started', href: 'https://events.prompttechies.in/' }}
      cardsHeading="Our programs"
      cardsIntro="Join one program or follow the full journey from learning to building to launching."
      cards={cards}
      stepsHeading="The Prompt Techies journey"
      steps={steps}
      audienceHeading="Who our programs are for"
      audience={['Engineering and degree students', 'Developers and AI builders', 'Student founders', 'Colleges and universities', 'TPOs and student clubs', 'Mentors and industry partners']}
      faqs={servicesFaqs}
      related={[
        { title: 'AI Workshops for Colleges', desc: 'Bring hands-on AI training to your campus.', href: '/workshops' },
        { title: 'Hackathons', desc: 'Build, compete and get noticed.', href: '/hackathons' },
        { title: 'Events', desc: 'Hackathons, bootcamps and the Innovation Summit.', href: '/events' },
      ]}
      schemas={[
        generateWebPageSchema(TITLE, DESCRIPTION, PATH),
        generateBreadcrumbSchema([
          { name: 'Home', item: '' },
          { name: 'What We Offer', item: PATH },
        ]),
        generateServiceSchema(
          'Hackathons, Bootcamps and Startup Programs for Students',
          DESCRIPTION,
          PATH,
          'Student innovation and technology education',
          cards.map((c) => ({ name: c.title, description: c.desc })),
          'Students and colleges',
        ),
      ]}
    />
  );
}
