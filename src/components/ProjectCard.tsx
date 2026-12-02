import { useRef } from 'react'
import type { MouseEvent } from 'react'
import { Award, Github } from 'lucide-react'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion'
import { Badge } from './ui/badge'
import { Button } from './ui/button'
import type { Project } from '../data/projects'

export type ProjectCardVariant = 'default' | 'flagship'

type Props = {
  project: Project
  variant?: ProjectCardVariant
}

export default function ProjectCard({ project, variant = 'default' }: Props) {
  const isFlagship = variant === 'flagship'
  const shouldReduceMotion = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const rotateX = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 })
  const rotateY = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 })
  const shineX = useMotionValue(50)
  const shineY = useMotionValue(40)
  const shine = useMotionTemplate`radial-gradient(420px circle at ${shineX}% ${shineY}%, color-mix(in oklab, var(--accent) 28%, transparent), transparent 55%)`

  function onMove(e: MouseEvent<HTMLDivElement>) {
    if (shouldReduceMotion || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    rotateX.set((0.5 - py) * 12)
    rotateY.set((px - 0.5) * 14)
    shineX.set(px * 100)
    shineY.set(py * 100)
  }

  function onLeave() {
    rotateX.set(0)
    rotateY.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={
        shouldReduceMotion
          ? undefined
          : { rotateX, rotateY, transformPerspective: 900 }
      }
      initial={
        shouldReduceMotion ? false : { opacity: 0, y: 28, filter: 'blur(8px)' }
      }
      whileInView={
        shouldReduceMotion
          ? undefined
          : { opacity: 1, y: 0, filter: 'blur(0px)' }
      }
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={
        'surface-card project-card relative flex h-full flex-col overflow-hidden p-6 ' +
        (isFlagship
          ? 'border-[var(--accent)]/40 ring-1 ring-[var(--accent)]/20'
          : '')
      }
    >
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden
          className="project-shine pointer-events-none absolute inset-0"
          style={{ background: shine }}
        />
      )}
      <div className="relative">
        <h3
          className={
            'font-semibold text-[var(--text)] ' +
            (isFlagship ? 'text-xl' : 'text-lg')
          }
        >
          {project.title}
        </h3>
        {project.award && (
          <span className="mt-3 inline-flex w-fit items-center gap-1 rounded-full bg-[var(--accent)]/10 px-2.5 py-1 text-xs font-medium text-[var(--accent)]">
            <Award size={12} />
            {project.award}
          </span>
        )}
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--text-soft)]">
          {project.bullets.map((b, idx) => (
            <li key={idx}>{b}</li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.badges.map((b) => (
            <Badge
              key={b}
              variant="outline"
              className="border-[var(--chip-line)] text-[var(--text-soft)]"
            >
              {b}
            </Badge>
          ))}
        </div>
        {project.github && (
          <div className="mt-5">
            <Button
              asChild
              size="sm"
              variant={isFlagship ? 'default' : 'outline'}
            >
              <a href={project.github} target="_blank" rel="noreferrer">
                <Github className="mr-2 h-4 w-4" />
                View on GitHub
              </a>
            </Button>
          </div>
        )}
      </div>
    </motion.div>
  )
}
