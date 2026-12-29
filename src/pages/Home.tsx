import { company, person, projects, site } from '../data/profile'
import { ui } from '../data/ui'
import { useApp } from '../lib/i18n'
import { asset } from '../lib/router'
import Molecule from '../components/Molecule'
import ProjectCard from '../components/ProjectCard'
import StirredTank from '../components/StirredTank'

/** Ordine della pagina: 1. chi sono  2. progetti  3. simulazione  4. azienda */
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
        </div>
        <dl className="facts">{person.facts.map((f, i) => <div key={i}><dt>{t(f.label)}</dt><dd>{t(f.value)}</dd></div>)}</dl>
      </section>

      <section className="band tint"><div className="wrap">
        <div className="head"><h2>{t(ui.selected)}</h2><a className="btn" href="#projects">{t(ui.allProjects)}</a></div>
        <div className="cards">{projects.filter((p) => p.featured).slice(0, 3).map((p) => <ProjectCard key={p.id} project={p} />)}</div>
      </div></section>

      <section className="band sim"><div className="wrap">
        <h2>{t(ui.tankTitle)}</h2>
        <StirredTank height={460} />
      </div></section>

      {site.showCompanyPage && (
        <section className="band"><div className="wrap for-band">
          <div><h2>{t(company.nav)}</h2><p className="lead">{t(company.teaser)}</p><p className="actions"><a className="btn main" href="#syntetica">{t(ui.readPage)}</a></p></div>
          <Molecule />
        </div></section>
      )}
    </>
  )
}
