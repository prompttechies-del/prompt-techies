import SeoLanding from '@/components/SeoLanding';
import { buildMetadata } from '@/lib/seo';
import { generateWebPageSchema, generateBreadcrumbSchema, generateServiceSchema } from '@/data/seoData';
import { workshopsFaqs } from '@/data/faqs';

const TITLE = 'AI Workshops for Colleges & TPOs | Prompt Techies';
const DESCRIPTION =
  'Hands-on AI and emerging-tech workshops, bootcamps and hackathons for colleges. Prompt Techies works with TPOs, HODs and student clubs to build innovation on campus.';
const PATH = '/workshops';

const cards = [
  { title: 'AI & Emerging Tech Programs', desc: 'Practical learning experiences that introduce students to artificial intelligence, modern development tools, emerging technologies and real-world applications.' },
  { title: 'Technical Bootcamps', desc: 'Focused, hands-on programs where students learn industry-relevant skills and apply them by building practical projects.' },
  { title: 'Innovation Hackathons', desc: 'Challenge-driven events where students form teams, solve meaningful problems, build prototypes and present their solutions.' },
  { title: 'Coding Challenges', desc: 'Competitive and collaborative technical challenges that strengthen problem-solving, engineering thinking and coding confidence.' },
  { title: 'Career Readiness', desc: 'Sessions that help students build portfolios, strengthen technical skills and prepare for internships and career opportunities.' },
  { title: 'Ideation & Startup Bootcamps', desc: 'The complete innovation journey: Problem → Idea → Validation → Prototype → Product → Startup.' },
];

const steps = [
  { title: 'Talk to us', desc: 'The TPO, HOD or club coordinator shares the batch, branch and preferred dates.' },
  { title: 'Custom plan', desc: 'We suggest topics and a format that fits your academic calendar.' },
  { title: 'Hands-on sessions', desc: 'Our trainers run project-based sessions. Every student builds something.' },
  { title: 'Build & showcase', desc: 'Students present what they built, and the best projects can continue into hackathons and the Startup Node.' },
];

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  keywords: ['AI workshop for engineering colleges', 'Generative AI workshop for students', 'TPO training partner', 'placement training for colleges Hyderabad', 'technical workshops for colleges India', 'Prompt Techies workshops'],
});

export default function WorkshopsPage() {
  return (
    <SeoLanding
      crumb="Workshops"
      eyebrow="For TPOs, HODs, principals & student clubs"
      h1={<>AI Workshops &amp; Bootcamps for <span className="text-[#004bff]">Colleges</span></>}
      question="Who runs AI workshops for colleges in Hyderabad?"
      answer="Prompt Techies, a Hyderabad edtech startup, runs hands-on AI workshops and bootcamps for engineering, degree, polytechnic and management colleges across India. Sessions are project-based, so every student builds something. Training & Placement Officers, HODs and student clubs can book by sharing the batch size, branches and preferred dates."
      intro={[
        'Prompt Techies runs hands-on AI and emerging-technology workshops and bootcamps for colleges. Every session is project-based, so students leave with something they have built, not just notes.',
        'We work with Training & Placement Officers (TPOs), heads of department and student clubs to plan programs around your academic calendar and career goals.',
      ]}
      cta={{ label: 'Plan a workshop for your college', href: '/contact' }}
      cardsHeading="Workshop topics"
      cardsIntro="Choose a topic or ask us to combine several into a multi-day bootcamp."
      cards={cards}
      stepsHeading="How a campus workshop works"
      steps={steps}
      audienceHeading="Built for"
      audience={['Training & Placement Officers (TPOs)', 'Heads of Department', 'Principals and deans', 'Student technical clubs', 'IEEE, ACM and CSI chapters', 'Innovation and E-Cells']}
      faqs={workshopsFaqs}
      related={[
        { title: 'Hackathons for Colleges', desc: 'Run an innovation hackathon on campus.', href: '/hackathons' },
        { title: 'Campus Chapters', desc: 'Long-term institutional partnerships.', href: '/institutions' },
        { title: 'Events', desc: 'See our recent workshops and bootcamps.', href: '/events' },
        { title: 'AI Tools for Students', desc: '20 useful tools, grouped by task.', href: '/ai-tools-for-students' },
        { title: 'Final Year AI Project Ideas', desc: 'Projects with stacks and data sources.', href: '/final-year-ai-project-ideas' },
        { title: 'How to Organise a Hackathon', desc: 'A planning guide for colleges.', href: '/how-to-organize-a-hackathon' },
      ]}
      schemas={[
        generateWebPageSchema(TITLE, DESCRIPTION, PATH),
        generateBreadcrumbSchema([{ name: 'Home', item: '' }, { name: 'Workshops', item: PATH }]),
        generateServiceSchema('AI and Technology Workshops for Colleges', DESCRIPTION, PATH, 'Technical training and workshops', cards.map((c) => ({ name: c.title, description: c.desc })), 'Colleges, universities, TPOs and students'),
      ]}
    />
  );
}
