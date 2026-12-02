import { BadgeCheck, Github } from 'lucide-react'
import { Button } from '../components/ui/button'
import AuroraBackdrop from '../components/AuroraBackdrop'
import WordReveal, { RiseIn } from '../components/WordReveal'
import aboutCat from '../assets/about-cat.webp'
import { profile } from '../data/profile'
import { dliCredential } from '../data/awards'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative isolate overflow-hidden px-4 pt-20 pb-14 sm:pt-28 sm:pb-20"
    >
      <AuroraBackdrop />
      <div
        aria-hidden
        className="hero-sweep pointer-events-none absolute inset-0 -z-10"
      />
      <div className="page-wrap grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">
        <div>
          <RiseIn>
            <p className="mb-4 font-mono text-sm text-[var(--accent)]">
              Portfolio
            </p>
          </RiseIn>
          <h1 className="text-5xl leading-[0.95] font-extrabold tracking-tight text-[var(--text)] sm:text-7xl lg:text-[5.5rem]">
            <WordReveal text={profile.name} delay={0.08} />
          </h1>
          <RiseIn delay={0.42}>
            <p className="mt-5 text-xl font-semibold gradient-text gradient-shimmer sm:text-3xl">
              {profile.title}
            </p>
          </RiseIn>
          <RiseIn delay={0.5}>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/50 bg-[var(--accent)]/10 px-3 py-1.5 text-sm font-medium text-[var(--accent)]">
              <BadgeCheck className="h-4 w-4 shrink-0" aria-hidden />
              {dliCredential}
            </p>
          </RiseIn>
          <RiseIn delay={0.55}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--text-soft)] sm:text-lg">
              {profile.summary}
            </p>
          </RiseIn>
          <RiseIn delay={0.8}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-[var(--accent)] bg-transparent font-mono text-[var(--accent)] hover:bg-[var(--accent)]/10 hover:text-[var(--accent)] dark:border-[var(--accent)] dark:bg-transparent"
              >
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
        <RiseIn delay={0.5} className="justify-self-center lg:justify-self-end">
          <img
            src={aboutCat}
            alt="A cat wearing glasses typing on a laptop, with green matrix-style code in the background"
            className="mx-auto aspect-[2/3] w-64 rounded-2xl object-cover shadow-2xl ring-1 ring-[var(--chip-line)] sm:w-72 lg:mx-0 lg:w-[min(28rem,calc((100svh-9rem)*2/3))]"
          />
        </RiseIn>
      </div>
    </section>
  )
}
