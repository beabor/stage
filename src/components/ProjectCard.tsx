import type { Project } from '../data/profile'
import { ui } from '../data/ui'
import { useApp } from '../lib/i18n'
import Cover from './Cover'
import Quantities from './Quantities'

/** Scheda compatta (pagina iniziale) oppure riga completa con le grandezze (pagina Progetti) */
export default function ProjectCard({ project: p, row }: { project: Project; row?: boolean }) {
  const { t } = useApp()
  return (
    <article className={row ? 'card row-card' : 'card'}>
      <Cover project={p} />
      <div>
        {row && <p className="tags">{t(p.place)}</p>}
        <h3><a href={`#project-${p.id}`}>{t(p.title)}</a></h3>
        <p className="muted">{t(p.summary)}</p>
        <p className="principle"><b>{t(p.principle.name)}.</b> {t(p.principle.text)}</p>
        {row && p.quantities.length > 0 && <Quantities items={p.quantities} />}
        <p className="tags">{p.tags.map(t).join(', ')}</p>
        {row && <p className="more" aria-hidden="true">{t(ui.readProject)} →</p>}
      </div>
    </article>
  )
}
