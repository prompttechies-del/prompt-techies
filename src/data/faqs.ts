import { SITE } from '@/lib/site';

export type FaqItem = { q: string; a: string };

export const generalFaqs: FaqItem[] = [
  {
    q: 'What is Prompt Techies?',
    a: 'Prompt Techies is a student-focused technology and innovation ecosystem based in Hyderabad. We run AI workshops, hackathons, bootcamps, mentorship and startup-building programs that help students move from learning to building real products.',
  },
  {
    q: 'Who can join Prompt Techies programs?',
    a: 'Our programs are designed for students, early-stage builders, developers and founders. You do not need to be from a specific college or branch. If you want to learn, build and collaborate, you can get started through our registration form.',
  },
  {
    q: 'How do I register or get started?',
    a: 'Use the Get Started button on the site, or contact us directly. For events, follow our Instagram page, where announcements are posted first.',
  },
  {
    q: 'Can my college or institution partner with Prompt Techies?',
    a: 'Yes. We work with universities and institutions to bring hackathons, AI workshops, bootcamps and innovation programs to campus. Visit the Campus Chapters page or contact us and we will get in touch.',
  },
  {
    q: 'Can companies sponsor or partner on events and hackathons?',
    a: 'Yes. Companies can co-create hackathons, workshops and developer programs, or reach our student and developer community through campaigns. See the Enterprise AI Partnerships page or send us a message.',
  },
  {
    q: 'What is PROMPTTECHIES PRIVATE LIMITED?',
    a: 'Prompt Techies is operated by PROMPTTECHIES PRIVATE LIMITED, the registered company headquartered in Hyderabad, Telangana. It is registered as an MSME.',
  },
  {
    q: 'Where are you located?',
    a: `Our head office is in ${SITE.address.city}, ${SITE.address.region} (${SITE.address.postalCode}). The full address and a map are on the Contact page.`,
  },
  {
    q: 'How quickly will you reply to my enquiry?',
    a: `We aim to respond ${SITE.responseTime}. You can also call us on ${SITE.phone} or email ${SITE.email}.`,
  },
];

export const programsFaqs: FaqItem[] = [
  generalFaqs[0],
  {
    q: 'What does the startup roadmap cover?',
    a: 'The roadmap takes you through five stages: Discover (find a problem worth solving), Validate (prove the idea), Build (develop a working product), Launch (reach real users) and Scale (build the company).',
  },
  {
    q: 'Do I need a startup idea to join?',
    a: 'No. You can join to learn emerging technologies, take part in hackathons, or find a team. If you already have an idea, our mentors help you validate it and plan the next steps.',
  },
  generalFaqs[2],
  generalFaqs[7],
];

export const eventsFaqs: FaqItem[] = [
  {
    q: 'What kinds of events do you run?',
    a: 'Innovation summits, technical hackathons, AI and technology bootcamps, workshops and career-readiness programs.',
  },
  generalFaqs[2],
  {
    q: 'Can you host an event at our campus?',
    a: 'Yes. Use the Host an Event button or contact us with your institution, expected audience and preferred format, and our team will follow up.',
  },
  generalFaqs[4],
  generalFaqs[7],
];

export const institutionsFaqs: FaqItem[] = [
  generalFaqs[3],
  {
    q: 'What can a campus chapter include?',
    a: 'AI and emerging-technology programs, technical bootcamps, innovation hackathons, coding challenges, internship pathways and ideation or startup bootcamps.',
  },
  {
    q: 'How do we start a conversation?',
    a: 'Send us a message from the Contact page or through Instagram. Tell us about your institution and what you would like to build with your students.',
  },
  generalFaqs[7],
];

export const businessFaqs: FaqItem[] = [
  generalFaqs[4],
  {
    q: 'What partnership formats are available?',
    a: 'Sponsored AI hackathons, product workshops and bootcamps, developer evangelism and API adoption programs, university outreach, community branding campaigns, and hiring or internship programs.',
  },
  {
    q: 'Can we hire or intern students from your community?',
    a: 'Yes. We support project-based talent discovery, internship and hiring programs so companies can meet builders who have demonstrated their skills.',
  },
  generalFaqs[7],
];

export const servicesFaqs: FaqItem[] = [
  {
    q: 'What does Prompt Techies offer students?',
    a: 'Prompt Techies runs technical hackathons, AI and technology bootcamps, the Prompt Techies Innovation Summit, career-readiness programs, campus chapters and the Startup Node venture-building program.',
  },
  {
    q: 'Is Prompt Techies an edtech startup?',
    a: 'Yes. Prompt Techies is an edtech startup based in Hyderabad, building a student innovation ecosystem where students learn emerging technologies by building real projects.',
  },
  {
    q: 'Who can join Prompt Techies programs?',
    a: 'Students, early-stage builders, developers and founders. You do not need to be from a specific college or branch. If you want to learn, build and collaborate, you can get started through our registration form.',
  },
  {
    q: 'Is Prompt Techies a course or certificate platform?',
    a: 'No. Our philosophy goes beyond earning certificates. We focus on real projects, strong portfolios and real experience through hackathons, bootcamps, mentorship and startup building.',
  },
  {
    q: 'How do I get started?',
    a: `Use the Get Started button, follow our Instagram page for event announcements, or contact us at ${SITE.email} or ${SITE.phone}.`,
  },
];

export const workshopsFaqs: FaqItem[] = [
  {
    q: 'Which colleges can book a Prompt Techies workshop?',
    a: 'Any engineering, degree, polytechnic or management college in India can book a workshop. We regularly work with Training & Placement Officers, heads of department and student clubs.',
  },
  {
    q: 'What topics do your college workshops cover?',
    a: 'AI and emerging-tech programs, technical bootcamps, innovation hackathons, coding challenges, career readiness, and ideation and startup bootcamps. Topics can be combined into a longer bootcamp.',
  },
  {
    q: 'How long is a workshop?',
    a: 'Duration and format depend on the program and your academic calendar. We plan this with your college before the workshop.',
  },
  {
    q: 'How does a TPO book a workshop?',
    a: `Contact us through the Contact page, email ${SITE.email} or call ${SITE.phone} with the batch size, branches and preferred dates. We reply ${SITE.responseTime} with a plan.`,
  },
];

export const hackathonsFaqs: FaqItem[] = [
  {
    q: 'Can Prompt Techies organise a hackathon at our college?',
    a: 'Yes. We plan and run campus hackathons end to end, including the theme, problem statements, mentors, judging and the event day.',
  },
  {
    q: 'Who can take part in a Prompt Techies hackathon?',
    a: 'Students from any year and branch can take part. We also run beginner-friendly fresher hackathons for first-year students.',
  },
  {
    q: 'How long does a hackathon last?',
    a: 'It depends on the event. We plan the format and duration with each college, from short coding challenges to longer build-and-pitch hackathons.',
  },
  {
    q: 'Can companies sponsor a hackathon?',
    a: 'Yes. Companies can sponsor tracks, set challenges and meet student talent. See the Enterprise AI Partnerships page or contact us.',
  },
  {
    q: 'How do I find upcoming hackathons?',
    a: 'Upcoming events are listed on the Events page and announced first on the Prompt Techies Instagram page.',
  },
];
