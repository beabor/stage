import { useState } from 'react'
import { person } from '../data/profile'
import { ui } from '../data/ui'
import { useApp } from '../lib/i18n'

export default function Contact() {
  const { t } = useApp()
  const [ok, setOk] = useState(false)
  const copy = () => navigator.clipboard?.writeText(person.email).then(() => { setOk(true); setTimeout(() => setOk(false), 2000) }).catch(() => {})
  return (
    <section className="wrap page contact">
      <h1>{t(ui.getInTouch)}</h1>
      <p className="lead">{t(ui.contactText)}</p>
      <p className="mail"><a href={`mailto:${person.email}`}>{person.email}</a> <button className="btn small" onClick={copy} aria-live="polite">{t(ok ? ui.copied : ui.copy)}</button></p>
      <dl className="facts row">
        <div><dt>{t(ui.phone)}</dt><dd><a href={`tel:${person.phoneHref}`}>{person.phone}</a></dd></div>
        <div><dt>LinkedIn</dt><dd><a href={person.linkedin} target="_blank" rel="noreferrer">beatrice-bortoli</a></dd></div>
        <div><dt>{t(ui.based)}</dt><dd>{t(person.location)}</dd></div>
      </dl>
    </section>
  )
}
