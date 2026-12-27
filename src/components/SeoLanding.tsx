import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import AnswerBox from '@/components/AnswerBox';
import Faq from '@/components/Faq';
import RelatedLinks from '@/components/RelatedLinks';
import Footer from '@/components/Footer';
import type { FaqItem } from '@/data/faqs';

type Card = { title: string; desc: string; points?: string[] };
type Step = { title: string; desc: string };
type Related = { title: string; desc: string; href: string };

export type SeoLandingProps = {
  crumb: string;
  eyebrow: string;
  h1: React.ReactNode;
  /** Direct question and answer shown above the intro. */
  question: string;
  answer: string;
  intro: string[];
  cta: { label: string; href: string };
  cardsHeading: string;
  cardsIntro?: string;
  cards: Card[];
  stepsHeading: string;
  steps: Step[];
  audienceHeading?: string;
  audience?: string[];
  faqs: FaqItem[];
  related: Related[];
  schemas: object[];
};

/** Shared layout for the indexable service / college landing pages. */
export default function SeoLanding(p: SeoLandingProps) {
  return (
    <main id="main" className="flex-1 bg-[#0a0a0a] text-white">
      {p.schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

      <section className="relative pt-32 pb-20 px-6 border-b border-white/5 bg-[#121212]">
        <Breadcrumbs items={[{ name: p.crumb }]} />
        <div className="mx-auto w-full max-w-[1200px]">
          <span className="border border-[#004bff]/30 text-[#00c8ff] bg-[#004bff]/5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest inline-block mb-6">
            {p.eyebrow}
          </span>
          <h1 className="text-4xl lg:text-6xl font-bold tracking-tight leading-tight mb-6 max-w-4xl">{p.h1}</h1>
          <div className="text-base lg:text-lg text-gray-400 max-w-3xl leading-relaxed space-y-4 mb-8">
            {p.intro.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
          <Link
            href={p.cta.href}
            className="inline-flex min-h-11 items-center px-6 py-3 bg-[#004bff] text-white rounded-full font-bold text-sm hover:bg-[#003cb3] transition-colors"
          >
            {p.cta.label}
          </Link>
          <AnswerBox question={p.question} answer={p.answer} className="mt-10 !bg-[#0a0a0a]" />
        </div>
      </section>

      <section aria-labelledby="cards-heading" className="py-20 px-6 border-b border-white/5">
        <div className="mx-auto w-full max-w-[1200px]">
          <h2 id="cards-heading" className="text-3xl md:text-4xl font-bold tracking-tight mb-4">{p.cardsHeading}</h2>
          {p.cardsIntro && <p className="text-gray-400 max-w-3xl mb-10">{p.cardsIntro}</p>}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {p.cards.map((c) => (
              <article key={c.title} className="p-8 bg-[#121212] border border-white/5 rounded-[32px] hover:border-[#004bff]/30 transition-colors">
                <h3 className="text-xl font-bold mb-3">{c.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{c.desc}</p>
                {c.points && (
                  <ul className="mt-4 space-y-1 text-sm text-gray-300 list-disc pl-5">
                    {c.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="steps-heading" className="py-20 px-6 border-b border-white/5">
        <div className="mx-auto w-full max-w-[1200px]">
          <h2 id="steps-heading" className="text-3xl md:text-4xl font-bold tracking-tight mb-10">{p.stepsHeading}</h2>
          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {p.steps.map((s, i) => (
              <li key={s.title} className="p-6 bg-[#121212] border border-white/5 rounded-3xl">
                <span className="text-3xl font-bold text-[#004bff]/60 block mb-3">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="text-lg font-bold mb-2">{s.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {p.audience && (
        <section aria-labelledby="audience-heading" className="py-20 px-6 border-b border-white/5">
          <div className="mx-auto w-full max-w-[1200px]">
            <h2 id="audience-heading" className="text-3xl md:text-4xl font-bold tracking-tight mb-8">{p.audienceHeading}</h2>
            <ul className="flex flex-wrap gap-3">
              {p.audience.map((a) => (
                <li key={a} className="px-4 py-2 rounded-full border border-white/10 bg-[#121212] text-sm text-gray-300">{a}</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <Faq items={p.faqs} />
      <RelatedLinks links={p.related} />
      <Footer />
    </main>
  );
}
