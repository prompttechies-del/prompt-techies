import SeoLanding from '@/components/SeoLanding';
import { buildMetadata } from '@/lib/seo';
import { generateWebPageSchema, generateBreadcrumbSchema, generateServiceSchema } from '@/data/seoData';
import { hackathonsFaqs } from '@/data/faqs';

const TITLE = 'Hackathons for Colleges & Students in India | Prompt Techies';
const DESCRIPTION =
  'End-to-end hackathons and coding challenges for colleges: problem statements, mentors, judging and the event day. Students build, pitch and get noticed.';
const PATH = '/hackathons';

const cards = [
  { title: 'Campus Hackathons', desc: 'On-campus hackathons, run end to end by our team.', points: ['Problem statements', 'Mentors and judges', 'Registration and logistics'] },
  { title: 'AI & GenAI Challenges', desc: 'Themed hackathons where teams build AI-powered solutions to real problems.', points: ['Industry-style problems', 'AI tooling support', 'Demo and pitch'] },
  { title: 'Coding Contests', desc: 'Competitive programming rounds that help students prepare for placement tests.', points: ['Online or on-campus', 'Leaderboards', 'Placement-style problems'] },
  { title: 'Fresher Hackathons', desc: 'Beginner-friendly events that introduce first-year students to building and teamwork.', points: ['Guided starter kits', 'Team formation', 'Mentor support'] },
  { title: 'Inter-College Events', desc: 'Bring teams from several colleges together for a larger innovation challenge.', points: ['Multi-college outreach', 'Sponsor coordination', 'Final showcase'] },
  { title: 'Sponsor & Partner Tracks', desc: 'Companies can sponsor tracks, set challenges and meet student talent.', points: ['Branded challenges', 'Talent discovery', 'Developer outreach'] },
];

const steps = [
  { title: 'Plan', desc: 'Agree on the theme, dates, size and format with your college.' },
  { title: 'Promote', desc: 'We help with problem statements, posters and student registrations.' },
  { title: 'Run', desc: 'Our team handles mentoring, judging and the event day.' },
  { title: 'Showcase', desc: 'Winners present, and the best ideas get follow-up support through the Startup Node.' },
];

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  keywords: ['hackathon for colleges', 'college hackathon organiser India', 'AI hackathon for students', 'hackathon in Hyderabad', 'coding contest for engineering students', 'Prompt Techies hackathon'],
});

export default function HackathonsPage() {
  return (
    <SeoLanding
      crumb="Hackathons"
      eyebrow="For colleges, students & sponsors"
      h1={<>Hackathons &amp; Coding Challenges for <span className="text-[#004bff]">Colleges</span></>}
      question="Who organises hackathons for colleges in Hyderabad?"
      answer="Prompt Techies is a Hyderabad edtech startup that plans and runs hackathons for colleges in Hyderabad and across India. It handles the theme, problem statements, mentors, judging and the event day. Formats include campus hackathons, AI challenges, coding contests, beginner-friendly fresher hackathons and inter-college events."
      intro={[
        'Prompt Techies plans and runs hackathons and coding challenges for colleges across India. We handle problem statements, mentors, judging and the event day, so your institution gets a well-run innovation event without the workload.',
        'Students get to build real prototypes, work in teams, pitch to mentors and add a strong project to their placement profile.',
      ]}
      cta={{ label: 'Host a hackathon at your college', href: '/contact' }}
      cardsHeading="Hackathon formats"
      cards={cards}
      stepsHeading="From idea to event day"
      steps={steps}
      audienceHeading="Who takes part"
      audience={['Engineering and degree colleges', 'TPOs and student clubs', 'First-year to final-year students', 'Companies and sponsors', 'Mentors and judges']}
      faqs={hackathonsFaqs}
      related={[
        { title: 'AI Workshops for Colleges', desc: 'Hands-on training before the hackathon.', href: '/workshops' },
        { title: 'Events', desc: 'Past hackathons and bootcamps.', href: '/events' },
        { title: 'Contact Us', desc: 'Plan your event with our team.', href: '/contact' },
        { title: 'How to Organise a Hackathon', desc: 'Timeline, roles, judging and a checklist.', href: '/how-to-organize-a-hackathon' },
        { title: 'Hackathon Ideas', desc: '50+ project ideas with tech stacks.', href: '/hackathon-ideas' },
        { title: 'Hackathons in Hyderabad', desc: 'Where students can find events.', href: '/hackathons-in-hyderabad' },
      ]}
      schemas={[
        generateWebPageSchema(TITLE, DESCRIPTION, PATH),
        generateBreadcrumbSchema([{ name: 'Home', item: '' }, { name: 'Hackathons', item: PATH }]),
        generateServiceSchema('Hackathon Organisation for Colleges', DESCRIPTION, PATH, 'Hackathon and event organisation', cards.map((c) => ({ name: c.title, description: c.desc })), 'Colleges, students and sponsors'),
      ]}
    />
  );
}
