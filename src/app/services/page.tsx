import SeoLanding from '@/components/SeoLanding';
import { buildMetadata } from '@/lib/seo';
import { generateWebPageSchema, generateBreadcrumbSchema, generateServiceSchema } from '@/data/seoData';
import { servicesFaqs } from '@/data/faqs';

const TITLE = 'Web Design, App Development & SEO in Hyderabad | Prompt Techies';
const DESCRIPTION =
  'Websites, web and mobile apps, SEO, digital marketing and AI chatbots for startups and businesses in Hyderabad and across India. Get a free consultation.';
const PATH = '/services';

const cards = [
  {
    title: 'Website Design & Development',
    desc: 'Business websites, landing pages and e-commerce stores that load fast, work on every phone and are built to turn visitors into enquiries.',
    points: ['Next.js, React and WordPress', 'Mobile-first, responsive design', 'Hosting, domain and SSL setup'],
  },
  {
    title: 'Web & Mobile App Development',
    desc: 'Custom web applications, Android and iOS apps, dashboards and admin panels, from first prototype to launch and maintenance.',
    points: ['MVPs for startups', 'Portals, CRMs and dashboards', 'API and payment integration'],
  },
  {
    title: 'Search Engine Optimisation (SEO)',
    desc: 'Technical, on-page and local SEO so customers find you on Google, plus structured content that AI assistants such as ChatGPT, Gemini and Perplexity can cite.',
    points: ['Technical audits and Core Web Vitals', 'Keyword research and content', 'Google Business Profile and local SEO'],
  },
  {
    title: 'Digital Marketing',
    desc: 'Social media, content and paid campaigns that build your brand and bring measurable leads.',
    points: ['Instagram, LinkedIn and YouTube', 'Google and Meta ads', 'Reels, posters and campaign creatives'],
  },
  {
    title: 'AI Chatbots & Automation',
    desc: 'AI assistants, WhatsApp and website chatbots and workflow automation that save your team hours every week.',
    points: ['Customer-support and lead-capture bots', 'Document and data automation', 'Generative AI integrations'],
  },
  {
    title: 'Branding & UI/UX Design',
    desc: 'Logos, brand kits and product interfaces designed in Figma before a single line of code is written.',
    points: ['Brand identity', 'Wireframes and prototypes', 'Design systems'],
  },
];

const steps = [
  { title: 'Free consultation', desc: 'Tell us about your business, goals and budget. We reply within 24 hours.' },
  { title: 'Proposal & plan', desc: 'You get a clear scope, timeline and quote before any work starts.' },
  { title: 'Design & build', desc: 'We design, build and share progress with you at every milestone.' },
  { title: 'Launch & grow', desc: 'We launch, track results and keep improving with SEO, marketing and support.' },
];

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  keywords: [
    'website development company in Hyderabad',
    'web design Hyderabad',
    'app development company Hyderabad',
    'SEO services Hyderabad',
    'digital marketing agency Hyderabad',
    'AI chatbot development India',
    'website for startups India',
    'Prompt Techies services',
  ],
});

export default function ServicesPage() {
  return (
    <SeoLanding
      crumb="Services"
      eyebrow="Services for businesses, startups & colleges"
      h1={<>Websites, Apps, SEO &amp; <span className="text-[#004bff]">Digital Marketing</span> That Bring You Clients</>}
      intro={[
        'Prompt Techies is a Hyderabad-based technology company. We design and build websites and apps, and we grow them with SEO and digital marketing, so that your business is easy to find and easy to choose.',
        'We work with startups, small and growing businesses, and educational institutions across India. One team handles design, development, search visibility and marketing, so nothing gets lost between agencies.',
      ]}
      cta={{ label: 'Get a free consultation', href: '/contact' }}
      cardsHeading="What we do"
      cardsIntro="Pick one service or combine them into a complete launch-and-growth package."
      cards={cards}
      stepsHeading="How we work"
      steps={steps}
      audienceHeading="Who we work with"
      audience={['Startups and founders', 'Small and medium businesses', 'Clinics, schools and coaching centres', 'Colleges and universities', 'Retail and e-commerce brands', 'Real estate and local services']}
      faqs={servicesFaqs}
      related={[
        { title: 'Case Studies', desc: 'See what we have built.', href: '/case-studies' },
        { title: 'Enterprise AI Partnerships', desc: 'Larger AI and platform partnerships.', href: '/business' },
        { title: 'Contact Us', desc: 'Start your project today.', href: '/contact' },
      ]}
      schemas={[
        generateWebPageSchema(TITLE, DESCRIPTION, PATH),
        generateBreadcrumbSchema([
          { name: 'Home', item: '' },
          { name: 'Services', item: PATH },
        ]),
        generateServiceSchema(
          'Website, App, SEO and Digital Marketing Services',
          DESCRIPTION,
          PATH,
          'Web development, app development, SEO and digital marketing',
          cards.map((c) => ({ name: c.title, description: c.desc })),
          'Businesses, startups and educational institutions',
        ),
      ]}
    />
  );
}
