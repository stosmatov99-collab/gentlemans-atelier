'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { useState } from 'react'
import { SectionHeading, StaggerGroup, StaggerItem } from './motion-primitives'

const FAQS = [
  {
    question: 'Do I need to book in advance?',
    answer:
      'We strongly recommend it. Most chairs are reserved two to five days ahead, and weekend slots go quickly. Premium members enjoy priority booking, and we keep a small number of same-day slots for walk-ins each morning.',
  },
  {
    question: 'How long does each service take?',
    answer:
      'A luxury haircut is booked at 60 minutes, a classic shave at 45, and combined services at 90. We deliberately book more time than most shops — nothing here is rushed.',
  },
  {
    question: 'What if I am not sure what style suits me?',
    answer:
      'Every first visit begins with a consultation. Your barber will study your bone structure, hair texture, growth patterns, and daily routine before recommending anything. You will never be pushed toward a trend that will not work for you.',
  },
  {
    question: 'What does the Premium Membership include?',
    answer:
      'Unlimited haircuts, priority and reserved evening booking, a dedicated barber of your choice, complimentary hot towel finishes, and a quarterly grooming product allocation. Membership is limited to maintain availability.',
  },
  {
    question: 'What is your cancellation policy?',
    answer:
      'We ask for 24 hours notice. Appointments cancelled with less notice incur a 50% charge, as your time was reserved exclusively. Members may reschedule freely up to 6 hours before their slot.',
  },
]

function FaqItem({
  faq,
  isOpen,
  onToggle,
  index,
}: {
  faq: (typeof FAQS)[number]
  isOpen: boolean
  onToggle: () => void
  index: number
}) {
  return (
    <div className="border-b border-border">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`faq-panel-${index}`}
        className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors duration-300 hover:text-primary"
      >
        <span className="font-serif text-xl font-medium">{faq.question}</span>
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="shrink-0 text-primary"
        >
          <Plus className="size-5" aria-hidden="true" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`faq-panel-${index}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-6 pr-10 text-sm leading-relaxed text-muted-foreground">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="scroll-mt-20 py-28 md:py-36" aria-label="Frequently asked questions">
      <div className="mx-auto max-w-3xl px-6">
        <SectionHeading eyebrow="FAQ" title="Common questions" />
        <StaggerGroup className="mt-14">
          {FAQS.map((faq, i) => (
            <StaggerItem key={faq.question}>
              <FaqItem
                faq={faq}
                index={i}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  )
}
