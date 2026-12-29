import GuidePage from "@/components/GuidePage";
import { buildMetadata } from '@/lib/seo';

const PATH = '/smart-india-hackathon-preparation';
const TITLE = 'Smart India Hackathon Preparation: Rules, PPT & Plan';
const DESC = 'How to prepare for Smart India Hackathon: team rules, college SPOC and internal hackathon, choosing a problem statement, the 6-slide idea PPT and finale prep.';

export const metadata = buildMetadata({
  title: TITLE, description: DESC, path: PATH,
  keywords: ['Smart India Hackathon preparation', 'how to prepare for Smart India Hackathon', 'SIH team rules', 'SIH idea PPT format', 'SIH internal hackathon', 'SIH SPOC'],
});

export default function Page() {
  return (
    <GuidePage
      path={PATH} title={TITLE} description={DESC}
      published="2026-12-29" updated="2026-12-29"
      eyebrow="For student teams & college SPOCs · Based on the SIH 2026 guidelines"
      h1="Smart India Hackathon" h1Accent="Preparation Guide"
      question="How do I prepare for Smart India Hackathon?"
      answer="To prepare for Smart India Hackathon, form a team of 6 from your own college with at least one female member, and ask who your college SPOC is. Practise on past problem statements, win a place through your college’s internal hackathon, then submit a clear idea PPT of up to 6 slides. Build a working prototype before the finale."
      intro="Smart India Hackathon (SIH) is a national student hackathon run by the Ministry of Education’s Innovation Cell and AICTE. Most teams lose time on the process, not the code. This guide explains the rules and how to prepare for each stage. It uses the official SIH 2026 guidelines; rules and dates can change each year, so always confirm them on sih.gov.in. Prompt Techies is not affiliated with SIH."
      sections={[
        { id: 'rules', title: 'Smart India Hackathon Rules to Know First', intro: 'These points come from the official SIH 2026 guidelines and FAQs.', items: [
          { name: 'Team of 6 students', desc: 'The team leader counts as one of the 6. At least one team member must be female.', tag: 'Team' },
          { name: 'Same college only', desc: 'Inter-college teams are not allowed, but members can come from different branches of the same college.', tag: 'Team' },
          { name: 'Regular courses only', desc: 'The SIH FAQ says participants must be enrolled in a regular course. PhD students can take part if they qualify through the internal hackathon.', tag: 'Eligibility' },
          { name: 'No direct registration', desc: 'Students cannot register themselves. The college SPOC (Single Point of Contact), a senior faculty member, nominates teams.', tag: 'Process' },
          { name: 'Limited nominations', desc: 'In 2026 an institute could nominate up to 50 teams (45 shortlisted and 5 waitlisted), and a university up to 100.', tag: 'Process' },
          { name: 'Two problem statements at most', desc: 'A team can submit ideas for a maximum of 2 problem statements.', tag: 'Ideas' },
          { name: '500 ideas per problem statement', desc: 'In 2026 a problem statement closed once it had received 500 ideas, so popular ones could close before the deadline.', tag: 'Ideas' },
          { name: 'Up to 2 mentors', desc: 'Shortlisted teams may add up to 2 mentors from industry or academia, with 5 years of relevant experience. Mentors are optional.', tag: 'Finale' },
        ]},
        { id: 'stages', title: 'How SIH Works, Stage by Stage', items: [
          { name: '1. SPOC registration', desc: 'Your college registers a SPOC on the SIH portal. In 2026 this opened in July.', tag: 'College' },
          { name: '2. Internal hackathon', desc: 'Every participating college must run one. It does not need official SIH problem statements, so it can happen before they are released.', tag: 'College' },
          { name: '3. Nomination', desc: 'The SPOC nominates the top teams and uploads an authorisation letter on college letterhead. Details cannot be changed once entered.', tag: 'College' },
          { name: '4. Idea submission', desc: 'The team leader logs in, picks a problem statement and submits the idea title, description and PDF. The SIH 2026 guidelines gave 30 September 2026 as the last date.', tag: 'Team' },
          { name: '5. Evaluation', desc: 'Experts review the ideas. The guidelines say 4–5 teams per problem statement may be selected for the finale.', tag: 'Review' },
          { name: '6. Grand finale', desc: 'Held in person at nodal centres across India, where teams build and present a working prototype. The 2026 finale was proposed for December.', tag: 'Finale' },
        ]},
        { id: 'plan', title: 'A Preparation Plan for Your Team', intro: 'A suggested order of work. Start a few months before your college’s internal hackathon if you can.', steps: [
          'Find your college SPOC and ask for the internal hackathon date. If there is no SPOC, take the official guidelines to your HOD early.',
          'Build a balanced team: programmers, someone for design, someone for research and one confident presenter. For hardware problems, add mechanical or electronics students.',
          'Read past problem statements on sih.gov.in and note the themes that suit your team’s skills.',
          'Practise once: pick an old problem statement and go from idea to working demo in a weekend.',
          'Prepare reusable basics such as login, a dashboard, a database and deployment, so you can spend your time on the problem itself.',
          'When new problem statements are released, shortlist 5, research each for a day, then commit to one or two.',
          'Talk to at least three people who face the problem. Real user detail makes an idea stand out.',
          'Submit early. Do not wait for the last day, because a problem statement can fill up.',
        ]},
        { id: 'choose', title: 'How to Choose an SIH Problem Statement', items: [
          { name: 'Can you demo it?', desc: 'Pick a problem where the main feature can be shown working in a few minutes, even if the full system is large.' },
          { name: 'Can you get the data?', desc: 'Check for public datasets, open APIs or data you can collect yourself before you commit.' },
          { name: 'Do you understand the user?', desc: 'Know who will use it, such as a farmer, a nurse or a district officer, and what they do today without your solution.' },
          { name: 'How crowded is it?', desc: 'The portal shows how many ideas each problem statement has received. A less crowded one that fits your skills can be a better choice.' },
        ]},
        { id: 'ppt', title: 'SIH Idea PPT: What Goes on Each of the 6 Slides', intro: 'The SIH 2026 template allows a maximum of 6 slides including the title, and must be uploaded as a PDF. Download the current template from sih.gov.in, because you cannot use your own.', items: [
          { name: 'Slide 1: Title', desc: 'Problem statement ID and title, theme, category (software or hardware), team ID and registered team name.' },
          { name: 'Slide 2: Proposed solution', desc: 'What you will build, how it solves the problem, and what is new about it.' },
          { name: 'Slide 3: Technical approach', desc: 'Languages, frameworks and hardware, plus a flow chart or prototype image showing how it works.' },
          { name: 'Slide 4: Feasibility and viability', desc: 'Whether it can be done, the main risks, and how you will handle them.' },
          { name: 'Slide 5: Impact and benefits', desc: 'Who benefits and how: social, economic or environmental.' },
          { name: 'Slide 6: Research and references', desc: 'Links to the papers, datasets and reports you used.' },
        ]},
        { id: 'evaluation', title: 'What SIH Evaluators Look For', intro: 'The guidelines list these criteria. Check your PPT against each one before you submit.', steps: [
          'Novelty: name the existing solutions and say exactly what yours does differently.',
          'Complexity: show real technical depth, not just a form and a dashboard.',
          'Clarity and detail in the prescribed format: use points, diagrams and pictures instead of paragraphs.',
          'Feasibility, practicability and sustainability: explain cost, upkeep and who would run it.',
          'Scale of impact: use a sourced number for how many people have the problem.',
          'User experience: include one screen or sketch from the user’s point of view.',
          'Potential for future work: describe the next step after the hackathon.',
        ]},
        { id: 'finale', title: 'Grand Finale Checklist', steps: [
          'Carry each member’s college photo ID and a copy of the consent letter; both are mandatory.',
          'Keep the core feature working offline or on a local machine in case the network is slow.',
          'Push code to a shared repository often, and keep a recorded backup of your demo.',
          'Agree who builds, who tests and who presents before you travel.',
          'After every mentoring or review round, write down the feedback and show what you changed.',
          'Rehearse a short demo that starts with the user’s problem, not the technology.',
          'Keep travel bills. In 2026, reimbursement was capped at ₹3,000 per person for the round trip, against actual bills.',
        ]},
      ]}
      faqs={[
        { q: 'How many members are allowed in a Smart India Hackathon team?', a: 'Exactly 6 students including the team leader, all from the same college, with at least one female member. Shortlisted teams can also add up to 2 mentors.' },
        { q: 'Can I register for Smart India Hackathon without my college?', a: 'No. Students cannot register directly. Your college SPOC must nominate your team after an internal hackathon.' },
        { q: 'Can first-year students take part in SIH?', a: 'The SIH 2026 guidelines do not set a minimum year. You need to be enrolled in a regular course and be selected through your college’s internal hackathon.' },
        { q: 'What is the prize money in Smart India Hackathon?', a: 'The SIH 2026 guidelines list ₹1,50,000 per problem statement for the winning team. The organisation that set the problem can decide not to name a winner if no solution meets its expectations.' },
        { q: 'Can we submit an old project to SIH?', a: 'No. The guidelines say ideas must be new and must not have been presented at any previous event or programme.' },
        { q: 'Can Prompt Techies help our college run a hackathon?', a: 'Yes. Prompt Techies plans and runs hackathons for colleges, including problem statements, mentors, judging and the event day. We are not affiliated with SIH, and your college SPOC still handles SIH nominations.' },
      ]}
      cta={{ title: 'Planning a hackathon at your college?', text: 'Prompt Techies plans and runs AI hackathons for colleges: problem statements, mentors, judging and the event day.' }}
      related={[
        { href: '/hackathon-ideas', label: '50+ hackathon ideas' },
        { href: '/how-to-organize-a-hackathon', label: 'How to organise a hackathon' },
        { href: '/hackathons-in-hyderabad', label: 'Hackathons in Hyderabad' },
        { href: '/prompt-engineering-for-beginners', label: 'Prompt engineering for beginners' },
      ]}
    />
  );
}
