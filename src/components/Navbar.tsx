import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Logo } from '@/components/Logo';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Practice', href: '#practice' },
  { label: 'Mentors', href: '#mentors' },
  { label: 'Advocate', href: '#attorneys' },
  { label: 'Team', href: '#team' },
  { label: 'Work With Us', href: '#work-with-us' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href: string) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? 'bg-ink-950/95 backdrop-blur-md shadow-lg shadow-black/40 border-b border-ink-800'
          : 'bg-gradient-to-b from-ink-950/85 via-ink-950/40 to-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-6 sm:py-4 lg:px-8">
        <button
          onClick={() => handleNav('#hero')}
          className="group flex shrink-0 items-center"
        >
          <Logo />
        </button>

        <ul className="hidden items-center gap-5 lg:flex xl:gap-7">
          {navLinks.map((link) => (
            <li key={link.href}>
              <button
                onClick={() => handleNav(link.href)}
                className="relative whitespace-nowrap text-sm font-medium tracking-wide text-ink-200 transition-colors duration-300 after:absolute after:bottom-[-4px] after:left-0 after:h-px after:w-0 after:bg-gold-400 after:transition-all after:duration-300 hover:text-gold-300 hover:after:w-full"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        <button
          onClick={() => handleNav('#contact')}
          className="hidden shrink-0 items-center whitespace-nowrap rounded-sm border border-gold-400 px-4 py-2 text-sm font-medium text-gold-300 transition-all duration-300 hover:bg-gold-400 hover:text-ink-950 lg:inline-flex xl:px-5 xl:py-2.5"
        >
          Consultation
        </button>

        <button
          onClick={() => setOpen(!open)}
          className="shrink-0 p-1 text-ink-100 lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <div
        className={`overflow-hidden transition-all duration-500 lg:hidden ${
          open ? 'max-h-[32rem]' : 'max-h-0'
        }`}
      >
        <ul className="flex flex-col gap-1 border-t border-ink-800/80 bg-ink-950/98 px-6 py-4 backdrop-blur-md">
          {navLinks.map((link) => (
            <li key={link.href}>
              <button
                onClick={() => handleNav(link.href)}
                className="w-full py-2.5 text-left text-base font-medium text-ink-200 transition-colors hover:text-gold-300"
              >
                {link.label}
              </button>
            </li>
          ))}
          <li>
            <button
              onClick={() => handleNav('#contact')}
              className="mt-3 w-full rounded-sm bg-gold-400 py-3 text-center text-sm font-semibold uppercase tracking-wider text-ink-950 transition-colors hover:bg-gold-300"
            >
              Schedule a Consultation
            </button>
          </li>
        </ul>
      </div>
    </header>
  );
}
