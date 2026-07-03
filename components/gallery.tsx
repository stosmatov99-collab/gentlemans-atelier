'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { SectionHeading, StaggerGroup, StaggerItem } from './motion-primitives'

const GALLERY = [
  {
    src: '/images/gallery-1.png',
    alt: 'Barber giving a precise haircut with scissors',
    ratio: 'aspect-[3/4]',
  },
  {
    src: '/images/gallery-2.png',
    alt: 'Hot towel treatment on a client in a vintage barber chair',
    ratio: 'aspect-[4/3]',
  },
  {
    src: '/images/gallery-3.png',
    alt: 'Straight razor shave in progress under warm light',
    ratio: 'aspect-[3/4]',
  },
  {
    src: '/images/gallery-4.png',
    alt: 'Row of vintage leather barber chairs with brass details and antique mirrors',
    ratio: 'aspect-[4/3]',
  },
  {
    src: '/images/gallery-5.png',
    alt: 'Close-up of beard trimming and shaping',
    ratio: 'aspect-[3/4]',
  },
  {
    src: '/images/gallery-6.png',
    alt: 'Premium grooming products on a dark marble shelf',
    ratio: 'aspect-[4/3]',
  },
]

export function Gallery() {
  return (
    <section id="gallery" className="scroll-mt-20 border-y border-border bg-card py-28 md:py-36" aria-label="Gallery">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Gallery"
          title="The work speaks quietly"
          description="Moments from the chair — the rituals, the tools, and the room where it all happens."
        />

        <StaggerGroup className="mt-16 columns-1 gap-6 sm:columns-2 lg:columns-3 [&>*]:mb-6">
          {GALLERY.map((item) => (
            <StaggerItem key={item.src} className="break-inside-avoid">
              <motion.figure
                whileHover="hover"
                className={`group relative overflow-hidden rounded-lg ${item.ratio}`}
              >
                <motion.div
                  variants={{ hover: { scale: 1.06 } }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </motion.div>
                <div className="pointer-events-none absolute inset-0 bg-background/25 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </motion.figure>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  )
}
