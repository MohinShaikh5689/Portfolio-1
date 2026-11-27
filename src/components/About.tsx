import { EDUCATION, EMAIL, GITHUB, JOBS, LINKEDIN, RESUME, SKILLS } from '../data'
import type { Skill } from '../data'

export function Experience() {
  return (
    <section className="exp wrap" id="experience" data-zone="base" aria-labelledby="exp-title">
      <p className="eyebrow">02 — Experience</p>
      <h2 className="display" id="exp-title">Where I’ve shipped.</h2>

      <ol className="jobs">
        {JOBS.map((j) => (
          <li className="job" key={j.org}>
            <div className="job__meta">
              <span className="job__when">{j.when}</span>
              {j.current && <span className="job__now">Current</span>}
              <span className="job__where">{j.where}</span>
            </div>
            <div className="job__main">
              <h3>{j.role}</h3>
              <p className="job__org" translate="no">{j.org}</p>
              <ul className="job__points">
                {j.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
              <ul className="tags" aria-label={`Tools at ${j.org}`}>
                {j.tags.map((t) => <li key={t} translate="no">{t}</li>)}
              </ul>
            </div>
          </li>
        ))}
        <li className="job job--edu">
          <div className="job__meta">
            <span className="job__when">{EDUCATION.when}</span>
            <span className="job__where">Education</span>
          </div>
          <div className="job__main">
            <h3>{EDUCATION.degree}</h3>
            <p className="job__org">{EDUCATION.school}</p>
            <p className="job__grade">{EDUCATION.grade}</p>
          </div>
        </li>
      </ol>
    </section>
  )
}

function luminance(hex: string) {
  const n = parseInt(hex, 16)
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const s = v / 255
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4)
  })
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]
}

function SkillChip({ skill }: { skill: Skill }) {
  const icon = skill.icon
  // Brand colours that would vanish on the dark page fall back to the ink colour.
  const fill = icon ? (luminance(icon.hex) < 0.06 ? 'var(--ink)' : `#${icon.hex}`) : undefined
  return (
    <li className="skill" translate="no">
      {icon ? (
        <svg className="skill__icon" viewBox="0 0 24 24" aria-hidden="true" style={{ fill }}>
          <path d={icon.path} />
        </svg>
      ) : (
        <span className="skill__dot" aria-hidden="true" />
      )}
      {skill.name}
    </li>
  )
}

export function Skills() {
  const total = SKILLS.reduce((n, g) => n + g.skills.length, 0)
  return (
    <section className="skills wrap" id="skills" data-zone="base" aria-labelledby="skills-title">
      <p className="eyebrow">05 — Skills</p>
      <h2 className="display" id="skills-title">{total} tools, <em>one through-line:</em><br />make it work on a real device.</h2>
      <div className="skills__grid">
        {SKILLS.map((g) => (
          <article className={`skillset${g.wide ? ' skillset--wide' : ''}`} key={g.group}>
            <header className="skillset__head">
              <h3>{g.group}</h3>
              <span className="skillset__count">{String(g.skills.length).padStart(2, '0')}</span>
            </header>
            <p className="skillset__blurb">{g.blurb}</p>
            <ul className="skillset__list">
              {g.skills.map((s) => <SkillChip skill={s} key={s.name} />)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

export function Contact() {
  return (
    <section className="contact wrap" id="contact" data-zone="base" aria-labelledby="contact-title">
      <p className="eyebrow">08 — Contact</p>
      <h2 className="contact__big" id="contact-title">
        <a href={`mailto:${EMAIL}`}>Let’s build<br />something <em>loud.</em></a>
      </h2>
      <ul className="contact__links">
        <li><a href={`mailto:${EMAIL}`}>Email me ↗</a></li>
        <li><a href={GITHUB} target="_blank" rel="noopener">GitHub ↗</a></li>
        <li><a href={LINKEDIN} target="_blank" rel="noopener">LinkedIn ↗</a></li>
        <li><a href={RESUME} target="_blank" rel="noopener">Download resume (PDF) ↗</a></li>
      </ul>
      <footer className="foot">
        <span>© 2026 Mohin Shaikh · Mumbai</span>
        <span>Built in React. App screens are my own builds.</span>
      </footer>
    </section>
  )
}
