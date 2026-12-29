import { useEffect } from 'react'
import Layout from './components/Layout'
import { company, person, projects, site, type T } from './data/profile'
import { ui } from './data/ui'
import { useApp } from './lib/i18n'
import { useRoute } from './lib/router'
import Background from './pages/Background'
import Company from './pages/Company'
import Contact from './pages/Contact'
import Home from './pages/Home'
import ProjectDetail from './pages/ProjectDetail'
import Projects from './pages/Projects'
import Resume from './pages/Resume'
import Skills from './pages/Skills'

export default function App() {
  const { t } = useApp()
  const route = useRoute()
  const project = projects.find((p) => route === `project-${p.id}`)
  const pages: Record<string, [T | null, React.ReactNode]> = {
    home: [null, <Home />],
    projects: [ui.projects, <Projects />],
    background: [ui.background, <Background />],
    skills: [ui.skills, <Skills />],
    resume: [ui.resume, <Resume />],
    contact: [ui.contact, <Contact />],
    ...(site.showCompanyPage ? { syntetica: [company.nav, <Company />] as [T, React.ReactNode] } : {}),
  }
  const [title, page] = project ? [project.title, <ProjectDetail project={project} />] : pages[route] ?? [null, <section className="wrap page"><h1>{t(ui.notFound)}</h1><a className="btn" href="#home">{person.name}</a></section>]
  useEffect(() => { document.title = title ? `${t(title)} | ${person.name}` : person.name })
  return <Layout route={route}>{page}</Layout>
}
