import { lazy, Suspense } from 'react'
import { methods } from '../data/method'
import { projects, type Project } from '../data/profile'
import { ui } from '../data/ui'
import { useApp } from '../lib/i18n'
import { asset } from '../lib/router'
import Cover from '../components/Cover'
import Lab from '../components/Lab'
import Molecule, { type MoleculeId } from '../components/Molecule'
import Quantities from '../components/Quantities'

/** Caricato solo quando serve: contiene il motore delle equazioni */
const Method = lazy(() => import('../components/Method'))

/** Progetti con una molecola accanto alle grandezze */
const molecule: Partial<Record<string, MoleculeId>> = { biomethane: 'methane', ammonia: 'ammonia', 'porous-bed': 'cyclohexane', 'gas-diffusion': 'butane' }

export default function ProjectDetail({ project: p }: { project: Project }) {
  const { t } = useApp()
  const mol = molecule[p.id]
  const next = projects[(projects.indexOf(p) + 1) % projects.length]
  return (
    <>
      <article className="wrap page detail">
        <a className="back" href="#projects">← {t(ui.allProjects)}</a>
        <h1>{t(p.title)}</h1>
        <p className="muted">{[t(p.place), p.period].filter(Boolean).join(', ')}</p>
        <div className="split">
          {p.detailImage
            ? <figure><img src={asset(p.detailImage.src)} alt={t(p.imageAlt ?? p.title)} /><figcaption className="muted">{t(p.detailImage.caption)}</figcaption></figure>
            : <Cover project={p} />}
          <div>
            <section><h2>{t(ui.principle)}</h2><p><b>{t(p.principle.name)}.</b> {t(p.principle.text)}</p></section>
            {p.story.map((s, i) => <section key={i}><h2>{t(s.heading)}</h2><p>{t(s.body)}</p></section>)}
            <p className="tags">{p.tags.map(t).join(', ')}</p>
          </div>
        </div>
        {p.quantities.length > 0 && <section><h2>{t(ui.quantities)}</h2><div className={mol ? 'with-molecule' : undefined}><Quantities items={p.quantities} explain />{mol && <Molecule id={mol} />}</div></section>}
        {p.gallery && p.gallery.length > 0 && <div className="cards">{p.gallery.map((g) => <figure key={g.src}><img src={asset(g.src)} alt={t(g.caption)} loading="lazy" /><figcaption className="muted">{t(g.caption)}</figcaption></figure>)}</div>}
        {methods[p.id] && <Suspense fallback={null}><Method id={p.id} /></Suspense>}
      </article>
      <Lab id={p.lab} />
      <a className="next" href={`#project-${next.id}`}><span className="wrap"><small>{t(ui.next)}</small>{t(next.title)} →</span></a>
    </>
  )
}
