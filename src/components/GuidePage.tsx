import Link from "next/link";
import Footer from "@/components/Footer";
import GuideHeader, { GUIDE_PUBLISHED, GUIDE_UPDATED } from '@/components/GuideHeader';
import { generateWebPageSchema, generateBreadcrumbSchema, generateGuideSchema } from '@/data/seoData';

export type GuideItem = { name: string; desc: string; meta?: string; tag?: string };
export type GuideSection = { id: string; title: string; intro?: string; items?: GuideItem[]; steps?: string[] };
export type GuideFaq = { q: string; a: string };

type Props = {
  path: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  h1Accent: string;
  intro: string;
  /** Direct question and 40-60 word answer shown first on the page. */
  question: string;
  answer: string;
  published?: string;
  updated?: string;
  sections: GuideSection[];
  faqs: GuideFaq[];
  cta: { title: string; text: string };
  related: { href: string; label: string }[];
};

/** Shared layout for long-form SEO guides: TOC, sections, FAQ schema, CTA and related links. */
export default function GuidePage(p: Props) {
  const schemas = [
    generateWebPageSchema(p.title, p.description, p.path),
    generateGuideSchema(`${p.h1} ${p.h1Accent}`, p.description, p.path, p.published ?? GUIDE_PUBLISHED, p.updated ?? GUIDE_UPDATED),
    generateBreadcrumbSchema([{ name: 'Home', item: '' }, { name: `${p.h1} ${p.h1Accent}`, item: p.path }]),
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: p.faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ];

  return (
    <main id="main" className="flex min-h-screen flex-col w-full bg-[#0a0a0a] text-white">
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

      <GuideHeader
        crumb={`${p.h1} ${p.h1Accent}`}
        eyebrow={p.eyebrow}
        h1={<>{p.h1} <span className="text-[#004bff]">{p.h1Accent}</span></>}
        question={p.question}
        answer={p.answer}
        intro={p.intro}
        toc={p.sections.map(s => ({ id: s.id, label: s.title }))}
        updated={p.updated}
      />

      {p.sections.map(s => (
        <section key={s.id} id={s.id} className="px-6 py-10 max-w-5xl mx-auto w-full scroll-mt-24">
          <h2 className="text-2xl lg:text-3xl font-bold mb-4">{s.title}</h2>
          {s.intro && <p className="text-gray-400 mb-6 max-w-3xl">{s.intro}</p>}
          {s.items && (
            <ul className="grid md:grid-cols-2 gap-4">
              {s.items.map(i => (
                <li key={i.name} className="p-6 bg-[#121212] border border-white/5 rounded-3xl">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className="text-lg font-bold">{i.name}</h3>
                    {i.tag && <span className="shrink-0 text-xs px-2 py-1 rounded-full bg-[#004bff]/10 text-[#6f9bff]">{i.tag}</span>}
                  </div>
                  <p className="text-gray-400 text-sm">{i.desc}</p>
                  {i.meta && <p className="text-xs text-gray-500 mt-3">{i.meta}</p>}
                </li>
              ))}
            </ul>
          )}
          {s.steps && (
            <ol className="space-y-3 text-gray-300 list-decimal pl-6">
              {s.steps.map(st => <li key={st}>{st}</li>)}
            </ol>
          )}
        </section>
      ))}

      <section className="px-6 py-10 max-w-5xl mx-auto w-full">
        <h2 className="text-2xl lg:text-3xl font-bold mb-6">Frequently asked questions</h2>
        <div className="space-y-4">
          {p.faqs.map(f => (
            <details key={f.q} className="p-6 bg-[#121212] border border-white/5 rounded-3xl">
              <summary className="font-semibold cursor-pointer">{f.q}</summary>
              <p className="text-gray-400 mt-3">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="px-6 py-10 max-w-5xl mx-auto w-full">
        <h2 className="text-xl font-bold mb-4">Related guides</h2>
        <div className="flex flex-wrap gap-3">
          {p.related.map(r => (
            <Link key={r.href} href={r.href} className="px-4 py-2 rounded-full border border-white/10 text-sm text-gray-300 hover:border-[#004bff] hover:text-white">{r.label}</Link>
          ))}
        </div>
      </section>

      <section className="px-6 py-16 max-w-5xl mx-auto w-full">
        <div className="p-10 rounded-[40px] bg-[#004bff] text-center">
          <h2 className="text-2xl lg:text-3xl font-bold mb-3">{p.cta.title}</h2>
          <p className="text-white/80 mb-6 max-w-2xl mx-auto">{p.cta.text}</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link href="/contact" className="px-6 py-3 rounded-full bg-white text-[#004bff] font-semibold">Talk to us</Link>
            <Link href="/institutions" className="px-6 py-3 rounded-full border border-white/60 font-semibold">For colleges</Link>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
