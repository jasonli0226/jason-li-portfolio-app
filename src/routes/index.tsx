import { createFileRoute } from '@tanstack/react-router'
import { Suspense, lazy } from 'react'
import { useViewMode } from '../context/ViewModeContext'
import About from '../sections/About'
import Awards from '../sections/Awards'
import Contact from '../sections/Contact'
import Experience from '../sections/Experience'
import Hero from '../sections/Hero'
import Projects from '../sections/Projects'
import Research from '../sections/Research'
import Skills from '../sections/Skills'

const DioramaExperience = lazy(() => import('../diorama/DioramaExperience'))

export const Route = createFileRoute('/')({ component: HomePage })

function DioramaLoadingFallback() {
  return (
    <div className="flex h-dvh w-screen flex-col items-center justify-center gap-3 bg-[var(--bg-base)] font-mono text-sm text-[var(--text-soft)]">
      <span className="inline-block h-2.5 w-2.5 animate-pulse rounded-full bg-[var(--accent)] shadow-[0_0_12px_var(--accent)]" />
      <span>Booting 3D AI Lab…</span>
    </div>
  )
}

function HomePage() {
  const { viewMode } = useViewMode()

  if (viewMode === '3d') {
    return (
      <main className="h-dvh w-screen overflow-hidden">
        <Suspense fallback={<DioramaLoadingFallback />}>
          <DioramaExperience />
        </Suspense>
      </main>
    )
  }

  return (
    <main>
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Research />
      <Awards />
      <Contact />
    </main>
  )
}
