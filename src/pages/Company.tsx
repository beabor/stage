import { company, person, projects, site, type Fit } from '../data/profile'
import { ui } from '../data/ui'
import { useApp } from '../lib/i18n'
import { asset } from '../lib/router'
import Molecule from '../components/Molecule'
import StepIcon from '../components/StepIcon'
import { LabBox } from '../components/Lab'
import { marketLab } from '../lib/market'

export default function Company() {
  const { t, lang } = useApp()
  const fit: Record<Fit, string> = { done: t(ui.done), base: t(ui.base), learn: t(ui.learn) }
  const mail = `mailto:${person.email}?subject=${encodeURIComponent(company.mailSubject)}`
  const links = (ids: string[]) => <p className="co-links">{ids.map((id) => { const p = projects.find((q) => q.id === id); return p && <a key={id} href={`#project-${id}`}>{t(p.title)}</a> })}</p>
  const m = company.market, MAX = 3.5
  const eur = (v: number) => v.toLocaleString(lang, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  return (
    <article className="wrap page company">
      <Molecule id="caprolactam" />
      <p className="muted">{t(company.nav)}</p>
      <h1>{t(company.title)}</h1>
      <p className="headline">{t(company.intro)}</p>
      <p className="avail">{t(person.availability)}</p>
      <p className="actions">
        <a className="btn main" href={asset(site.cv)} download="CV_Beatrice_Bortoli.pdf">{t(ui.download)}</a>
        <a className="btn" href={mail}>{t(ui.writeMe)}</a>
      </p>

      <section>
        <h2>{t(ui.aboutTitle)}</h2>
        <ol className="co-loop">{company.loop.map((x, i) => <li key={i}><StepIcon n={[0, 1, 3, 4, 5][i]} />{t(x)}</li>)}</ol>
        <div className="co-text">{company.about.map((a, i) => <div key={i}><h3>{t(a.heading)}</h3><p>{t(a.body)}</p></div>)}</div>
        <p className="note">{t(ui.sources)}: {company.sources.map((x, i) => <span key={i}>{i > 0 && ' · '}<a href={x.url} target="_blank" rel="noreferrer">{x.name}</a></span>)}</p>
      </section>

      <section>
        <h2>{t(ui.whyTitle)}</h2>
        <ul className="co-rows why">{company.why.map((w, i) => <li key={i}><h3>{t(w.heading)}</h3><div><p>{t(w.body)}</p>{links(w.projects)}</div></li>)}</ul>
      </section>

      <section>
        <h2>{t(m.title)}</h2>
        <h3 className="co-sub">{t(m.pricesTitle)}</h3>
        <dl className="co-prices">{m.prices.map((x, i) => (
          <div key={i}><dt>{t(x.name)}</dt><dd><span className="track"><i className={x.kind} style={{ left: `${(x.low / MAX) * 100}%`, width: `${((x.high - x.low) / MAX) * 100}%` }} /></span><b>{eur(x.low)} – {eur(x.high)}</b></dd></div>
        ))}</dl>
        <p className="note">{t(m.pricesNote)}</p>
        <ul className="co-rows why">{m.points.map((w, i) => <li key={i}><h3>{t(w.heading)}</h3><div><p>{t(w.body)}</p>{w.projects.length > 0 && links(w.projects)}</div></li>)}</ul>
        <LabBox id="market" lab={marketLab} />
        <p className="note">{t(ui.sources)}: {m.sources.map((x, i) => <span key={i}>{i > 0 && ' · '}<a href={x.url} target="_blank" rel="noreferrer">{x.name}</a></span>)}</p>
      </section>

      <section>
        <h2>{t(ui.processTitle)}</h2>
        <ol className="co-rows">
          {company.steps.map((s, i) => (
            <li key={i}>
              <div className="step-name"><StepIcon n={i} /><h3>{i + 1}. {t(s.name)}</h3></div>
              <div><h4>{t(ui.question)}</h4><p>{t(s.question)}</p></div>
              <div><h4>{t(ui.bring)}</h4><p>{t(s.bring)}</p>
                {links(s.projects)}
              </div>
            </li>
          ))}
        </ol>
        <p className="note">{t(company.processNote)}</p>
      </section>

      <section>
        <h2>{t(ui.matchTitle)}</h2>
        <ul className="co-rows match">{company.match.map((m, j) => <li key={j}><h3>{t(m.need)}</h3><p>{t(m.evidence)}</p><p className={`level ${m.fit}`}>{fit[m.fit]}</p></li>)}</ul>
      </section>

      <p className="note">{t(company.disclaimer)}</p>
    </article>
  )
}
