import { useScrollReveal } from '@/hooks/useScrollReveal';
import { Mail, Landmark } from 'lucide-react';

const attorneys = [
  {
    name: 'U. Gokulakrishnan',
    role: 'Founder & Advocate',
    bio: 'A second-generation advocate with over 9 years of experience in civil and constitutional litigation, including writ proceedings, property disputes, matrimonial matters and registration-related cases. He has served as Counsel for the Government of Tamil Nadu before the National Green Tribunal (Southern Zone), representing State Government Departments before the Tribunal.',
    bio2: 'His practice is centred on strategic litigation, meticulous legal analysis and effective courtroom advocacy, with an emphasis on understanding the intricacies of each matter and providing practical, legally sound solutions to clients. Drawing from a family tradition in the legal profession, he brings a disciplined, client-focused and results-oriented approach to every brief.',
    image: `${import.meta.env.BASE_URL}images/founder.jpg`,
  },
];

export function Attorneys() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="attorneys" className="bg-ink-950 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <div className="h-px w-12 bg-gold-400" />
              <span className="text-sm font-medium uppercase tracking-[0.2em] text-gold-300">
                Meet the Founder
              </span>
            </div>
            <h2 className="mt-6 font-serif text-4xl font-semibold leading-tight text-ink-50 lg:text-5xl">
              Our Advocate
            </h2>
          </div>
        </div>

        <div
          ref={ref}
          className={`reveal ${isVisible ? 'is-visible' : ''} mt-16 grid gap-12 lg:grid-cols-5 lg:gap-16`}
        >
          <div className="lg:col-span-2">
            <div className="group relative overflow-hidden rounded-sm">
              <img
                src={attorneys[0].image}
                alt={attorneys[0].name}
                className="h-[560px] w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/10 to-transparent opacity-80" />
              <div className="absolute bottom-0 left-0 right-0 flex translate-y-2 items-center gap-3 p-6 opacity-90 transition-all duration-500">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink-50/10 text-ink-100 backdrop-blur-sm transition-colors hover:bg-gold-400 hover:text-ink-950">
                  <Landmark className="h-4 w-4" />
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink-50/10 text-ink-100 backdrop-blur-sm transition-colors hover:bg-gold-400 hover:text-ink-950">
                  <Mail className="h-4 w-4" />
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-serif text-3xl font-semibold text-ink-50 lg:text-4xl">
              {attorneys[0].name}
            </h3>
            <p className="mt-2 text-sm font-medium uppercase tracking-wider text-gold-400">
              {attorneys[0].role}
            </p>

            <div className="mt-8 space-y-4 text-lg leading-relaxed text-ink-300">
              <p>{attorneys[0].bio}</p>
              <p className="text-ink-400">{attorneys[0].bio2}</p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-sm border border-ink-700 bg-ink-900 p-5">
                <p className="font-serif text-3xl font-bold text-gold-400">9+</p>
                <p className="mt-1 text-sm text-ink-400">Years of Experience</p>
              </div>
              <div className="rounded-sm border border-ink-700 bg-ink-900 p-5">
                <p className="font-serif text-3xl font-bold text-gold-400">2nd</p>
                <p className="mt-1 text-sm text-ink-400">Generation Advocate</p>
              </div>
              <div className="rounded-sm border border-ink-700 bg-ink-900 p-5">
                <p className="font-serif text-3xl font-bold text-gold-400">NGT</p>
                <p className="mt-1 text-sm text-ink-400">Govt. Counsel</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
