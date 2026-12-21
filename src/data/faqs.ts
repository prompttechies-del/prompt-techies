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
    q: 'What services does Prompt Techies offer?',
    a: 'Prompt Techies offers website design and development, web and mobile app development, search engine optimisation (SEO), digital marketing, AI chatbots and automation, and branding and UI/UX design for businesses, startups and colleges.',
  },
  {
    q: 'Where is Prompt Techies located, and do you work with clients outside Hyderabad?',
    a: `Our office is in ${SITE.address.city}, ${SITE.address.region}. We work with clients across India, and most projects run fully online with regular video calls.`,
  },
  {
    q: 'How much does a website or app cost?',
    a: 'It depends on the number of pages, features and integrations. After a free consultation we send a fixed quote and timeline, so you know the cost before any work starts.',
  },
  {
    q: 'How long does it take to build a website?',
    a: 'A business website or landing page usually takes 1 to 3 weeks. Web apps, mobile apps and e-commerce stores take longer; we share a milestone plan in the proposal.',
  },
  {
    q: 'Can you help my business show up on Google and in AI search tools like ChatGPT?',
    a: 'Yes. Our SEO service covers technical SEO, page speed, keyword-focused content, structured data and Google Business Profile, which helps you rank on Google and makes your business easier for AI assistants such as ChatGPT, Gemini and Perplexity to find and cite.',
  },
  {
    q: 'Do you provide support after launch?',
    a: 'Yes. We offer maintenance, updates, hosting support, and ongoing SEO and marketing so your website keeps improving after launch.',
  },
  {
    q: 'How do I start a project with Prompt Techies?',
    a: `Send us a message through the Contact page, email ${SITE.email} or call ${SITE.phone}. We reply ${SITE.responseTime} to book a free consultation.`,
  },
];

export const workshopsFaqs: FaqItem[] = [
  {
    q: 'Which colleges can book a Prompt Techies workshop?',
    a: 'Any engineering, degree, polytechnic or management college in India can book a workshop. We regularly work with Training & Placement Officers, heads of department and student clubs.',
  },
  {
    q: 'What topics do your college workshops cover?',
    a: 'Generative AI and prompt engineering, AI and machine learning foundations, full-stack web development, placement readiness, ideation and startup building, and faculty development programs. Topics can be combined into a multi-day bootcamp.',
  },
  {
    q: 'How long is a workshop, and is it online or on campus?',
    a: 'Workshops run from a single day to a five-day bootcamp. We run them on campus, online or in a hybrid format, depending on what suits your college.',
  },
  {
    q: 'Do students get certificates?',
    a: 'Yes. Participants receive certificates of participation, and the college receives a short summary of the sessions and student projects.',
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
    a: 'Most campus hackathons run for 24 or 36 hours. Coding contests and shorter challenges can be completed in a few hours.',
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
