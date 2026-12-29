import { useState } from 'react'
import { categories, projects, type Category } from '../data/profile'
import { ui } from '../data/ui'
import { useApp } from '../lib/i18n'
import ProjectCard from '../components/ProjectCard'

export default function Projects() {
  const { t } = useApp()
  const [cat, setCat] = useState<Category | 'all'>('all')
  const list = projects.filter((p) => cat === 'all' || p.categories.includes(cat))
  const main = list.filter((p) => p.featured), other = list.filter((p) => !p.featured)
  return (
    <section className="wrap page">
      <div className="head">
        <h1>{t(ui.projects)}</h1>
        <div className="filters" role="group">
          <button aria-pressed={cat === 'all'} onClick={() => setCat('all')}>{t(ui.all)}</button>
          {categories.map((c) => <button key={c.id} aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>{t(c.label)}</button>)}
        </div>
      </div>
      <div className="cards">{main.map((p) => <ProjectCard key={p.id} project={p} />)}</div>
      {other.length > 0 && <div className="others"><h2>{t(ui.other)}</h2><div>{other.map((p) => <ProjectCard key={p.id} project={p} small />)}</div></div>}
    </section>
  )
}
