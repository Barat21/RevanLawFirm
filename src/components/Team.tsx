import { useState } from 'react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useCarousel } from '@/hooks/useCarousel';
import { ChevronLeft, ChevronRight, Mail, Scale } from 'lucide-react';

export type TeamMember = {
  name: string;
  role: string;
  specialty: string;
  bio: string;
  image: string;
  email?: string;
};

// Replace the placeholder names, roles, and bios with your team members' details.
const teamMembers: TeamMember[] = [
  {
    name: 'Team Member 01',
    role: 'Associate Advocate',
    specialty: 'Civil & Writ Litigation',
    bio: 'Handles drafting, pleadings, and courtroom appearances across civil disputes, writ petitions, and appellate matters.',
    image: `${import.meta.env.BASE_URL}images/team-1.jpg`,
    email: 'revanlawfirm@gmail.com',
  },
  {
    name: 'Team Member 02',
    role: 'Associate Advocate',
    specialty: 'Property & Registration',
    bio: 'Focuses on title verification, land documentation, partition suits, and real estate advisory for individuals and families.',
    image: `${import.meta.env.BASE_URL}images/team-2.jpg`,
    email: 'revanlawfirm@gmail.com',
  },
  {
    name: 'Team Member 03',
    role: 'Associate Advocate',
    specialty: 'Matrimonial & Family Law',
    bio: 'Provides compassionate, strategic representation in family settlements, custody, maintenance, and matrimonial proceedings.',
    image: `${import.meta.env.BASE_URL}images/team-3.jpg`,
    email: 'revanlawfirm@gmail.com',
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

function TeamCard({ member }: { member: TeamMember }) {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-sm border border-ink-800 bg-ink-950 transition-all duration-500 hover:border-gold-400/50">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-ink-800">
        {!imgError && member.image ? (
          <img
            src={member.image}
            alt={member.name}
            loading="lazy"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-ink-800 to-ink-950">
            <span className="font-serif text-5xl font-semibold text-gold-400/70">
              {getInitials(member.name)}
            </span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/20 to-transparent opacity-80" />
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
          <span className="rounded-sm border border-gold-400/30 bg-ink-950/75 px-3 py-1 text-xs font-medium tracking-wide text-gold-300 backdrop-blur-sm">
            {member.specialty}
          </span>
          {member.email && (
            <a
              href={`mailto:${member.email}`}
              aria-label={`Email ${member.name}`}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink-950/70 text-ink-100 backdrop-blur-sm transition-colors duration-300 hover:bg-gold-400 hover:text-ink-950"
            >
              <Mail className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-serif text-2xl font-semibold text-ink-50">
              {member.name}
            </h3>
            <p className="mt-1 text-xs font-medium uppercase tracking-[0.18em] text-gold-400">
              {member.role}
            </p>
          </div>
          <Scale className="mt-1 h-4 w-4 shrink-0 text-ink-600 transition-colors duration-300 group-hover:text-gold-400" />
        </div>

        <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-400">
          {member.bio}
        </p>

        <div className="mt-6 h-px w-0 bg-gold-400 transition-all duration-500 group-hover:w-full" />
      </div>
    </article>
  );
}

export function Team() {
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
  } = useCarousel({ totalItems: teamMembers.length, autoPlayMs: 6000 });

  return (
    <section id="team" className="bg-ink-900 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <div className="h-px w-10 bg-gold-400 sm:w-12" />
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-gold-300 sm:text-sm">
                Our People
              </span>
            </div>
            <h2 className="mt-5 font-serif text-4xl font-semibold leading-tight text-ink-50 sm:mt-6 lg:text-5xl">
              Meet Our Team
            </h2>
            <p className="mt-4 text-base text-ink-400 sm:text-lg">
              Dedicated advocates and legal associates working together to deliver
              thorough preparation and thoughtful representation on every brief.
            </p>
          </div>

          {maxIndex > 0 && (
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous team member"
                className="flex h-11 w-11 items-center justify-center rounded-sm border border-ink-700 bg-ink-950 text-ink-200 transition-all duration-300 hover:border-gold-400 hover:text-gold-300"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next team member"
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
            aria-label="Team members"
          >
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{
                transform: `translateX(-${(index * 100) / itemsPerView}%)`,
              }}
            >
              {teamMembers.map((member) => (
                <div
                  key={member.name}
                  className="shrink-0 px-3"
                  style={{ width: `${100 / itemsPerView}%` }}
                >
                  <TeamCard member={member} />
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
                  aria-label={`Go to team slide ${dotIndex + 1}`}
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
