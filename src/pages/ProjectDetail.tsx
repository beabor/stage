import { projects, type Project } from '../data/profile'
import { ui } from '../data/ui'
import { useApp } from '../lib/i18n'
import { asset } from '../lib/router'
import Cover from '../components/Cover'
import Lab from '../components/Lab'

export default function ProjectDetail({ project: p }: { project: Project }) {
  const { t } = useApp()
  const next = projects[(projects.indexOf(p) + 1) % projects.length]
  return (
    <>
      <article className="wrap page detail">
        <a className="back" href="#projects">← {t(ui.allProjects)}</a>
        <h1>{t(p.title)}</h1>
        <p className="muted">{t(p.place)}, {p.period}</p>
        <div className="split">
          {p.detailImage
            ? <figure><img src={asset(p.detailImage.src)} alt={t(p.imageAlt ?? p.title)} /><figcaption className="muted">{t(p.detailImage.caption)}</figcaption></figure>
            : <Cover project={p} />}
          <div>
            <p className="metric"><b>{t(p.highlight.value)}</b> <span>{t(p.highlight.label)}</span></p>
            {p.story.map((s, i) => <section key={i}><h2>{t(s.heading)}</h2><p>{t(s.body)}</p></section>)}
            <p className="tags">{p.tags.map(t).join(', ')}</p>
          </div>
        </div>
        {p.results.length > 0 && <section><h2>{t(ui.results)}</h2><dl className="reads wide">{p.results.map((r, i) => <div key={i}><dt>{t(r.label)}</dt><dd>{r.value}</dd></div>)}</dl></section>}
        {p.gallery && p.gallery.length > 0 && <div className="cards">{p.gallery.map((g) => <figure key={g.src}><img src={asset(g.src)} alt={t(g.caption)} loading="lazy" /><figcaption className="muted">{t(g.caption)}</figcaption></figure>)}</div>}
      </article>
      <Lab id={p.lab} />
      <a className="next" href={`#project-${next.id}`}><span className="wrap"><small>{t(ui.next)}</small>{t(next.title)} →</span></a>
    </>
  )
}
