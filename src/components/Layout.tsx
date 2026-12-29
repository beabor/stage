import { useEffect, useState, type ReactNode } from 'react'
import { company, person, site, type Lang, type StyleName } from '../data/profile'
import { ui } from '../data/ui'
import { useApp } from '../lib/i18n'

/** Il selettore di stile appare solo in sviluppo (npm run dev) e nell'anteprima, mai nel sito pubblicato. */
const PREVIEW = import.meta.env.DEV || import.meta.env.MODE === 'preview'

export default function Layout({ route, children }: { route: string; children: ReactNode }) {
  const { t, lang, setLang, style, setStyle } = useApp()
  const [open, setOpen] = useState(false)
  useEffect(() => setOpen(false), [route])
  const active = route.startsWith('project-') ? 'projects' : route
  const links = [['projects', ui.projects], ['background', ui.background], ['skills', ui.skills], ['resume', ui.resume], ['contact', ui.contact]] as const
  const nav = <>
    {links.map(([id, label]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'page' : undefined}>{t(label)}</a>)}
    {site.showCompanyPage && <a className="for" href="#syntetica" aria-current={active === 'syntetica' ? 'page' : undefined}>{t(company.nav)}</a>}
  </>
  return (
    <>
      <button className="skip" onClick={() => document.getElementById('main')?.focus()}>{t(ui.skip)}</button>
      <header>
        <div className="wrap bar-top">
          <a className="name" href="#home">{person.name}</a>
          <nav aria-label={t(ui.menu)} className={open ? 'open' : ''}>{nav}</nav>
          <div className="langs" role="group" aria-label={t(ui.language)}>
            {(['en', 'fr', 'it'] as Lang[]).map((l) => <button key={l} aria-pressed={lang === l} onClick={() => setLang(l)}>{l.toUpperCase()}</button>)}
          </div>
          <button className="btn small burger" aria-expanded={open} onClick={() => setOpen(!open)}>{t(ui.menu)}</button>
        </div>
      </header>
      <main id="main" tabIndex={-1} key={route}>{children}</main>
      <footer>
        <div className="wrap">
          <p><b>{person.name}</b><br />{t(person.availability)}</p>
          <p><a href={`mailto:${person.email}`}>{person.email}</a><br /><a href={person.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></p>
        </div>
      </footer>
      {PREVIEW && (
        <div className="styles" role="group" aria-label={t(ui.style)}>
          <span>{t(ui.style)}</span>
          {(['verde', 'galleria', 'bordeaux', 'editoriale', 'notte'] as StyleName[]).map((s) => <button key={s} aria-pressed={style === s} onClick={() => setStyle(s)}>{s[0].toUpperCase() + s.slice(1)}</button>)}
        </div>
      )}
    </>
  )
}
