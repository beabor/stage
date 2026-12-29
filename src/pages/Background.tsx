import { certifications, education, experience, volunteering, type Entry } from '../data/profile'
import { ui } from '../data/ui'
import { useApp } from '../lib/i18n'

function Timeline({ items }: { items: Entry[] }) {
  const { t } = useApp()
  return <ol className="timeline">{items.map((e, i) => <li key={i}><p className="when">{e.period}</p><h3>{t(e.title)}</h3><p className="muted">{t(e.org)}</p>{e.body && <p>{t(e.body)}</p>}</li>)}</ol>
}
export default function Background() {
  const { t } = useApp()
  return (
    <section className="tint page full"><div className="wrap">
      <h1>{t(ui.background)}</h1>
      <div className="two">
        <div><h2>{t(ui.experience)}</h2><Timeline items={experience} /></div>
        <div><h2>{t(ui.education)}</h2><Timeline items={education} /></div>
      </div>
      <div className="two extra">
        {([[ui.volunteering, volunteering], [ui.certifications, certifications]] as const).map(([h, list], i) => (
          <div key={i}><h2>{t(h)}</h2>{list.map((c, j) => <p key={j}><b>{t(c.title)}</b><br /><span className="muted">{t(c.detail)}</span></p>)}</div>
        ))}
      </div>
    </div></section>
  )
}
