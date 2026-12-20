import { useScrollReveal } from '@/hooks/useScrollReveal';
import {
  Landmark,
  Scale,
  Gavel,
  HeartHandshake,
  Handshake,
  ShieldCheck,
  Home,
  Building2,
  Globe,
  Leaf,
  ArrowUpRight,
} from 'lucide-react';

const practiceAreas = [
  {
    icon: Landmark,
    title: 'Writ & Constitutional Litigation',
    description:
      'Representation in writ petitions and matters involving public authorities, administrative decisions and constitutional remedies before the High Court and other appropriate forums.',
  },
  {
    icon: Scale,
    title: 'Civil Litigation',
    description:
      'Handling civil disputes including recovery claims, injunctions, contractual disputes, execution proceedings and other civil matters.',
  },
  {
    icon: Gavel,
    title: 'Criminal Litigation',
    description:
      'Representation in criminal proceedings, including bail, quashing petitions, appeals, revisions and other criminal matters.',
  },
  {
    icon: HeartHandshake,
    title: 'Matrimonial & Family Disputes',
    description:
      'Representation in matrimonial and family matters, including divorce, custody, maintenance and related disputes.',
  },
  {
    icon: Handshake,
    title: 'Arbitration & ADR',
    description:
      'Representation and advisory services in arbitration proceedings, contractual disputes, appointment of arbitrators, interim measures, enforcement and related dispute-resolution proceedings.',
  },
  {
    icon: ShieldCheck,
    title: 'Senior Citizens, Wills & Estate Care',
    description:
      'Legal assistance to senior citizens and families in matters concerning wills, succession, settlement, estate planning, property protection and related legal issues.',
  },
  {
    icon: Home,
    title: 'Real Estate & Property',
    description:
      'Advisory and litigation services concerning property transactions, title verification, development, registration, land disputes and property documentation.',
  },
  {
    icon: Building2,
    title: 'Property Management',
    description:
      'Legal support for property owners and stakeholders in protecting, managing and resolving disputes concerning their real estate assets.',
  },
  {
    icon: Globe,
    title: 'NRI/OCI Property & Succession',
    description:
      'Legal assistance to NRIs and OCIs in managing property and succession-related affairs in Tamil Nadu, including title verification, Power of Attorney, property transactions, registration, inheritance, wills, probate, family settlements, partition and estate-related matters.',
  },
  {
    icon: Leaf,
    title: 'Environmental Law',
    description:
      'Representation and advisory services in environmental matters, including regulatory issues, environmental disputes and proceedings before appropriate authorities and tribunals.',
  },
];

export function PracticeAreas() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="practice" className="bg-ink-950 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="flex items-center justify-center gap-3">
            <div className="h-px w-12 bg-gold-400" />
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-gold-300">
              What We Do
            </span>
            <div className="h-px w-12 bg-gold-400" />
          </div>
          <h2 className="mt-6 font-serif text-4xl font-semibold leading-tight text-ink-50 lg:text-5xl">
            Practice Areas
          </h2>
          <p className="mt-4 text-lg text-ink-400">
            Comprehensive legal services across ten core disciplines, backed by
            experience before courts, tribunals and appropriate legal forums.
          </p>
        </div>

        <div
          ref={ref}
          className={`reveal ${isVisible ? 'is-visible' : ''} mt-16 grid gap-px overflow-hidden rounded-sm border border-ink-800 bg-ink-800 sm:grid-cols-2 lg:grid-cols-3`}
        >
          {practiceAreas.map((area) => (
            <div
              key={area.title}
              className="group relative p-8 transition-all duration-500 lg:p-10"
              style={{ backgroundColor: 'rgb(20 24 34)' }}
            >
              <div className="flex items-start justify-between">
                <span className="flex h-14 w-14 items-center justify-center rounded-sm bg-ink-800 text-gold-400 transition-all duration-500 group-hover:bg-gold-400 group-hover:text-ink-950">
                  <area.icon className="h-6 w-6" />
                </span>
                <ArrowUpRight className="h-5 w-5 text-ink-600 transition-all duration-300 group-hover:text-gold-400" />
              </div>
              <h3 className="mt-6 font-serif text-2xl font-semibold text-ink-50">
                {area.title}
              </h3>
              <p className="mt-3 leading-relaxed text-ink-400">
                {area.description}
              </p>
              <div className="mt-6 h-px w-0 bg-gold-400 transition-all duration-500 group-hover:w-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
