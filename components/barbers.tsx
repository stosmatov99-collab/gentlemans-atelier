'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { SectionHeading, StaggerGroup, StaggerItem } from './motion-primitives'

const BARBERS = [
  {
    name: 'Marcus Whitfield',
    role: 'Founder & Master Barber',
    specialty: 'Classic scissor work',
    years: '32 years',
    image: '/images/barber-1.png',
    alt: 'Marcus Whitfield, a distinguished master barber with a silver beard',
  },
  {
    name: 'Adrian Cole',
    role: 'Senior Barber',
    specialty: 'Contemporary fades',
    years: '14 years',
    image: '/images/barber-2.png',
    alt: 'Adrian Cole, a senior barber in a charcoal waistcoat holding scissors',
  },
  {
    name: 'Elena Marchetti',
    role: 'Master Barber',
    specialty: 'Straight-razor shaves',
    years: '19 years',
    image: '/images/barber-3.png',
    alt: 'Elena Marchetti, a master barber holding a straight razor',
  },
  {
    name: 'Theo Ramirez',
    role: 'Style Specialist',
    specialty: 'Beard architecture',
    years: '9 years',
    image: '/images/barber-4.png',
    alt: 'Theo Ramirez, a young barber with curly hair and a dark denim apron',
  },
]

export function Barbers() {
  return (
    <section id="barbers" className="scroll-mt-20 py-28 md:py-36" aria-label="Our barbers">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="The Craftsmen"
          title="In the hands of masters"
          description="Our chairs are held by barbers who treat the trade as a lifetime discipline — apprenticed, tested, and still learning."
        />

        <StaggerGroup className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {BARBERS.map((barber) => (
            <StaggerItem key={barber.name}>
              <motion.article whileHover="hover" className="group flex flex-col gap-5">
                <div className="relative aspect-[3/4] overflow-hidden rounded-lg">
                  <motion.div
                    variants={{ hover: { scale: 1.05 } }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={barber.image}
                      alt={barber.alt}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </motion.div>
                  <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-30" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-serif text-xl font-medium">{barber.name}</h3>
                  <p className="text-xs uppercase tracking-[0.25em] text-primary">
                    {barber.role}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {barber.specialty} &middot; {barber.years}
                  </p>
                </div>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  )
}
