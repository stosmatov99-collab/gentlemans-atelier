'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Reveal } from './motion-primitives'

const SERVICES = [
  'Luxury Haircut',
  'Classic Shave',
  'Beard Design',
  'Hot Towel Experience',
  'Hair Treatment',
  'Premium Membership',
]

const BARBERS = [
  'No preference',
  'Marcus Whitfield',
  'Adrian Cole',
  'Elena Marchetti',
  'Theo Ramirez',
]

const TIMES = ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00']

const inputClasses =
  'w-full rounded-sm border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors duration-300 focus:border-primary focus:outline-none'

const labelClasses = 'mb-2 block text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground'

export function Booking() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="booking" className="scroll-mt-20 border-y border-border bg-card py-28 md:py-36" aria-label="Book an appointment">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-16 px-6 lg:grid-cols-12">
        <Reveal className="flex flex-col gap-6 lg:col-span-5">
          <span className="text-xs font-medium uppercase tracking-[0.35em] text-primary">
            Reservations
          </span>
          <h2 className="font-serif text-4xl font-medium leading-tight text-balance md:text-5xl">
            Reserve your chair
          </h2>
          <p className="text-base leading-relaxed text-muted-foreground text-pretty">
            Tell us what you need and who you&apos;d like in your corner.
            We&apos;ll confirm within the hour during opening times — and we
            always hold your chair for ten minutes past your slot.
          </p>
          <dl className="mt-4 flex flex-col gap-4 border-t border-border pt-8 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Monday — Friday</dt>
              <dd className="text-foreground">9:00 — 19:00</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Saturday</dt>
              <dd className="text-foreground">10:00 — 18:00</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Sunday</dt>
              <dd className="text-foreground">By appointment</dd>
            </div>
          </dl>
        </Reveal>

        <Reveal delay={0.15} className="lg:col-span-7">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="flex h-full min-h-96 flex-col items-center justify-center gap-4 rounded-lg border border-primary/30 bg-background p-10 text-center"
                role="status"
              >
                <CheckCircle2 className="size-10 text-primary" aria-hidden="true" />
                <h3 className="font-serif text-3xl font-medium">Request received</h3>
                <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
                  Thank you. A member of the atelier will confirm your
                  appointment shortly. We look forward to welcoming you.
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4 }}
                onSubmit={handleSubmit}
                className="grid grid-cols-1 gap-6 rounded-lg border border-border bg-background p-8 sm:grid-cols-2 md:p-10"
              >
                <div>
                  <label htmlFor="name" className={labelClasses}>Name</label>
                  <input id="name" name="name" type="text" required placeholder="James Sterling" className={inputClasses} />
                </div>
                <div>
                  <label htmlFor="phone" className={labelClasses}>Phone</label>
                  <input id="phone" name="phone" type="tel" required placeholder="+1 (555) 000-0000" className={inputClasses} />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="email" className={labelClasses}>Email</label>
                  <input id="email" name="email" type="email" required placeholder="james@example.com" className={inputClasses} />
                </div>
                <div>
                  <label htmlFor="service" className={labelClasses}>Service</label>
                  <select id="service" name="service" required className={inputClasses} defaultValue="">
                    <option value="" disabled>Select a service</option>
                    {SERVICES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="barber" className={labelClasses}>Preferred barber</label>
                  <select id="barber" name="barber" className={inputClasses} defaultValue="No preference">
                    {BARBERS.map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="date" className={labelClasses}>Date</label>
                  <input id="date" name="date" type="date" required className={inputClasses} />
                </div>
                <div>
                  <label htmlFor="time" className={labelClasses}>Time</label>
                  <select id="time" name="time" required className={inputClasses} defaultValue="">
                    <option value="" disabled>Select a time</option>
                    {TIMES.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="message" className={labelClasses}>Message <span className="normal-case tracking-normal text-muted-foreground/60">(optional)</span></label>
                  <textarea id="message" name="message" rows={4} placeholder="Anything we should know before your visit?" className={`${inputClasses} resize-none`} />
                </div>
                <div className="sm:col-span-2">
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    className="w-full rounded-sm bg-primary px-8 py-4 text-sm font-medium tracking-wide text-primary-foreground transition-all duration-300 hover:brightness-110"
                  >
                    Request Appointment
                  </motion.button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  )
}
