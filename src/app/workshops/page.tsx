import SeoLanding from '@/components/SeoLanding';
import { buildMetadata } from '@/lib/seo';
import { generateWebPageSchema, generateBreadcrumbSchema, generateServiceSchema } from '@/data/seoData';
import { workshopsFaqs } from '@/data/faqs';

const TITLE = 'AI Workshops for Colleges & TPOs | Prompt Techies';
const DESCRIPTION =
  'Hands-on AI, Generative AI, web development and placement-readiness workshops for colleges. We work with TPOs and HODs to run on-campus training across India.';
const PATH = '/workshops';

const cards = [
  { title: 'Generative AI & Prompt Engineering', desc: 'Students learn how large language models work and build real tools with ChatGPT, Gemini and open-source models.', points: ['Prompt engineering', 'AI tools for productivity', 'Mini AI project'] },
  { title: 'AI & Machine Learning Foundations', desc: 'Python, data handling and core ML concepts taught through small, practical projects.', points: ['Python for AI', 'ML models end to end', 'Project demo day'] },
  { title: 'Full-Stack Web Development', desc: 'Students build and deploy a live website or web app during the workshop.', points: ['HTML, CSS, JavaScript, React', 'Backend and databases', 'Deploy to the cloud'] },
  { title: 'Placement Readiness', desc: 'Workshops built with your Training & Placement Cell to prepare students for interviews and internships.', points: ['Resume, GitHub and LinkedIn', 'Aptitude and coding practice', 'Mock interviews'] },
  { title: 'Ideation & Startup Bootcamp', desc: 'From problem to prototype: students validate an idea and pitch it to mentors.', points: ['Design thinking', 'Prototype building', 'Pitch practice'] },
  { title: 'Faculty Development Programs', desc: 'FDPs that help faculty bring AI tools and project-based learning into the classroom.', points: ['AI in teaching', 'Curriculum projects', 'Hands-on labs'] },
];

const steps = [
  { title: 'Talk to us', desc: 'The TPO, HOD or club coordinator shares the batch, branch and preferred dates.' },
  { title: 'Custom plan', desc: 'We suggest topics, duration (1 day to 5 days) and format: online, on-campus or hybrid.' },
  { title: 'Hands-on sessions', desc: 'Our trainers run project-based sessions. Every student builds something.' },
  { title: 'Certificates & report', desc: 'Students receive participation certificates and the college receives a summary report.' },
];

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  keywords: ['AI workshop for engineering colleges', 'Generative AI workshop for students', 'TPO training partner', 'placement training for colleges Hyderabad', 'faculty development program AI', 'technical workshops for colleges India', 'Prompt Techies workshops'],
});

export default function WorkshopsPage() {
  return (
    <SeoLanding
      crumb="Workshops"
      eyebrow="For TPOs, HODs, principals & student clubs"
      h1={<>AI Workshops &amp; Bootcamps for <span className="text-[#004bff]">Colleges</span></>}
      intro={[
        'Prompt Techies runs hands-on AI, Generative AI, web development and placement-readiness workshops for engineering and degree colleges. Every session is project-based, so students leave with something they have built, not just notes.',
        'We work directly with Training & Placement Officers (TPOs), heads of department and student clubs to plan workshops around your academic calendar and placement goals.',
      ]}
      cta={{ label: 'Plan a workshop for your college', href: '/contact' }}
      cardsHeading="Workshop topics"
      cardsIntro="Choose a topic or ask us to combine several into a multi-day bootcamp."
      cards={cards}
      stepsHeading="How a campus workshop works"
      steps={steps}
      audienceHeading="Built for"
      audience={['Training & Placement Officers (TPOs)', 'Heads of Department', 'Principals and deans', 'Student technical clubs', 'IEEE, ACM and CSI chapters', 'Faculty members']}
      faqs={workshopsFaqs}
      related={[
        { title: 'Hackathons for Colleges', desc: 'Run an innovation hackathon on campus.', href: '/hackathons' },
        { title: 'Campus Chapters', desc: 'Long-term institutional partnerships.', href: '/institutions' },
        { title: 'Events', desc: 'See our recent workshops and bootcamps.', href: '/events' },
      ]}
      schemas={[
        generateWebPageSchema(TITLE, DESCRIPTION, PATH),
        generateBreadcrumbSchema([{ name: 'Home', item: '' }, { name: 'Workshops', item: PATH }]),
        generateServiceSchema('AI and Technology Workshops for Colleges', DESCRIPTION, PATH, 'Technical training and workshops', cards.map((c) => ({ name: c.title, description: c.desc })), 'Colleges, universities, TPOs and students'),
      ]}
    />
  );
}
