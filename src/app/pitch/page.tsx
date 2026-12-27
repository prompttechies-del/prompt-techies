import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import Footer from '@/components/Footer';
import { buildMetadata } from '@/lib/seo';
import { MEMBERS } from '@/data/team';
import { SITE } from '@/lib/site';
import { generateWebPageSchema, generateBreadcrumbSchema } from '@/data/seoData';

const TITLE = 'Pitch Deck | Prompt Techies Proof-of-Build';
const DESCRIPTION =
  'Prompt Techies is building Proof-of-Build: verified, machine-checked proof of what a student or early-stage team built and how well it works.';

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: '/pitch' });

function Slide({
  n,
  kicker,
  title,
  children,
  alt,
}: {
  n: number;
  kicker: string;
  title: React.ReactNode;
  children: React.ReactNode;
  alt?: boolean;
}) {
  return (
    <section
      id={`slide-${n}`}
      aria-labelledby={`slide-${n}-title`}
      className={`relative min-h-screen flex items-center px-6 py-24 border-b border-white/5 ${alt ? 'bg-black/20' : 'bg-transparent'}`}
    >
      <div className="w-full max-w-[1200px] mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#004bff] bg-[#004bff]/5 border border-[#004bff]/20 px-4 py-2 rounded-full">
            {String(n).padStart(2, '0')} / 07
          </span>
          <span className="text-[11px] font-bold uppercase tracking-widest text-white/50">{kicker}</span>
        </div>
        <h2 id={`slide-${n}-title`} className="text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight mb-10 max-w-4xl">
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="p-8 bg-[#121212]/70 backdrop-blur-md border border-white/5 rounded-[32px] hover:border-[#004bff]/30 transition-colors">
      <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
      <div className="text-base text-gray-400 leading-relaxed">{children}</div>
    </div>
  );
}

const PIPELINE = [
  { step: 'Define', text: 'The team records the user problem and measurable success criteria.' },
  { step: 'Build', text: 'Work starts from a tested starter repository: chatbot, RAG search, document automation or vision.' },
  { step: 'Evaluate', text: 'The engine runs the project against a hidden test set and measures what actually works.' },
  { step: 'Verify', text: 'The project receives a Proof-of-Build record with a score and a public verification link.' },
  { step: 'Deploy', text: 'Ready deployment templates take the prototype to real users for a pilot.' },
];

const METRICS = [
  { label: 'Task success rate', value: '86%' },
  { label: 'Failure cases found', value: '7' },
  { label: 'Median response time', value: '1.4 s' },
  { label: 'Cost per request', value: '₹0.18' },
];

