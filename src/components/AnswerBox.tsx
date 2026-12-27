type Props = { question: string; answer: string; className?: string };

/** A question people search for with a short, self-contained answer that search and AI tools can quote. */
export default function AnswerBox({ question, answer, className = '' }: Props) {
  return (
    <div className={`p-6 lg:p-8 rounded-3xl bg-[#121212] border border-[#004bff]/40 max-w-3xl ${className}`}>
      <h2 className="text-lg lg:text-xl font-bold mb-2 text-white">{question}</h2>
      <p className="text-gray-200 leading-relaxed">{answer}</p>
    </div>
  );
}

/** The same box as a full-width page section. */
export function AnswerSection(props: Props) {
  return (
    <section className="px-6 py-12 bg-[#0a0a0a] border-b border-white/5">
      <div className="mx-auto w-full max-w-[1200px]">
        <AnswerBox {...props} />
      </div>
    </section>
  );
}
