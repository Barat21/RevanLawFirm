import { useScrollReveal } from '@/hooks/useScrollReveal';
import { Briefcase, GraduationCap, Handshake, Mail, ArrowUpRight } from 'lucide-react';

const opportunities = [
  {
    icon: Briefcase,
    title: 'Associates & Advocates',
    tag: 'Full-Time Chambers Role',
    description:
      'We welcome driven advocates with strong legal research, drafting, and courtroom skills across civil litigation, writ proceedings, property, and family law.',
    highlights: [
      'Exposure to High Court & Tribunal briefs',
      'Direct mentorship on strategy and pleadings',
      'Collaborative, integrity-first work culture',
    ],
  },
  {
    icon: GraduationCap,
    title: 'Legal Internships',
    tag: 'Law Students & Graduates',
    description:
      'Structured internships for law students seeking hands-on experience in legal research, case notes, drafting practice, and observing court proceedings in Chennai.',
    highlights: [
      'Real-matter research & case preparation',
      'Guidance from practicing advocates',
      'Flexible academic term schedules',
    ],
  },
  {
    icon: Handshake,
    title: 'Of Counsel & Collaborations',
    tag: 'Counsel & Partner Chambers',
    description:
      'We collaborate with senior counsel, subject-matter specialists, and corresponding chambers across jurisdictions on complex disputes, NRI/OCI, and advisory matters.',
    highlights: [
      'Co-counsel & brief referral partnerships',
      'Multi-forum dispute coordination',
      'Shared commitment to client diligence',
    ],
  },
];

export function WorkWithUs() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="work-with-us" className="bg-ink-900 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="flex items-center justify-center gap-3">
            <div className="h-px w-10 bg-gold-400 sm:w-12" />
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-gold-300 sm:text-sm">
              Careers & Collaboration
            </span>
            <div className="h-px w-10 bg-gold-400 sm:w-12" />
          </div>
          <h2 className="mt-5 font-serif text-4xl font-semibold leading-tight text-ink-50 sm:mt-6 lg:text-5xl">
            Work With Us
          </h2>
          <p className="mt-4 text-base text-ink-400 sm:text-lg">
            Join a practice built on discipline, mentorship, and purposeful
            advocacy. We value curious minds who care deeply about the craft of
            law and the people it serves.
          </p>
        </div>

        <div
          ref={ref}
          className={`reveal ${isVisible ? 'is-visible' : ''} mt-12 grid gap-6 sm:mt-16 lg:grid-cols-3`}
        >
          {opportunities.map((item) => (
            <div
              key={item.title}
              className="group flex flex-col rounded-sm border border-ink-800 bg-ink-950 p-7 transition-all duration-500 hover:border-gold-400/50 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-sm bg-ink-800 text-gold-400 transition-all duration-500 group-hover:bg-gold-400 group-hover:text-ink-950">
                  <item.icon className="h-6 w-6" />
                </span>
                <span className="rounded-sm border border-gold-400/25 bg-ink-900 px-3 py-1 text-right text-[11px] font-medium uppercase tracking-wider text-gold-300">
                  {item.tag}
                </span>
              </div>

              <h3 className="mt-6 font-serif text-2xl font-semibold text-ink-50">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-ink-400">
                {item.description}
              </p>

              <ul className="mt-6 flex-1 space-y-2.5 border-t border-ink-800 pt-5">
                {item.highlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-ink-300"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 h-px w-0 bg-gold-400 transition-all duration-500 group-hover:w-full" />
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-sm border border-gold-400/30 bg-ink-950 p-7 sm:p-10">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold-300">
                Send Your Application
              </p>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-ink-50 sm:text-3xl">
                Ready to build your legal journey with us?
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-400 sm:text-base">
                Share your curriculum vitae along with a brief note highlighting
                your areas of interest and preferred role at{' '}
                <a
                  href="mailto:revanlawfirm@gmail.com"
                  className="font-medium text-gold-300 underline decoration-gold-400/40 underline-offset-4 transition-colors hover:text-gold-200"
                >
                  revanlawfirm@gmail.com
                </a>
                .
              </p>
            </div>

            <a
              href="mailto:revanlawfirm@gmail.com?subject=Career%20%2F%20Internship%20Inquiry%20-%20Revan%20Law%20Firm"
              className="group inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-sm bg-gold-400 px-8 py-4 text-sm font-semibold uppercase tracking-wider text-ink-950 transition-all duration-300 hover:bg-gold-300 hover:shadow-lg hover:shadow-gold-400/20 sm:w-auto"
            >
              <Mail className="h-4 w-4" />
              Apply via Email
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
