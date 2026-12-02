import FadeIn from '../components/FadeIn'
import SectionHeading from '../components/SectionHeading'
import { profile } from '../data/profile'

export default function About() {
  return (
    <section id="about" className="px-4 py-14 sm:py-20">
      <div className="page-wrap">
        <SectionHeading kicker="About" number="01." title="Who I am" />
        <FadeIn>
          <div className="space-y-8 text-base leading-relaxed text-[var(--text-soft)] sm:text-lg">
            <p className="max-w-3xl">{profile.about}</p>
            {profile.education.map((school) => (
              <div key={school.school} className="surface-card p-5 sm:p-6">
                <p className="text-lg font-semibold text-[var(--text)]">
                  {school.school}
                </p>
                <ul className="mt-4 grid gap-6 text-sm text-[var(--text-muted)] sm:grid-cols-2">
                  {school.degrees.map((d) => (
                    <li
                      key={`${d.level}-${d.field}`}
                      className="border-l-2 border-[var(--accent)]/40 pl-4"
                    >
                      <p className="text-base text-[var(--text)]">{d.level}</p>
                      <p>{d.field}</p>
                      <p className="mt-1 text-xs text-[var(--text-muted)]">
                        {d.years}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
