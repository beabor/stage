import type { Project } from '../data/profile'
import { useApp } from '../lib/i18n'
import Cover from './Cover'

export default function ProjectCard({ project: p, small }: { project: Project; small?: boolean }) {
  const { t } = useApp()
  return (
    <article className={small ? 'card small' : 'card'}>
      <Cover project={p} />
      <div>
        <h3><a href={`#project-${p.id}`}>{t(p.title)}</a></h3>
        <p className="muted">{t(p.summary)}</p>
        <p className="metric"><b>{t(p.highlight.value)}</b> <span>{t(p.highlight.label)}</span></p>
        <p className="tags">{p.tags.map(t).join(', ')}</p>
      </div>
    </article>
  )
}
