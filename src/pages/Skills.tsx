import { projects, skills } from '../data/profile'
import { ui } from '../data/ui'
import { useApp } from '../lib/i18n'

export default function Skills() {
  const { t } = useApp()
  return (
    <section className="wrap page">
      <h1>{t(ui.skills)}</h1>
      <div className="skills">
        {skills.map((s, i) => (
          <div key={i}>
            <h2>{t(s.area)}</h2>
            <ul>{s.items.map((x, j) => <li key={j}>{t(x)}</li>)}</ul>
            {s.projects && <p className="used"><span className="muted">{t(ui.usedIn)}</span>{s.projects.map((id) => { const p = projects.find((q) => q.id === id); return p && <a key={id} href={`#project-${id}`}>{t(p.title)}</a> })}</p>}
          </div>
        ))}
      </div>
    </section>
  )
}
