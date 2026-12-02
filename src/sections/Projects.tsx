import { Award, Github } from 'lucide-react'
import FadeIn from '../components/FadeIn'
import ProjectCard from '../components/ProjectCard'
import SectionHeading from '../components/SectionHeading'
import { projects } from '../data/projects'
import type { Project, ProjectCategory } from '../data/projects'

const COMPACT_GROUPS: { category: ProjectCategory; label: string }[] = [
  { category: 'agentic', label: 'LLM, Agentic & Autonomous AI' },
  { category: 'aiot', label: 'AIoT & Predictive Maintenance' },
  { category: 'mlops', label: 'MLOps & Data Infrastructure' },
  { category: 'devtools', label: 'Developer Tooling & Security' },
]

// "Name: long description" -> "Name"; titles without a colon are kept whole.
function compactName(title: string) {
  const idx = title.indexOf(':')
  return idx > 0 ? title.slice(0, idx) : title
}

function CompactItem({ project }: { project: Project }) {
  return (
    <li className="surface-card flex flex-col gap-1 p-4 text-sm sm:flex-row sm:items-start sm:justify-between sm:gap-4">
      <div className="min-w-0">
        <p className="font-semibold text-[var(--text)]">
          {compactName(project.title)}
        </p>
        {project.summary && (
          <p className="mt-1 leading-relaxed text-[var(--text-soft)]">
            {project.summary}
          </p>
        )}
        {project.award && (
          <span className="mt-2 inline-flex w-fit items-center gap-1 rounded-full bg-[var(--accent)]/10 px-2.5 py-1 text-xs font-medium text-[var(--accent)]">
            <Award size={12} />
            {project.award}
          </span>
        )}
      </div>
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          aria-label={`${compactName(project.title)} on GitHub`}
          className="inline-flex shrink-0 items-center gap-1.5 text-[var(--accent)] hover:underline"
        >
          <Github className="h-4 w-4" />
          GitHub
        </a>
      )}
    </li>
  )
}

export default function Projects() {
  const featured = projects.filter((p) => p.featured)
  const flagship = featured.at(0)
  const otherFeatured = featured.slice(1)
  const compact = projects.filter((p) => !p.featured)

  return (
    <section id="projects" className="px-4 py-14 sm:py-20">
      <div className="page-wrap">
        <SectionHeading kicker="Projects" number="03." title="Featured work" />

        <div className="mb-16">
          {flagship && (
            <FadeIn>
              <ProjectCard project={flagship} variant="flagship" />
            </FadeIn>
          )}
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {otherFeatured.map((p, i) => (
              <FadeIn key={p.title} delay={(i * 100) as 0 | 100 | 200}>
                <ProjectCard project={p} />
              </FadeIn>
            ))}
          </div>
        </div>

        <h3 className="mb-8 text-2xl font-bold text-[var(--text)]">
          More projects
        </h3>
        {COMPACT_GROUPS.map(({ category, label }) => {
          const items = compact.filter((p) => p.category === category)
          if (items.length === 0) return null
          return (
            <div key={category} className="mb-10 last:mb-0">
              <p className="kicker mb-4">{label}</p>
              <ul className="grid gap-3 md:grid-cols-2">
                {items.map((p) => (
                  <CompactItem key={p.title} project={p} />
                ))}
              </ul>
            </div>
          )
        })}
      </div>
    </section>
  )
}
