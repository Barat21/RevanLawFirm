import { useScrollReveal } from '@/hooks/useScrollReveal';
import { MapPin, Phone, Mail, Clock, ArrowUpRight, ShieldCheck } from 'lucide-react';

const contactInfo = [
  {
    icon: MapPin,
    label: 'Visit Us',
    value: 'Chennai, Tamil Nadu, India',
  },
  {
    icon: Phone,
    label: 'Call Us',
    value: 'By appointment',
  },
  {
    icon: Mail,
    label: 'Email Us',
    value: 'revanlawfirm@gmail.com',
    href: 'mailto:revanlawfirm@gmail.com',
  },
  {
    icon: Clock,
    label: 'Office Hours',
    value: 'Mon – Fri: 10:00am – 6:00pm\nSat: By appointment',
  },
];

export function Contact() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="contact" className="bg-ink-950 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`reveal ${isVisible ? 'is-visible' : ''} grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16`}
        >
          <div>
            <div className="flex items-center gap-3">
              <div className="h-px w-10 bg-gold-400 sm:w-12" />
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-gold-300 sm:text-sm">
                Get in Touch
              </span>
            </div>
            <h2 className="mt-5 font-serif text-4xl font-semibold leading-tight text-ink-50 sm:mt-6 lg:text-5xl">
              Schedule Your
              <br />
              Consultation
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink-300 sm:mt-6 sm:text-lg">
              Every matter begins with a clear conversation. Reach out to our
              chambers directly by email or schedule an appointment to discuss
              your legal options. All inquiries are strictly confidential.
            </p>

            <div className="mt-8 flex items-center gap-2.5 border-t border-ink-800 pt-6 text-sm text-ink-300">
              <MapPin className="h-4 w-4 shrink-0 text-gold-400" />
              <span>Revan Law Firm Chambers — Chennai, Tamil Nadu</span>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
              {contactInfo.map((info) => (
                <div
                  key={info.label}
                  className="group flex flex-col rounded-sm border border-ink-800 bg-ink-900 p-6 transition-all duration-500 hover:border-gold-400/50"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-sm bg-ink-800 text-gold-400 transition-colors duration-500 group-hover:bg-gold-400 group-hover:text-ink-950">
                    <info.icon className="h-5 w-5" />
                  </span>
                  <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
                    {info.label}
                  </p>
                  {info.href ? (
                    <a
                      href={info.href}
                      className="mt-2 break-all text-sm font-medium leading-relaxed text-ink-100 transition-colors hover:text-gold-300"
                    >
                      {info.value}
                    </a>
                  ) : (
                    <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-ink-300">
                      {info.value}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <div className="rounded-sm border border-gold-400/30 bg-ink-900 p-6 sm:p-8">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-ink-50">
                    Direct Email Inquiry
                  </h3>
                  <p className="mt-1.5 text-sm text-ink-400">
                    We respond within 24 hours on working days.
                  </p>
                </div>
                <a
                  href="mailto:revanlawfirm@gmail.com?subject=Consultation%20Request%20-%20Revan%20Law%20Firm"
                  className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-sm bg-gold-400 px-7 py-3.5 text-sm font-semibold uppercase tracking-wider text-ink-950 transition-all duration-300 hover:bg-gold-300 hover:shadow-lg hover:shadow-gold-400/20"
                >
                  <Mail className="h-4 w-4" />
                  Email Chambers
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>

              <div className="mt-5 flex items-start gap-2.5 border-t border-ink-800 pt-4 text-xs leading-relaxed text-ink-500">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold-400/70" />
                <span>
                  Contacting the Firm by email does not create an attorney-client
                  relationship. All consultations are conducted by prior
                  appointment.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
