import { ArrowRight, Scale } from 'lucide-react';

export function Hero() {
  const scrollTo = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-24"
    >
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/6077091/pexels-photo-6077091.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Law library with legal books and scales of justice"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/90 to-ink-950/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-transparent to-ink-950/60" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="animate-fade-up flex items-center gap-3 opacity-0" style={{ animationDelay: '0.1s' }}>
            <div className="h-px w-8 shrink-0 bg-gold-400 sm:w-12" />
            <span className="text-xs font-medium uppercase tracking-[0.14em] text-gold-300 sm:text-sm sm:tracking-[0.2em]">
              Lean liberty is better than fat slavery
            </span>
          </div>

          <h1
            className="animate-fade-up mt-5 font-serif text-4xl font-semibold leading-[1.12] text-ink-50 opacity-0 sm:mt-6 sm:text-6xl lg:text-7xl"
            style={{ animationDelay: '0.25s' }}
          >
            A commitment to law,
            <br />
            built on <span className="text-gold-400">experience</span> and results.
          </h1>

          <p
            className="animate-fade-up mt-5 max-w-xl text-base leading-relaxed text-ink-300 opacity-0 sm:mt-6 sm:text-lg"
            style={{ animationDelay: '0.4s' }}
          >
            Revan Law Firm provides practical, strategic and result-oriented
            legal representation across civil litigation, writ proceedings,
            matrimonial disputes, property matters and more.
          </p>

          <div
            className="animate-fade-up mt-8 flex flex-col gap-3 opacity-0 sm:mt-10 sm:flex-row sm:items-center sm:gap-4"
            style={{ animationDelay: '0.55s' }}
          >
            <button
              onClick={() => scrollTo('#contact')}
              className="group inline-flex items-center justify-center gap-2 rounded-sm bg-gold-400 px-7 py-3.5 text-sm font-semibold uppercase tracking-wider text-ink-950 transition-all duration-300 hover:bg-gold-300 hover:shadow-lg hover:shadow-gold-400/20 sm:px-8 sm:py-4"
            >
              Schedule a Consultation
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            <button
              onClick={() => scrollTo('#practice')}
              className="inline-flex items-center justify-center gap-2 rounded-sm border border-ink-600 px-7 py-3.5 text-sm font-semibold uppercase tracking-wider text-ink-100 transition-all duration-300 hover:border-gold-400 hover:text-gold-300 sm:px-8 sm:py-4"
            >
              Our Practice Areas
            </button>
          </div>

          <div
            className="animate-fade-up mt-10 flex items-start gap-4 opacity-0 sm:mt-14 sm:items-center sm:gap-5"
            style={{ animationDelay: '0.7s' }}
          >
            <Scale className="mt-0.5 h-7 w-7 shrink-0 text-gold-400 sm:mt-0 sm:h-8 sm:w-8" />
            <p className="text-sm leading-relaxed text-ink-400">
              <span className="font-semibold text-ink-200">Firm is founded by U.GOKULAKRISHNAN,</span>{' '}
              Former Counsel for the Goverment of Tamilnau, Madras High Court
            </p>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 sm:block">
        <div className="flex h-10 w-6 justify-center rounded-full border-2 border-ink-500 pt-2">
          <div className="h-2 w-1 animate-bounce rounded-full bg-gold-400" />
        </div>
      </div>
    </section>
  );
}
