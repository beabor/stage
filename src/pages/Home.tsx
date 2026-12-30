import { company, education, person, projects, site, skills } from '../data/profile'
import { ui } from '../data/ui'
import { useApp } from '../lib/i18n'
import { asset } from '../lib/router'
import Molecule from '../components/Molecule'
import ProjectCard from '../components/ProjectCard'

/** Ordine della pagina: 1. chi sono  2. progetti  3. competenze e formazione  4. azienda */
export default function Home() {
  const { t } = useApp()
  return (
    <>
      <section className="hero wrap">
        <h1 aria-label={person.name}>{person.name.split(' ').map((w) => <span key={w}>{w} </span>)}</h1>
        <div className="intro">
          <p className="headline">{t(person.headline)}</p>
          <p className="avail">{t(person.availability)}</p>
          <p className="actions">
            <a className="btn main" href={asset(site.cv)} download="CV_Beatrice_Bortoli.pdf">{t(ui.download)}</a>
            <a className="btn" href="#projects">{t(ui.seeProjects)}</a>
          </p>
          <Molecule id="caprolactam" cycle />
        </div>
        <dl className="facts">{person.facts.map((f, i) => <div key={i}><dt>{t(f.label)}</dt><dd>{t(f.value)}</dd></div>)}</dl>
      </section>

      <section className="band tint"><div className="wrap">
        <div className="head"><h2>{t(ui.selected)}</h2><a className="btn" href="#projects">{t(ui.allProjects)}</a></div>
        <div className="cards five">{projects.filter((p) => p.featured).map((p) => <ProjectCard key={p.id} project={p} />)}</div>
      </div></section>

      <section className="band summary"><div className="wrap two">
        <div>
          <h2>{t(ui.skills)}</h2>
          <dl className="lines">{skills.slice(0, 5).map((s, i) => <div key={i}><dt>{t(s.area)}</dt><dd>{s.items.map(t).join(', ')}</dd></div>)}</dl>
          <a href="#skills">{t(ui.allSkills)}</a>
        </div>
        <div>
          <h2>{t(ui.education)}</h2>
          <dl className="lines">{education.map((e, i) => <div key={i}><dt>{e.period}</dt><dd><b>{t(e.title)}</b><br /><span className="muted">{t(e.org)}</span></dd></div>)}</dl>
          <a href="#background">{t(ui.fullBackground)}</a>
        </div>
      </div></section>

      {site.showCompanyPage && site.companyLinks && (
        <section className="band"><div className="wrap for-band">
          <div><h2>{t(company.nav)}</h2><p className="lead">{t(company.teaser)}</p><p className="actions"><a className="btn main" href="#syntetica">{t(ui.readPage)}</a></p></div>
        </div></section>
      )}
    </>
  )
}
