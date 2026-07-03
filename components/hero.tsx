'use client'

import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

const EASE = [0.22, 1, 0.36, 1] as const

const TRUST_ITEMS = [
  { value: '4.9', label: 'Average rating', stars: true },
  { value: '5,000+', label: 'Happy clients' },
  { value: '25', label: 'Years of craft' },
]

export function Hero() {
  return (
    <section className="relative flex min-h-svh items-end overflow-hidden" aria-label="Introduction">
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.08, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.8, ease: EASE }}
      >
        <Image
          src="/images/hero.png"
          alt="Warmly lit luxury barbershop interior with a vintage leather chair"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-transparent" />
      </motion.div>

      <div className="relative mx-auto w-full max-w-6xl px-6 pb-20 pt-40 md:pb-28">
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
          className="mb-6 text-xs font-medium uppercase tracking-[0.4em] text-primary"
        >
          Crafting Confidence Since 1998
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.45, ease: EASE }}
          className="max-w-3xl font-serif text-5xl font-medium leading-[1.05] text-balance md:text-7xl"
        >
          The modern gentleman deserves exceptional craftsmanship
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6, ease: EASE }}
          className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground text-pretty md:text-lg"
        >
          Every cut is a considered composition — measured, deliberate, and
          finished by hand. We practice the old disciplines with a modern eye,
          so you leave sharper than you arrived.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.75, ease: EASE }}
          className="mt-10 flex flex-col gap-4 sm:flex-row"
        >
          <Link
            href="#booking"
            className="group inline-flex items-center justify-center rounded-sm bg-primary px-8 py-4 text-sm font-medium tracking-wide text-primary-foreground transition-all duration-300 hover:brightness-110"
          >
            Book Appointment
          </Link>
          <Link
            href="#services"
            className="inline-flex items-center justify-center rounded-sm border border-foreground/25 px-8 py-4 text-sm font-medium tracking-wide text-foreground transition-all duration-300 hover:border-primary hover:text-primary"
          >
            Explore Services
          </Link>
        </motion.div>

        <motion.ul
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.9, ease: EASE }}
          className="mt-14 flex flex-wrap items-center gap-x-12 gap-y-6 border-t border-border pt-8"
        >
          {TRUST_ITEMS.map((item) => (
            <li key={item.label} className="flex flex-col gap-1">
              <span className="flex items-center gap-2 font-serif text-2xl font-medium text-foreground">
                {item.value}
                {item.stars ? (
                  <span className="flex items-center gap-0.5" aria-label="Five star rating">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="size-3.5 fill-primary text-primary" aria-hidden="true" />
                    ))}
                  </span>
                ) : null}
              </span>
              <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
                {item.label}
              </span>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
