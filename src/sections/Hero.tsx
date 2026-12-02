import { Github } from 'lucide-react'
import { Button } from '../components/ui/button'
import AuroraBackdrop from '../components/AuroraBackdrop'
import WordReveal, { RiseIn } from '../components/WordReveal'
import { profile } from '../data/profile'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative isolate overflow-hidden px-4 pt-24 pb-20 sm:pt-32 sm:pb-28"
    >
      <AuroraBackdrop />
      <div
        aria-hidden
        className="hero-sweep pointer-events-none absolute inset-0 -z-10"
      />
      <div className="page-wrap">
        <RiseIn>
          <p className="kicker mb-4">Portfolio</p>
        </RiseIn>
        <h1 className="text-4xl font-extrabold tracking-tight text-[var(--text)] sm:text-6xl lg:text-7xl">
          <WordReveal text={profile.name} delay={0.08} />
        </h1>
        <RiseIn delay={0.42}>
          <p className="mt-4 text-lg font-semibold gradient-text gradient-shimmer sm:text-2xl">
            {profile.title}
          </p>
        </RiseIn>
        <RiseIn delay={0.55}>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-[var(--text-soft)] sm:text-lg">
            {profile.summary}
          </p>
        </RiseIn>
        <RiseIn delay={0.68}>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
            {profile.subtitle}
          </p>
        </RiseIn>
        <RiseIn delay={0.8}>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <a href="#projects">View Projects</a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="#contact">Contact Me</a>
            </Button>
            <Button asChild variant="ghost" size="lg" aria-label="GitHub">
              <a href={profile.links.github} target="_blank" rel="noreferrer">
                <Github className="mr-2 h-4 w-4" />
                GitHub
              </a>
            </Button>
          </div>
        </RiseIn>
      </div>
    </section>
  )
}