export default function PitchPage() {
  const webpageSchema = generateWebPageSchema(TITLE, DESCRIPTION, '/pitch');
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', item: '' },
    { name: 'Pitch Deck', item: '/pitch' },
  ]);

  return (
    <main id="main" className="relative flex-1 bg-black">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webpageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      {/* Same background as the site footer, fixed behind every slide */}
      <div aria-hidden="true" className="fixed inset-0 z-0 pointer-events-none bg-black bg-cover bg-center" style={{ backgroundImage: "url('/featured_bg.webp')" }}>
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="/featured_bg.webp"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_115001_bcdaa3b4-03de-47e7-ad63-ae3e392c32d4.mp4"
          className="absolute inset-0 w-full h-full object-cover motion-reduce:hidden"
        />
        <div className="absolute inset-0 bg-black/65" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.04)_0%,transparent_60%)]" />
      </div>

      <div className="relative z-10">
      {/* Slide 1: company and target customers */}
      <section
        id="slide-1"
        aria-labelledby="slide-1-title"
        className="relative min-h-screen flex items-center px-6 pt-32 pb-24 border-b border-white/5"
      >
        <Breadcrumbs items={[{ name: 'Pitch Deck' }]} />
        <div className="w-full max-w-[1200px] mx-auto">
          <div className="flex items-center gap-4 mb-6">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#004bff] bg-[#004bff]/5 border border-[#004bff]/20 px-4 py-2 rounded-full">
              01 / 07
            </span>
            <span className="text-[11px] font-bold uppercase tracking-widest text-white/50">Company</span>
          </div>
          <h1 id="slide-1-title" className="text-4xl lg:text-7xl font-bold text-white tracking-tight leading-tight mb-6 max-w-5xl">
            <span className="bg-gradient-to-r from-[#00c8ff] to-[#004bff] bg-clip-text text-transparent">Proof-of-Build.</span>{' '}
            Verified proof of what was built, and how well it works.
          </h1>
          <p className="text-base lg:text-xl text-gray-400 max-w-3xl leading-relaxed mb-12">
            Prompt Techies Private Limited is a Hyderabad deep-tech startup. We are building a platform that runs every student
            and early-stage software project against hidden tests and issues a verifiable record of what works.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card title="Colleges & universities">Verified innovation outcomes for students and accreditation reports.</Card>
            <Card title="Recruiters">A hiring signal based on working software, not certificates.</Card>
            <Card title="AI & API companies">Measured developer adoption of their tools, not just sign-ups.</Card>
          </div>
          <a href="#slide-2" className="inline-block mt-12 text-sm text-white/60 hover:text-white transition-colors">
            Scroll through the deck ↓
          </a>
        </div>
      </section>

      {/* Slide 2: the problem */}
      <Slide n={2} kicker="The problem" title="Lakhs of student projects are built every year. Almost none can be verified.">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card title="Certificates prove attendance">They show someone attended a workshop, not that they can build working software.</Card>
          <Card title="Projects are easy to copy">Reports and GitHub links can be copied, and AI tools make copying easier still.</Card>
          <Card title="Recruiters ignore project work">With no way to check it, hiring falls back on tests and college names.</Card>
          <Card title="Institutions can’t show outcomes">Colleges and sponsors can’t prove which programs produced real, working products.</Card>
        </div>
      </Slide>

      {/* Slide 3: workflow and reusable components */}
      <Slide n={3} kicker="How it works" title="One pipeline from idea to verified, deployed product." alt>
        <ol className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {PIPELINE.map((p, i) => (
            <li key={p.step} className="p-6 bg-black/60 backdrop-blur-md border border-white/5 rounded-[24px]">
              <div className="w-10 h-10 bg-[#004bff]/10 rounded-xl flex items-center justify-center mb-4 text-[#004bff] font-bold">
                {i + 1}
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{p.step}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{p.text}</p>
            </li>
          ))}
        </ol>
        <p className="text-base text-gray-400 mt-8 max-w-3xl">
          Mentors review every stage gate, so each team gets both automated and expert feedback. Every cohort adds tests and
          tested components to the shared library.
        </p>
      </Slide>

      {/* Slide 4: demo */}
      <Slide n={4} kicker="Demo" title="What a Proof-of-Build record looks like.">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="p-8 bg-[#121212]/70 backdrop-blur-md border border-[#004bff]/30 rounded-[32px] shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[#00c8ff]">Proof-of-Build record</span>
              <span className="text-xs text-white/50">Sample</span>
            </div>
            <h3 className="text-2xl font-bold text-white mb-1">Campus Helpdesk Assistant</h3>
            <p className="text-sm text-gray-400 mb-6">RAG chatbot · 3-member team · evaluated on 120 hidden test cases</p>
            <dl className="grid grid-cols-2 gap-4 mb-6">
              {METRICS.map((m) => (
                <div key={m.label} className="p-4 bg-black/60 rounded-2xl border border-white/5">
                  <dt className="text-xs text-white/50 mb-1">{m.label}</dt>
                  <dd className="text-2xl font-bold text-white">{m.value}</dd>
                </div>
              ))}
            </dl>
            <p className="text-sm text-gray-400">Contribution from commit history: 42% · 35% · 23%</p>
          </div>
          <div className="text-base text-gray-400 leading-relaxed space-y-4">
            <p>
              Every record shows whether the project works, how well it performs, what it costs to run and who built what.
              Each record has its own verification link.
            </p>
            <p className="text-sm text-white/50">
              The record above is an illustrative sample of the format. The figures are examples, not results from a real project.
            </p>
          </div>
        </div>
      </Slide>

      {/* Slide 5: what improves */}
      <Slide n={5} kicker="Why it’s different" title="We verify working software, not attendance." alt>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card title="Runs the code itself">The engine executes each project. No certificate or course platform does this.</Card>
          <Card title="Hidden tests resist copying">Tests stay private, so copied or AI-generated projects that don’t work still fail.</Card>
          <Card title="One record, three buyers">A portfolio for students, accreditation evidence for colleges, a hiring signal for recruiters.</Card>
          <Card title="Gets stronger every cohort">Each cohort adds tests and components, so the library grows and is harder to copy.</Card>
        </div>
        <p className="text-base text-gray-400 mt-8">
          <span className="text-white font-semibold">What we measure:</span> projects verified, task success rate, tests passed and
          pilots deployed per cohort.
        </p>
      </Slide>

      {/* Slide 6: revenue */}
      <Slide n={6} kicker="Business model" title="Four revenue lines on one core engine.">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card title="Colleges & universities">Annual subscription for the innovation dashboard and accreditation-ready reports.</Card>
          <Card title="Recruiters">Paid access to search candidates by verified skill and project score.</Card>
          <Card title="AI & API companies">Sponsored challenges and verified developer adoption of their tools.</Card>
          <Card title="Startups & SMEs">Project fees for AI prototyping, integration and deployment on the same platform.</Card>
        </div>
        <p className="text-base text-gray-400 mt-8 max-w-3xl">
          <span className="text-white font-semibold">Rollout:</span> start with partner colleges in Hyderabad and across Telangana,
          then expand to more institutions and hiring partners as the test library grows.
        </p>
      </Slide>

      {/* Slide 7: team and links */}
      <Slide n={7} kicker="Team & links" title="The team building Proof-of-Build." alt>
        <ul className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-12">
          {MEMBERS.slice(0, 5).map((m) => (
            <li key={m.name} className="p-5 bg-black/60 backdrop-blur-md border border-white/5 rounded-[24px]">
              <p className="text-base font-bold text-white">{m.name}</p>
              <p className="text-xs text-gray-400 mt-1">{m.position}</p>
            </li>
          ))}
        </ul>
        <h3 className="text-xl font-bold text-white mb-4">Programs we run today</h3>
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          <li>
            <Link href="/hackathons" className="block p-5 bg-black/60 backdrop-blur-md border border-white/5 rounded-[24px] text-white hover:border-[#004bff]/30">
              Campus hackathons with hiring partners →
            </Link>
          </li>
          <li>
            <Link href="/events" className="block p-5 bg-black/60 backdrop-blur-md border border-white/5 rounded-[24px] text-white hover:border-[#004bff]/30">
              Prompt Techies Innovation Summit 2026 →
            </Link>
          </li>
          <li>
            <Link href="/case-studies" className="block p-5 bg-black/60 backdrop-blur-md border border-white/5 rounded-[24px] text-white hover:border-[#004bff]/30">
              Startup Node: idea to MVP →
            </Link>
          </li>
        </ul>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/contact" className="px-8 py-4 bg-gradient-to-r from-[#00c8ff] to-[#004bff] text-white rounded-full font-bold text-sm uppercase tracking-wider text-center">
            Partner with us
          </Link>
          <a href={`mailto:${SITE.email}`} className="px-8 py-4 border border-white/20 text-white rounded-full font-bold text-sm uppercase tracking-wider text-center hover:bg-white/5">
            {SITE.email}
          </a>
        </div>
      </Slide>

      </div>

      <div className="relative z-10">
        <Footer />
      </div>
    </main>
  );
}
