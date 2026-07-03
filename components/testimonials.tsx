import { Star } from 'lucide-react'
import { SectionHeading, StaggerGroup, StaggerItem } from './motion-primitives'

const TESTIMONIALS = [
  {
    quote:
      'I have been going to barbershops for thirty years. This is the first one where I stopped giving instructions — Marcus simply knows. The straight-razor shave is the best hour of my month.',
    name: 'Jonathan Pierce',
    detail: 'Client since 2011',
  },
  {
    quote:
      'Adrian rebuilt my haircut from scratch after years of bad fades elsewhere. He explained every decision — why this length, why this line. It grew out perfectly for eight weeks.',
    name: 'David Okafor',
    detail: 'Client since 2019',
  },
  {
    quote:
      'The membership pays for itself. Priority evening slots, the same chair every time, and Elena remembers exactly how my beard sits. It feels less like an appointment and more like a standing ritual.',
    name: 'Miles Thornton',
    detail: 'Premium member',
  },
]

export function Testimonials() {
  return (
    <section className="py-28 md:py-36" aria-label="Client testimonials">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Testimonials"
          title="What our clients say"
        />

        <StaggerGroup className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <StaggerItem key={t.name}>
              <figure className="flex h-full flex-col gap-6 rounded-lg border border-border bg-card p-8 transition-colors duration-500 hover:border-primary/40">
                <div className="flex gap-1" aria-label="Five star rating">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-4 fill-primary text-primary" aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="flex-1 text-sm leading-relaxed text-muted-foreground">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="flex flex-col gap-0.5 border-t border-border pt-5">
                  <span className="font-serif text-lg font-medium text-foreground">
                    {t.name}
                  </span>
                  <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
                    {t.detail}
                  </span>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  )
}
