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
      {([[ui.selected, main], [ui.other, other]] as const).map(([title, items], i) => items.length > 0 && (
        <div className="group" key={i}>
          <h2>{t(title)}</h2>
          <div className="rows">{items.map((p) => <ProjectCard key={p.id} project={p} row />)}</div>
        </div>
      ))}
    </section>
  )
}
