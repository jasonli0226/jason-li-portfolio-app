import FadeIn from '../components/FadeIn'
import SectionHeading from '../components/SectionHeading'
import aboutCat from '../assets/about-cat.webp'
import { profile } from '../data/profile'

export default function About() {
  return (
    <section id="about" className="px-4 py-20 sm:py-28">
      <div className="page-wrap">
        <SectionHeading kicker="About" title="Who I am" />
        <div className="grid gap-10 sm:grid-cols-[auto_1fr] sm:items-start">
          <FadeIn>
            <img
              src={aboutCat}
              alt="A cat wearing glasses typing on a laptop, with green matrix-style code in the background"
              className="aspect-[2/3] w-48 rounded-2xl object-cover shadow-lg sm:w-64"
            />
          </FadeIn>
          <FadeIn delay={100}>
            <div className="space-y-5 text-base leading-relaxed text-[var(--text-soft)] sm:text-lg">
              <p>{profile.about}</p>
              <div className="grid gap-3 pt-4 text-sm sm:grid-cols-2">
                {profile.education.map((school) => (
                  <div key={school.school} className="surface-card p-4">
                    <p className="font-semibold text-[var(--text)]">
                      {school.school}
                    </p>
                    <ul className="mt-2 space-y-2 text-[var(--text-muted)]">
                      {school.degrees.map((d) => (
                        <li key={`${d.level}-${d.field}`}>
                          <p className="text-[var(--text)]">{d.level}</p>
                          <p>{d.field}</p>
                          <p className="text-xs text-[var(--text-muted)]">
                            {d.years}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
