import type { Project } from '../data/profile'
import { useApp } from '../lib/i18n'

/** Grandezze del progetto: prima il nome e il significato fisico, poi il valore in piccolo */
export default function Quantities({ items, explain }: { items: Project['quantities']; explain?: boolean }) {
  const { t } = useApp()
  return <dl className={explain ? 'quantities explain' : 'quantities'}>{items.map((q, i) => <div key={i}><dt>{t(q.name)}{explain && <small>{t(q.why)}</small>}</dt><dd>{t(q.value)}</dd></div>)}</dl>
}
