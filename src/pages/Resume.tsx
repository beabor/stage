import { person, site } from '../data/profile'
import { ui } from '../data/ui'
import { useApp } from '../lib/i18n'
import { asset } from '../lib/router'

export default function Resume() {
  const { t } = useApp()
  return (
    <section className="tint page full"><div className="wrap resume">
      <div>
        <h1>{t(ui.resume)}</h1>
        <p className="lead">{t(ui.cvText)}</p>
        <p className="avail">{t(person.availability)}</p>
        <p className="actions">
          <a className="btn main" href={asset(site.cv)} download="CV_Beatrice_Bortoli.pdf">{t(ui.download)}</a>
          <a className="btn" href={asset(site.cv)} target="_blank" rel="noreferrer">{t(ui.openCv)}</a>
        </p>
      </div>
      <img src={asset(site.cvPreview)} alt={t(ui.cvAlt)} />
    </div></section>
  )
}
