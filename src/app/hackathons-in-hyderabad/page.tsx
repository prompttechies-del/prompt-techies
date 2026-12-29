import GuidePage from "@/components/GuidePage";
import { buildMetadata } from '@/lib/seo';

const PATH = '/hackathons-in-hyderabad';
const TITLE = 'Hackathons in Hyderabad 2027: Where to Find Them';
const DESC = 'How to find hackathons in Hyderabad for students and developers: platforms, tech hubs, college events and AI hackathons. Tips to get selected and win.';

export const metadata = buildMetadata({
  title: TITLE, description: DESC, path: PATH,
  keywords: ['hackathons in Hyderabad', 'Hyderabad hackathon 2027', 'tech events Hyderabad', 'AI hackathon Hyderabad', 'student hackathons Telangana', 'coding events Hyderabad'],
});

export default function Page() {
  return (
    <GuidePage
      path={PATH} title={TITLE} description={DESC}
      eyebrow="Hyderabad · Telangana · Updated for 2027"
      h1="Hackathons in" h1Accent="Hyderabad"
      question="How do I find hackathons in Hyderabad?"
      answer="To find hackathons in Hyderabad, check listing platforms such as Devfolio, Unstop and HackerEarth, follow startup hubs like T-Hub, and watch engineering college tech fests and student clubs on Instagram and LinkedIn. National events such as Smart India Hackathon also run college-level rounds that Hyderabad students can enter."
      intro="Hyderabad is one of India's biggest tech cities, with startup hubs, global tech offices and hundreds of engineering colleges. Here's where students and developers can find hackathons and tech events in the city, and how to stand out when you join."
      sections={[
        { id: 'where', title: 'Where to Find Hackathons in Hyderabad', items: [
          { name: 'Hackathon platforms', desc: 'Devfolio, Unstop, MLH and HackerEarth list hackathons across India. Filter by Hyderabad or online to find events you can join.' },
          { name: 'Startup and innovation hubs', desc: 'Hyderabad\'s startup ecosystem, including T-Hub and other incubators, regularly hosts innovation challenges and demo days.' },
          { name: 'Engineering college fests', desc: 'Many Hyderabad engineering colleges run hackathons during their tech fests. Follow college clubs and student chapters on Instagram and LinkedIn.' },
          { name: 'National hackathons', desc: 'Government-backed events such as Smart India Hackathon run college rounds before national finals.' },
          { name: 'Company hackathons', desc: 'Tech companies with Hyderabad offices run hiring hackathons and coding challenges. Watch their careers pages.' },
          { name: 'Prompt Techies events', desc: 'We run AI hackathons and bootcamps with colleges in Hyderabad and across India. See our events page for past hackathons and bootcamps.' },
        ]},
        { id: 'types', title: 'Types of Hackathons You Can Join', items: [
          { name: 'AI & generative AI hackathons', desc: 'Build with LLMs, agents and computer vision. The fastest-growing category.', tag: 'Trending' },
          { name: 'Social impact hackathons', desc: 'Healthcare, agriculture, education and civic problems.' },
          { name: 'Hiring hackathons', desc: 'Run by companies to spot talent; top performers can get interview fast-tracks.' },
          { name: 'Beginner-friendly hackathons', desc: 'Shorter events with workshops, ideal for first and second year students.', tag: 'Beginner' },
        ]},
        { id: 'selected', title: 'How to Get Selected and Win', steps: [
          'Build a GitHub profile with 2–3 finished projects; organisers check it when shortlisting.',
          'Write a specific idea in your application: name the user, the problem and the demo.',
          'Form a balanced team: frontend, backend, AI or data, and a strong presenter.',
          'Read the judging criteria first and plan your demo around them.',
          'Prepare your stack and boilerplate before the event so you build features, not setup.',
          'Network with mentors and judges; many internships start at hackathons.',
        ]},
      ]}
      faqs={[
        { q: 'How do I find hackathons in Hyderabad?', a: 'Check Devfolio, Unstop, MLH and HackerEarth, follow Hyderabad startup hubs and college tech clubs, and watch for national events like Smart India Hackathon.' },
        { q: 'Are there hackathons for beginners in Hyderabad?', a: 'Yes. Many college and community hackathons welcome first-time participants and include workshops. Look for events labelled beginner-friendly.' },
        { q: 'Do I need to know AI to join a hackathon?', a: 'No. Many hackathons accept web, mobile and hardware projects. AI skills are a big advantage though, and you can start with our list of hackathon ideas.' },
        { q: 'Can my college host a hackathon with Prompt Techies?', a: 'Yes. Prompt Techies is based in Hyderabad and runs AI hackathons and bootcamps for colleges across Telangana and India.' },
      ]}
      cta={{ title: 'Host a hackathon at your Hyderabad college', text: 'Prompt Techies is a Hyderabad-based team that runs AI hackathons and bootcamps for colleges. We handle the planning so you can focus on your students.' }}
      related={[
        { href: '/events', label: 'Our events' },
        { href: '/hackathon-ideas', label: '50+ hackathon ideas' },
        { href: '/how-to-organize-a-hackathon', label: 'How to organise a hackathon' },
        { href: '/smart-india-hackathon-preparation', label: 'Smart India Hackathon preparation' },
      ]}
    />
  );
}
