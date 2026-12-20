import { Phone, Mail, MapPin } from 'lucide-react';
import { Logo } from '@/components/Logo';

const footerNav = [
  { label: 'About', href: '#about' },
  { label: 'Practice Areas', href: '#practice' },
  { label: 'Mentors', href: '#mentors' },
  { label: 'Advocate', href: '#attorneys' },
  { label: 'Team', href: '#team' },
  { label: 'Testimonials', href: '#results' },
  { label: 'Work With Us', href: '#work-with-us' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  const handleNav = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="border-t border-ink-800 bg-ink-950">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <button
              onClick={() => handleNav('#hero')}
              className="group flex items-center"
            >
              <Logo />
            </button>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-400">
              A full-service legal practice providing practical, strategic and
              result-oriented representation across civil litigation, writ
              proceedings, matrimonial disputes, property and environmental law.
            </p>
            <p className="mt-4 font-serif text-sm italic tracking-wide text-gold-300">
              At Revan Law Firm, every matter matters.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-ink-200">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3">
              {footerNav.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNav(link.href)}
                    className="text-sm text-ink-400 transition-colors hover:text-gold-300"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-ink-200">
              Contact
            </h3>
            <ul className="mt-5 space-y-4">
              <li className="flex items-start gap-3 text-sm text-ink-400">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                Chennai, Tamil Nadu, India
              </li>
              <li className="flex items-center gap-3 text-sm text-ink-400">
                <Phone className="h-4 w-4 shrink-0 text-gold-400" />
                By appointment
              </li>
              <li className="flex items-center gap-3 text-sm text-ink-400">
                <Mail className="h-4 w-4 shrink-0 text-gold-400" />
                revanlawfirm@gmail.com
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-ink-800 pt-8 sm:flex-row">
          <p className="text-xs text-ink-500">
            © {new Date().getFullYear()} Revan Law Firm. All rights reserved.
          </p>
          <p className="text-xs text-ink-500">
            Attorney Advertising. Prior results do not guarantee a similar outcome.
          </p>
        </div>
      </div>
    </footer>
  );
}
