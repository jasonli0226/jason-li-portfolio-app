import { motion, useReducedMotion, type Variants } from 'framer-motion'
import { BadgeCheck } from 'lucide-react'
import { Badge } from '../components/ui/badge'
import FadeIn from '../components/FadeIn'
import SectionHeading from '../components/SectionHeading'
import { skillCategories } from '../data/skills'

const chipContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.03 } },
}

const chipItem: Variants = {
  hidden: { opacity: 0, y: 6 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: 'easeOut' as const },
  },
}

export default function Skills() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section id="skills" className="px-4 py-14 sm:py-20">
      <div className="page-wrap">
        <SectionHeading
          kicker="Skills"
          number="04."
          title="Technical expertise"
        />
        <div className="grid gap-6 sm:grid-cols-2">
          {skillCategories.map((category, i) => {
            const Icon = category.icon
            return (
              <FadeIn
                key={category.title}
                delay={((i % 2) * 100) as 0 | 100}
                className={category.featured ? 'sm:col-span-2' : undefined}
              >
                <div
                  className={
                    'surface-card h-full p-6' +
                    (category.featured
                      ? ' border-[var(--chip-line)] bg-gradient-to-br from-[var(--accent)]/10 via-transparent to-transparent sm:p-8'
                      : '')
                  }
                >
                  <div className="mb-4 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--accent)]/10 text-[var(--accent)]">
                      <Icon size={20} />
                    </div>
                    <h3 className="text-lg font-semibold text-[var(--text)]">
                      {category.title}
                    </h3>
                  </div>
                  <motion.div
                    className="flex flex-wrap gap-2"
                    variants={chipContainer}
                    initial={shouldReduceMotion ? false : 'hidden'}
                    whileInView="visible"
                    viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                  >
                    {category.items.map((item) => (
                      <motion.div key={item} variants={chipItem}>
                        <Badge
                          variant="outline"
                          className="border-[var(--chip-line)] text-[var(--text-soft)]"
                        >
                          {item}
                        </Badge>
                      </motion.div>
                    ))}
                  </motion.div>
                  {category.credential && (
                    <p className="mt-6 flex items-center gap-2 border-t border-[var(--line)] pt-4 text-sm font-medium text-[var(--text)]">
                      <BadgeCheck
                        size={18}
                        className="shrink-0 text-[var(--accent)]"
                      />
                      {category.credential}
                    </p>
                  )}
                </div>
              </FadeIn>
            )
          })}
        </div>
      </div>
    </section>
  )
}
