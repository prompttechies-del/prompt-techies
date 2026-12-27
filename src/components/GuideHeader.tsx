import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';

export const GUIDE_PUBLISHED = '2026-12-21';
export const GUIDE_UPDATED = '2026-12-27';

type Props = {
  crumb: string;
  eyebrow: string;
  h1: React.ReactNode;
  /** The question people ask, and a self-contained answer that search and AI tools can quote. */
  question: string;
  answer: string;
  intro: string;
  toc: { id: string; label: string }[];
  updated?: string;
};

export default function GuideHeader({ crumb, eyebrow, h1, question, answer, intro, toc, updated = GUIDE_UPDATED }: Props) {
  const date = new Date(updated).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  return (
    <section className="relative pt-36 pb-12 px-6 max-w-5xl mx-auto w-full">
      <Breadcrumbs items={[{ name: crumb }]} />
      <p className="text-sm text-[#6f9bff] font-semibold mb-4">{eyebrow}</p>
      <h1 className="text-4xl lg:text-6xl font-bold mb-4 leading-tight">{h1}</h1>
      <p className="text-sm text-gray-400 mb-8">
        By <Link href="/about" className="underline hover:text-white">Prompt Techies</Link> · Updated <time dateTime={updated}>{date}</time>
      </p>
      <div className="p-6 lg:p-8 rounded-3xl bg-[#121212] border border-[#004bff]/40 max-w-3xl">
        <h2 className="text-lg lg:text-xl font-bold mb-2">{question}</h2>
        <p className="text-gray-200 leading-relaxed">{answer}</p>
      </div>
      <p className="text-lg text-gray-400 max-w-3xl mt-8">{intro}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/contact" className="inline-flex min-h-11 items-center px-6 rounded-full bg-[#004bff] font-semibold text-sm hover:bg-[#003cb3]">Plan an event at your college</Link>
      </div>
      <nav aria-label="On this page" className="mt-8 flex flex-wrap gap-2">
        {toc.map((t) => (
          <a key={t.id} href={`#${t.id}`} className="inline-flex min-h-11 items-center px-4 rounded-full border border-white/10 text-sm text-gray-300 hover:border-[#004bff] hover:text-white">{t.label}</a>
        ))}
      </nav>
    </section>
  );
}
