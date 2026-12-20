import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useCarousel } from '@/hooks/useCarousel';
import { ChevronLeft, ChevronRight, Landmark, Quote } from 'lucide-react';

export type Mentor = {
  name: string;
  designation: string;
  affiliation: string;
  focus: string[];
  note: string;
};

// Replace these sample entries with your actual mentors (no images required).
const mentors: Mentor[] = [
  {
    name: 'Mentor Name 01',
    designation: 'Senior Advocate',
    affiliation: 'High Court of Judicature at Madras',
    focus: ['Constitutional Law', 'Writ Practice'],
    note: 'A guiding voice on courtroom craft, precision in pleadings, and upholding the highest traditions of the Bar.',
  },
  {
    name: 'Mentor Name 02',
    designation: 'Former Judge / Counsel',
    affiliation: 'Appellate & Civil Practice',
    focus: ['Civil Litigation', 'Appeals'],
    note: 'Mentored our chambers on disciplined case preparation, evidentiary clarity, and balanced legal judgment.',
  },
  {
    name: 'Mentor Name 03',
    designation: 'Senior Counsel',
    affiliation: 'National Green Tribunal & Public Law',
    focus: ['Environmental Law', 'Public Policy'],
    note: 'Shapes our approach to complex regulatory disputes and structured advocacy before specialized tribunals.',
  },
  {
    name: 'Mentor Name 04',
    designation: 'Senior Advocate & Arbitrator',
    affiliation: 'Commercial & ADR Practice',
    focus: ['Arbitration', 'Property Disputes'],
    note: 'Brings decades of perspective in negotiation, dispute resolution, and pragmatic strategy for intricate matters.',
  },
  {
    name: 'Mentor Name 05',
    designation: 'Legal Scholar & Advisor',
    affiliation: 'Property & Family Succession',
    focus: ['Succession', 'Legal Ethics'],
    note: 'Continues to inspire careful statutory interpretation and compassionate, client-centered legal counsel.',
  },
];

function getInitials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export function Mentors() {
  const { ref, isVisible } = useScrollReveal();
  const {
    index,
    maxIndex,
    itemsPerView,
    totalSlides,
    next,
    prev,
    goTo,
    pauseHandlers,
    touchHandlers,
  } = useCarousel({ totalItems: mentors.length, autoPlayMs: 6500 });

  return (
    <section id="mentors" className="bg-ink-900 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <div className="h-px w-10 bg-gold-400 sm:w-12" />
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-gold-300 sm:text-sm">
                Guiding Wisdom
              </span>
            </div>
            <h2 className="mt-5 font-serif text-4xl font-semibold leading-tight text-ink-50 sm:mt-6 lg:text-5xl">
              Our Mentors
            </h2>
            <p className="mt-4 text-base text-ink-400 sm:text-lg">
              Distinguished seniors and advisors whose counsel, ethics, and
              traditions continue to guide our practice and advocacy.
            </p>
          </div>

          {maxIndex > 0 && (
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous mentor"
                className="flex h-11 w-11 items-center justify-center rounded-sm border border-ink-700 bg-ink-950 text-ink-200 transition-all duration-300 hover:border-gold-400 hover:text-gold-300"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next mentor"
                className="flex h-11 w-11 items-center justify-center rounded-sm border border-ink-700 bg-ink-950 text-ink-200 transition-all duration-300 hover:border-gold-400 hover:text-gold-300"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          )}
        </div>

        <div
          ref={ref}
          className={`reveal ${isVisible ? 'is-visible' : ''} mt-12 sm:mt-16`}
          {...pauseHandlers}
        >
          <div
            className="-mx-3 overflow-hidden"
            {...touchHandlers}
            role="region"
            aria-roledescription="carousel"
            aria-label="Mentors"
          >
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{
                transform: `translateX(-${(index * 100) / itemsPerView}%)`,
              }}
            >
              {mentors.map((mentor, i) => (
                <div
                  key={mentor.name}
                  className="shrink-0 px-3"
                  style={{ width: `${100 / itemsPerView}%` }}
                >
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-sm border border-ink-800 bg-ink-950 p-7 transition-all duration-500 hover:border-gold-400/50 sm:p-8">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-5 top-3 font-serif text-7xl font-bold leading-none text-ink-800/80 transition-colors duration-500 group-hover:text-gold-400/15"
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>

                    <div className="relative flex h-12 w-12 items-center justify-center rounded-sm border border-gold-400/40 bg-ink-900 font-serif text-lg font-semibold text-gold-300 transition-colors duration-500 group-hover:border-gold-400 group-hover:bg-gold-400 group-hover:text-ink-950">
                      {getInitials(mentor.name)}
                    </div>

                    <div className="relative mt-6">
                      <h3 className="font-serif text-2xl font-semibold text-ink-50 lg:text-[1.7rem]">
                        {mentor.name}
                      </h3>
                      <p className="mt-1.5 text-xs font-medium uppercase tracking-[0.18em] text-gold-400">
                        {mentor.designation}
                      </p>
                      <p className="mt-3 flex items-center gap-2 text-sm text-ink-300">
                        <Landmark className="h-4 w-4 shrink-0 text-gold-400/80" />
                        <span>{mentor.affiliation}</span>
                      </p>
                    </div>

                    <div className="relative mt-6 flex-1 border-t border-ink-800 pt-5">
                      <Quote className="h-5 w-5 text-gold-400/70" />
                      <p className="mt-3 text-sm leading-relaxed text-ink-400">
                        {mentor.note}
                      </p>
                    </div>

                    <div className="relative mt-6 flex flex-wrap gap-2">
                      {mentor.focus.map((area) => (
                        <span
                          key={area}
                          className="rounded-sm border border-ink-700 bg-ink-900 px-3 py-1 text-xs text-ink-300"
                        >
                          {area}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 h-px w-0 bg-gold-400 transition-all duration-500 group-hover:w-full" />
                  </article>
                </div>
              ))}
            </div>
          </div>

          {maxIndex > 0 && (
            <div className="mt-10 flex items-center justify-center gap-2">
              {Array.from({ length: totalSlides }).map((_, dotIndex) => (
                <button
                  key={dotIndex}
                  type="button"
                  onClick={() => goTo(dotIndex)}
                  aria-label={`Go to mentor slide ${dotIndex + 1}`}
                  aria-current={index === dotIndex ? 'true' : undefined}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    index === dotIndex
                      ? 'w-8 bg-gold-400'
                      : 'w-2 bg-ink-700 hover:bg-ink-500'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
