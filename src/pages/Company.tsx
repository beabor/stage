import { useState } from 'react'
import { company, person, projects, type Fit } from '../data/profile'
import { ui } from '../data/ui'
import { useApp } from '../lib/i18n'
import Molecule from '../components/Molecule'
import ScaleUp from '../components/ScaleUp'

export default function Company() {
  const { t } = useApp()
  const [i, setI] = useState(2)
  const s = company.steps[i], p = projects.find((q) => q.id === s.project)
  const fit: Record<Fit, string> = { done: t(ui.done), base: t(ui.base), learn: t(ui.learn) }
  return (
    <>
      <section className="wrap page company">
        <p className="avail">{t(company.nav)}</p>
        <h1>{t(company.title)}</h1>
        <p className="headline">{t(company.intro)}</p>
        <p className="muted">{t(person.availability)}</p>
        <Molecule />
      </section>
      <section className="band tint"><div className="wrap">
        <h2>{t(ui.processTitle)}</h2>
        <div className="steps" role="group" aria-label={t(ui.processTitle)}>
          {company.steps.map((x, j) => <button key={j} aria-pressed={i === j} onClick={() => setI(j)}><StepIcon n={j} /><span>{t(x.name)}</span></button>)}
        </div>
        <div className="step-body" aria-live="polite">
          <div><h3>{t(ui.question)}</h3><p>{t(s.question)}</p></div>
          <div><h3>{t(ui.bring)}</h3><p>{t(s.bring)}</p>{p && <p><a href={`#project-${p.id}`}>{t(p.title)} →</a></p>}</div>
        </div>
        <p className="note">{t(company.processNote)}</p>
      </div></section>
      <ScaleUp />
      <section className="band tint"><div className="wrap">
        <h2>{t(ui.matchTitle)}</h2>
        <ul className="match">{company.match.map((m, j) => <li key={j}><h3>{t(m.need)}</h3><p>{t(m.evidence)}</p><span className={`fit ${m.fit}`}>{fit[m.fit]}</span></li>)}</ul>
      </div></section>
      <section className="band"><div className="wrap for-band">
        <div><h2>{t(ui.contactCta)}</h2><p className="lead"><a href={`mailto:${person.email}?subject=${encodeURIComponent(company.mailSubject)}`}>{person.email}</a></p><p className="note">{t(company.disclaimer)}</p></div>
        <a className="btn main" href="#resume">{t(ui.resume)}</a>
      </div></section>
    </>
  )
}

function StepIcon({ n }: { n: number }) {
  return (
    <svg viewBox="0 0 120 80" aria-hidden="true">
      {n === 0 && Array.from({ length: 5 }, (_, i) => <path key={i} d={`M10 ${16 + i * 12}q12.5 ${i % 2 ? 10 : -10} 25 0t25 0t25 0t25 0`} fill="none" stroke={`var(--r${i + 2})`} strokeWidth="6" />)}
      {n === 1 && <><path d="M36 10V56Q36 72 60 72T84 56V10" fill="var(--r2)" stroke="var(--r6)" strokeWidth="4" /><path d="M38 30H82V56Q82 70 60 70T38 56Z" fill="var(--r4)" /><path d="M60 4V54M46 50L74 58M46 58L74 50" stroke="var(--r6)" strokeWidth="5" /></>}
      {n === 2 && <><path d="M30 8H90V46L66 64V76H54V64L30 46Z" fill="var(--r2)" stroke="var(--r6)" strokeWidth="4" />{Array.from({ length: 14 }, (_, i) => <circle key={i} cx={39 + (i % 7) * 7} cy={34 + ((i / 7) | 0) * 8} r="3.4" fill="var(--r5)" />)}</>}
      {n === 3 && <><rect x="46" y="6" width="28" height="68" rx="14" fill="var(--r2)" stroke="var(--r6)" strokeWidth="4" />{[22, 32, 42, 52].map((y, i) => <path key={y} d={`M48 ${y}H72`} stroke={`var(--r${i + 3})`} strokeWidth="5" />)}<path d="M74 16H104M74 64H104M16 40H46" stroke="var(--r6)" strokeWidth="4" /></>}
    </svg>
  )
}
