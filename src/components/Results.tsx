import { useScrollReveal } from '@/hooks/useScrollReveal';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote:
      "Revan Law Firm didn't just represent me \u2014 they stood beside me through the hardest chapter of my life. The result exceeded every expectation.",
    author: 'Client',
    context: 'Matrimonial Dispute',
  },
  {
    quote:
      "Their approach to my property matter was strategic and thorough. Every detail was anticipated, every risk mitigated. Truly professional.",
    author: 'Client',
    context: 'Property & Registration Matter',
  },
  {
    quote:
      "When I thought I had lost everything, they fought relentlessly and won. I owe my family\u2019s future to this firm.",
    author: 'Client',
    context: 'Civil Litigation',
  },
];

export function Results() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="results" className="bg-ink-950 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="flex items-center justify-center gap-3">
            <div className="h-px w-12 bg-gold-400" />
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-gold-300">
              Client Testimonials
            </span>
            <div className="h-px w-12 bg-gold-400" />
          </div>
          <h2 className="mt-6 font-serif text-4xl font-semibold leading-tight text-ink-50 lg:text-5xl">
            Trusted by Clients
          </h2>
        </div>

        <div
          ref={ref}
          className={`reveal ${isVisible ? 'is-visible' : ''} mt-16 grid gap-6 lg:grid-cols-3`}
        >
          {testimonials.map((t) => (
            <figure
              key={t.author + t.context}
              className="flex flex-col rounded-sm border border-ink-800 bg-ink-900 p-8"
            >
              <Quote className="h-8 w-8 text-gold-400" />
              <blockquote className="mt-4 flex-1 text-lg leading-relaxed text-ink-200">
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-6 border-t border-ink-700 pt-4">
                <p className="font-semibold text-ink-50">{t.author}</p>
                <p className="text-sm text-gold-400">{t.context}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
