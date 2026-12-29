import { useState } from 'react'
import { ui } from '../data/ui'
import { useApp } from '../lib/i18n'
import { scaleUp, type Rule } from '../lib/models'
import { SliderRow } from './Lab'

export default function ScaleUp() {
  const { t, lang } = useApp()
  const [k, setK] = useState(6)
  const [n, setN] = useState(300)
  const f = (v: number) => v.toLocaleString(lang, { maximumSignificantDigits: 2 })
  const rules: [Rule, typeof ui.pv][] = [['pv', ui.pv], ['tip', ui.tip], ['re', ui.re]]
  return (
    <section className="band">
      <div className="wrap">
        <h2>{t(ui.scaleTitle)}</h2>
        <p className="lead">{t(ui.scaleText)}</p>
        <div className="scale-ctl">
          <SliderRow id="scale-k" label={t(ui.scaleFactor)} value={k} text={`× ${k} (${t(ui.volume)} × ${(k ** 3).toLocaleString(lang)})`} min={2} max={15} step={1} onChange={setK} />
          <SliderRow id="scale-n" label={t(ui.labSpeed)} value={n} text={`${n} rpm`} min={100} max={800} step={10} onChange={setN} />
        </div>
        <div className="rules">
          {rules.map(([rule, label]) => {
            const r = scaleUp(k, n, rule)
            return (
              <article key={rule}>
                <p className="muted">{t(ui.keep)}</p>
                <h3>{t(label)}</h3>
                <p className="big">{f(r.n)} <small>rpm</small></p>
                <div className="bar" aria-hidden="true"><i style={{ width: `${Math.max(0.5, (r.n / n) * 100)}%` }} /></div>
                <dl>
                  {([['pv', ui.pv, r.pv], ['tip', ui.tip, r.tip], ['re', ui.re, r.re], ['time', ui.mixTime, r.time]] as const).map(([key, lab, v]) => (
                    <div key={key} className={key === rule ? 'fixed' : ''}><dt>{t(lab)}</dt><dd>× {f(v)}</dd></div>
                  ))}
                </dl>
              </article>
            )
          })}
        </div>
        <p className="note">{t(ui.scaleNote)}</p>
      </div>
    </section>
  )
}
