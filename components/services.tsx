'use client'

import { motion } from 'framer-motion'
import {
  Scissors,
  Feather,
  PenTool,
  Flame,
  Droplets,
  Crown,
} from 'lucide-react'
import { SectionHeading, StaggerGroup, StaggerItem } from './motion-primitives'

const SERVICES = [
  {
    icon: Scissors,
    title: 'Luxury Haircut',
    price: 'From $85',
    description:
      'A precision cut tailored to your bone structure, hair texture, and lifestyle. Finished with a hot lather neck shave.',
  },
  {
    icon: Feather,
    title: 'Classic Shave',
    price: 'From $70',
    description:
      'The traditional straight-razor ritual — pre-shave oils, layered hot towels, and a cold-towel close.',
  },
  {
    icon: PenTool,
    title: 'Beard Design',
    price: 'From $55',
    description:
      'Architectural shaping and detailing that works with your growth pattern, sealed with conditioning oil.',
  },
  {
    icon: Flame,
    title: 'Hot Towel Experience',
    price: 'From $45',
    description:
      'A restorative facial ritual of steamed towels, eucalyptus, and pressure-point massage. Pure decompression.',
  },
  {
    icon: Droplets,
    title: 'Hair Treatment',
    price: 'From $65',
    description:
      'Scalp analysis and bespoke treatment — deep conditioning, exfoliation, and strengthening therapies.',
  },
  {
    icon: Crown,
    title: 'Premium Membership',
    price: '$180 / mo',
    description:
      'Unlimited cuts, priority booking, reserved evening hours, and complimentary grooming products.',
  },
]

export function Services() {
  return (
    <section id="services" className="scroll-mt-20 py-28 md:py-36" aria-label="Services">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Services"
          title="Rituals, not appointments"
          description="Each service is unhurried by design. We book generous time so nothing is rushed and every detail is deliberate."
        />

        <StaggerGroup className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <StaggerItem key={service.title} className="bg-background">
              <motion.article
                whileHover={{ backgroundColor: 'rgba(201, 162, 39, 0.04)' }}
                transition={{ duration: 0.35 }}
                className="group flex h-full flex-col gap-5 p-8 md:p-10"
              >
                <service.icon
                  className="size-6 text-primary transition-transform duration-500 group-hover:-translate-y-1"
                  aria-hidden="true"
                />
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-serif text-2xl font-medium">{service.title}</h3>
                  <span className="shrink-0 text-xs uppercase tracking-[0.2em] text-primary">
                    {service.price}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  )
}
