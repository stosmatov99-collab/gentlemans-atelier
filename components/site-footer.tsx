import Link from 'next/link'

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  )
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

const SOCIAL_LINKS = [
  { icon: InstagramIcon, label: 'Instagram', href: '#' },
  { icon: FacebookIcon, label: 'Facebook', href: '#' },
  { icon: XIcon, label: 'X', href: '#' },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card" aria-label="Footer">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col leading-none">
            <span className="font-serif text-xl font-semibold tracking-wide">
              The Gentleman&apos;s Atelier
            </span>
            <span className="mt-1 text-[10px] uppercase tracking-[0.4em] text-primary">
              Est. 1998
            </span>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Crafting confidence since 1998. A quiet room, a sharp blade, and a
            quarter century of practice.
          </p>
          <div className="mt-2 flex gap-3">
            {SOCIAL_LINKS.map((social) => (
              <Link
                key={social.label}
                href={social.href}
                aria-label={`Follow us on ${social.label}`}
                className="flex size-10 items-center justify-center rounded-sm border border-border text-muted-foreground transition-all duration-300 hover:border-primary hover:text-primary"
              >
                <social.icon className="size-4" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-xs font-medium uppercase tracking-[0.3em] text-foreground">
            Opening Hours
          </h3>
          <dl className="flex flex-col gap-3 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Mon — Fri</dt>
              <dd>9:00 — 19:00</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Saturday</dt>
              <dd>10:00 — 18:00</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Sunday</dt>
              <dd>By appointment</dd>
            </div>
          </dl>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-xs font-medium uppercase tracking-[0.3em] text-foreground">
            Visit
          </h3>
          <address className="text-sm not-italic leading-relaxed text-muted-foreground">
            14 Savile Row
            <br />
            Mayfair, London W1S 3JN
            <br />
            United Kingdom
          </address>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-xs font-medium uppercase tracking-[0.3em] text-foreground">
            Contact
          </h3>
          <div className="flex flex-col gap-3 text-sm">
            <a
              href="tel:+442070000000"
              className="text-muted-foreground transition-colors duration-300 hover:text-primary"
            >
              +44 20 7000 0000
            </a>
            <a
              href="mailto:reservations@gentlemansatelier.com"
              className="text-muted-foreground transition-colors duration-300 hover:text-primary"
            >
              reservations@gentlemansatelier.com
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-6 text-xs text-muted-foreground sm:flex-row">
          <p>&copy; {new Date().getFullYear()} The Gentleman&apos;s Atelier. All rights reserved.</p>
          <p className="uppercase tracking-[0.3em]">Crafting Confidence Since 1998</p>
        </div>
      </div>
    </footer>
  )
}
