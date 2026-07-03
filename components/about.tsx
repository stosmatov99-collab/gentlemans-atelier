import Image from 'next/image'
import { Reveal } from './motion-primitives'

export function About() {
  return (
    <section id="about" className="scroll-mt-20 border-y border-border bg-card py-28 md:py-36" aria-label="About the atelier">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-12">
        <div className="relative lg:col-span-5">
          <Reveal className="relative aspect-[4/5] overflow-hidden rounded-lg">
            <Image
              src="/images/about-craft.png"
              alt="A master barber's hands sharpening a straight razor on a leather strop"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
          </Reveal>
          <Reveal
            delay={0.2}
            className="absolute -bottom-10 -right-4 hidden w-48 overflow-hidden rounded-lg border-4 border-card shadow-2xl md:block lg:-right-10"
          >
            <div className="relative aspect-square">
              <Image
                src="/images/about-tools.png"
                alt="Premium barber tools arranged on dark slate"
                fill
                sizes="192px"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal className="flex flex-col gap-6">
            <span className="text-xs font-medium uppercase tracking-[0.35em] text-primary">
              The Atelier
            </span>
            <h2 className="font-serif text-4xl font-medium leading-tight text-balance md:text-5xl">
              Twenty-five years of quiet obsession
            </h2>
            <div className="flex flex-col gap-5 text-base leading-relaxed text-muted-foreground">
              <p>
                In 1998, a single chair and a strong conviction: that a haircut
                is not a transaction but a craft — learned slowly, practiced
                daily, and never finished. That chair became The
                Gentleman&apos;s Atelier.
              </p>
              <p>
                We still sharpen our razors on leather. We still measure twice
                and cut once. But tradition here is not nostalgia — it&apos;s a
                standard. Every technique we keep has earned its place, and
                every innovation we adopt must prove it belongs.
              </p>
              <p>
                What we sell is not a haircut. It is forty-five minutes of
                undivided expertise, and the quiet confidence you carry out the
                door.
              </p>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-8 border-t border-border pt-8">
              {[
                { value: '1998', label: 'Founded' },
                { value: '12', label: 'Master barbers' },
                { value: '3', label: 'Cities' },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col gap-1">
                  <span className="font-serif text-3xl font-medium text-foreground">
                    {stat.value}
                  </span>
                  <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
