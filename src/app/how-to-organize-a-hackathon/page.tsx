import GuidePage from "@/components/GuidePage";
import { buildMetadata } from '@/lib/seo';

const PATH = '/how-to-organize-a-hackathon';
const TITLE = 'How to Organise a College Hackathon: Guide & Checklist';
const DESC = 'A complete guide to organising a college hackathon: timeline, budget, sponsors, problem statements, judging criteria and a day-of checklist.';

export const metadata = buildMetadata({
  title: TITLE, description: DESC, path: PATH,
  keywords: ['how to organize a hackathon', 'how to conduct a hackathon in college', 'hackathon planning', 'hackathon checklist', 'hackathon judging criteria', 'college hackathon'],
});

export default function Page() {
  return (
    <GuidePage
      path={PATH} title={TITLE} description={DESC}
      eyebrow="Guide for colleges, clubs & student chapters"
      h1="How to Organise a" h1Accent="Hackathon"
      question="How do you organise a hackathon in college?"
      answer="To organise a college hackathon, start about 8 weeks early. Get approval and a budget, fix the date and theme, write clear problem statements, book a venue with reliable Wi-Fi and power, then open registrations 4 weeks before. Confirm mentors and judges 2 weeks before, and run the event over 24 to 36 hours."
      intro="Running a hackathon at your college is one of the best ways to build a tech culture on campus. This guide walks you through every step, from 8 weeks before the event to the final award, with a checklist you can copy."
      sections={[
        { id: 'timeline', title: 'Hackathon Planning Timeline', items: [
          { name: '8 weeks before', desc: 'Get management approval, fix the date, choose the format (24 or 36 hours, on-campus or online) and set a budget.', tag: 'Plan' },
          { name: '6 weeks before', desc: 'Finalise the theme and problem statements, book the venue, and start reaching out to sponsors and judges.', tag: 'Plan' },
          { name: '4 weeks before', desc: 'Open registrations, publish rules and prizes, and promote through clubs, WhatsApp groups and LinkedIn.', tag: 'Promote' },
          { name: '2 weeks before', desc: 'Confirm mentors and judges, run a prep workshop for beginners, and finalise food, Wi-Fi and power.', tag: 'Prepare' },
          { name: 'Event days', desc: 'Opening ceremony, team check-ins, mentor rounds every few hours, mid-point review, then final demos.', tag: 'Run' },
          { name: 'After the event', desc: 'Announce winners, share photos, issue certificates, and send a report to management and sponsors.', tag: 'Follow up' },
        ]},
        { id: 'team', title: 'Organising Team Roles', items: [
          { name: 'Event lead', desc: 'Owns the timeline, budget and final decisions.' },
          { name: 'Sponsorship lead', desc: 'Pitches companies and manages sponsor commitments.' },
          { name: 'Tech & problem statements', desc: 'Writes problem statements and handles judging setup.' },
          { name: 'Logistics', desc: 'Venue, food, Wi-Fi, power strips, accommodation and security.' },
          { name: 'Marketing', desc: 'Posters, social media, registrations and participant communication.' },
          { name: 'Volunteers', desc: 'Help desk, check-in and on-the-day support for teams.' },
        ]},
        { id: 'judging', title: 'Hackathon Judging Criteria', intro: 'Share the criteria with teams on day one so they know what to build towards. A common scoring split:', items: [
          { name: 'Problem & impact (25%)', desc: 'Is the problem real, and does the solution make a meaningful difference?' },
          { name: 'Technical execution (25%)', desc: 'Does it work? How well is it built?' },
          { name: 'Innovation (20%)', desc: 'Is the approach new or clever?' },
          { name: 'Demo & presentation (20%)', desc: 'Can the team explain and show it clearly in a few minutes?' },
          { name: 'Feasibility (10%)', desc: 'Could this realistically be built and used beyond the hackathon?' },
        ]},
        { id: 'checklist', title: 'Day-of Hackathon Checklist', steps: [
          'Wi-Fi tested for full participant load, with a backup connection.',
          'Enough power strips for every team table.',
          'Registration desk with ID check and team list.',
          'Problem statements printed and shared online.',
          'Mentor schedule posted where teams can see it.',
          'Meals, snacks and water planned for every shift, including overnight.',
          'Judging sheets ready and submission deadline announced.',
          'First aid and emergency contacts on hand.',
          'Photographer for social media and sponsor reports.',
          'Certificates and prizes ready before the closing ceremony.',
        ]},
        { id: 'sponsors', title: 'How to Get Sponsors', steps: [
          'Make a one-page sponsor deck: expected participants, colleges, audience and what sponsors get.',
          'Offer clear tiers: title sponsor, track sponsor, prize sponsor and in-kind (cloud credits, swag, food).',
          'Approach companies that hire freshers or sell to developers; they value access to student talent.',
          'Ask alumni working at tech companies for introductions.',
          'Deliver afterwards: logo placement, resumes of interested participants and a short results report.',
        ]},
      ]}
      faqs={[
        { q: 'How much does it cost to organise a college hackathon?', a: 'Costs depend on duration, participant count, food and prizes. Food, prizes and swag are usually the biggest items, and sponsors often cover most of it.' },
        { q: 'How long should a hackathon be?', a: 'For college hackathons, 24 to 36 hours works best. It is long enough to build a working prototype but short enough to keep energy high. Beginner-friendly events can run in 8–12 hours.' },
        { q: 'How many students should be in a hackathon team?', a: 'Teams of 2–4 work well. Larger teams struggle to coordinate in a short timeframe.' },
        { q: 'What theme should a college hackathon have?', a: 'Popular themes include generative AI, healthcare, sustainability, smart cities, education and fintech. A clear theme with specific problem statements gives better projects than an open theme.' },
        { q: 'Can Prompt Techies organise a hackathon for our college?', a: 'Yes. Prompt Techies plans and runs AI hackathons for colleges, including problem statements, mentors, judging and the event day. Contact us to plan yours.' },
      ]}
      cta={{ title: 'Want us to run it for you?', text: 'Prompt Techies plans and runs AI hackathons end to end: problem statements, mentors, judging and the event day, so your team can focus on the students.' }}
      related={[
        { href: '/hackathons', label: 'Our hackathons' },
        { href: '/hackathon-ideas', label: '50+ hackathon ideas' },
        { href: '/hackathons-in-hyderabad', label: 'Hackathons in Hyderabad' },
        { href: '/smart-india-hackathon-preparation', label: 'Smart India Hackathon preparation' },
      ]}
    />
  );
}
