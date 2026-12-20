import { useScrollReveal } from '@/hooks/useScrollReveal';
import { Award, Scale, Users, Landmark } from 'lucide-react';

const stats = [
  { icon: Award, value: '9+', label: 'Years of Experience' },
  { icon: Scale, value: '10+', label: 'Practice Areas' },
  { icon: Users, value: 'Individuals', label: 'Businesses & Institutions' },
  { icon: Landmark, value: 'Govt. Counsel', label: 'National Green Tribunal' },
];

export function About() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="about" className="relative bg-ink-900 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div
          ref={ref}
          className={`reveal ${isVisible ? 'is-visible' : ''} grid gap-16 lg:grid-cols-2 lg:items-center`}
        >
          <div className="relative">
            <div className="relative overflow-hidden rounded-sm">
              <img
                src={`${import.meta.env.BASE_URL}images/about-library.jpg`}
                alt="Floor-to-ceiling wooden bookshelves filled with bound legal volumes in a law firm library"
                className="aspect-[4/5] max-h-[660px] w-full object-cover object-[50%_60%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/60 via-transparent to-transparent" />
            </div>
          </div>

          <div>
            <div className="flex items-center gap-3">
              <div className="h-px w-12 bg-gold-400" />
              <span className="text-sm font-medium uppercase tracking-[0.2em] text-gold-300">
                About the Firm
              </span>
            </div>

            <h2 className="mt-6 font-serif text-4xl font-semibold leading-tight text-ink-50 lg:text-5xl">
              Every matter
              <br />
              matters.
            </h2>

            <p className="mt-6 text-lg leading-relaxed text-ink-300">
              Revan Law Firm is a full-service legal practice founded with a
              commitment to providing practical, strategic and result-oriented
              legal representation. With extensive experience across civil
              litigation, writ proceedings, matrimonial disputes, property and
              registration matters, the Firm represents individuals, businesses
              and institutions before courts and appropriate legal forums.
            </p>

            <p className="mt-4 leading-relaxed text-ink-400">
              Our approach goes beyond simply understanding the law. We listen
              carefully to our clients, understand the facts and objectives of
              each matter, and develop a clear legal strategy suited to the
              circumstances of every case. With experience in representing the
              Government of Tamil Nadu before the National Green Tribunal
              (Southern Zone), we bring a disciplined and professional approach
              to every brief.
            </p>

            <p className="mt-4 leading-relaxed text-ink-400">
              We believe that every client deserves personal attention, clear
              legal advice and dedicated representation. Whether it is a
              complex dispute, a property matter, a family issue or a
              constitutional and administrative challenge, we strive to protect
              our clients' legal interests with integrity, diligence and
              commitment.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-ink-700 pt-10">
              {stats.map((stat) => (
                <div key={stat.label} className="flex items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm bg-ink-800 text-gold-400">
                    <stat.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-serif text-2xl font-bold text-ink-50">
                      {stat.value}
                    </p>
                    <p className="text-sm text-ink-400">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
