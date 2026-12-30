import { useEffect, useMemo, useRef, useState } from 'react'
import type { LabId } from '../data/profile'
import { ui } from '../data/ui'
import { useApp } from '../lib/i18n'
import { labs, type Lab as LabDef } from '../lib/labs'

export function useWidth<E extends HTMLElement>() {
  const ref = useRef<E>(null)
  const [w, setW] = useState(600)
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width))
    ro.observe(ref.current!)
    return () => ro.disconnect()
  }, [])
  return [ref, w] as const
}

export function SliderRow({ id, label, value, text, ...r }: { id: string; label: string; value: number; text: string; min: number; max: number; step: number; onChange: (v: number) => void }) {
  return (
    <div className="slider">
      <label htmlFor={id}>{label}</label><output htmlFor={id}>{text}</output>
      <input id={id} type="range" min={r.min} max={r.max} step={r.step} value={value} aria-valuetext={text} onChange={(e) => r.onChange(+e.target.value)} />
    </div>
  )
}

function ticks(lo: number, hi: number, n: number) {
  const raw = (hi - lo) / n, mag = 10 ** Math.floor(Math.log10(raw)), f = raw / mag
  const step = (f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10) * mag
  const out: number[] = []
  for (let v = Math.ceil(lo / step - 1e-9) * step; v <= hi + step * 1e-6; v += step) out.push(+v.toPrecision(10))
  return out
}

function Plot({ lab, p }: { lab: LabDef; p: Record<string, number> }) {
  const { t, lang } = useApp()
  const [ref, w] = useWidth<HTMLDivElement>()
  const [hover, setHover] = useState<number | null>(null)
  const h = 320, m = { l: 58, r: 18, t: 16, b: 46 }
  const [x0, x1] = lab.x.range(p)
  const series = lab.series(p)
  const N = 120
  const pts = series.map((s) => Array.from({ length: N + 1 }, (_, i) => { const x = x0 + ((x1 - x0) * i) / N; return [x, s.f(x)] as const }))
  const top = Math.max(...pts.flat().map((q) => q[1]), (lab.target?.value ?? 0) * 1.15)
  const [y0, y1] = lab.y.range?.(p) ?? [0, top * 1.06 || 1]
  const X = (x: number) => m.l + ((x - x0) / (x1 - x0)) * (w - m.l - m.r)
  const Y = (y: number) => h - m.b - ((y - y0) / (y1 - y0)) * (h - m.t - m.b)
  const f = (v: number) => v.toLocaleString(lang, { maximumSignificantDigits: 3 })
  const at = hover ?? lab.marker?.(p) ?? null
  const move = (e: React.PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    setHover(Math.max(x0, Math.min(x1, x0 + ((e.clientX - r.left - m.l) / (w - m.l - m.r)) * (x1 - x0))))
  }
  return (
    <div className="plot" ref={ref}>
      <div className="legend">
        {series.length > 1 && series.map((s) => (
          <span key={s.kind}><svg width="26" height="8" aria-hidden="true"><line x1="1" x2="25" y1="4" y2="4" className={`ln ${s.kind}`} /></svg>{t(s.name)}</span>
        ))}
        <span className="at" aria-live="off">{at !== null && <>{f(at)} {lab.x.unit}: <b>{series.map((s) => f(s.f(at))).join(' / ')} {lab.y.unit}</b></>}</span>
      </div>
      <svg width={w} height={h} role="img" aria-label={`${t(lab.title)}. ${t(lab.caption)}`} onPointerMove={move} onPointerLeave={() => setHover(null)}>
        {ticks(y0, y1, 5).map((v) => <g key={v}><line className="grid" x1={m.l} x2={w - m.r} y1={Y(v)} y2={Y(v)} /><text x={m.l - 8} y={Y(v) + 4} textAnchor="end">{f(v)}</text></g>)}
        {ticks(x0, x1, w < 480 ? 4 : 7).map((v) => <text key={v} x={X(v)} y={h - m.b + 20} textAnchor="middle">{f(v)}</text>)}
        <text className="axis" x={w - m.r} y={h - 6} textAnchor="end">{t(lab.x.label)}{lab.x.unit && ` (${lab.x.unit})`}</text>
        {lab.target && <g><line className="target" x1={m.l} x2={w - m.r} y1={Y(lab.target.value)} y2={Y(lab.target.value)} /><text x={m.l + 6} y={Y(lab.target.value) - 6}>{t(lab.target.label)}</text></g>}
        {[...series].reverse().map((s) => <path key={s.kind} className={`ln ${s.kind}`} d={'M' + pts[series.indexOf(s)].map(([x, y]) => `${X(x).toFixed(1)},${Y(y).toFixed(1)}`).join('L')} />)}
        {at !== null && <g><line className="cross" x1={X(at)} x2={X(at)} y1={m.t} y2={h - m.b} />{series.map((s) => <circle key={s.kind} className="pt" cx={X(at)} cy={Y(s.f(at))} r="5" />)}</g>}
      </svg>
      <p className="ylab">{t(lab.y.label)}{lab.y.unit && ` (${lab.y.unit})`}</p>
    </div>
  )
}

export default function Lab({ id }: { id: LabId }) {
  const { t } = useApp()
  return <section className="lab band tint"><div className="wrap"><h2>{t(ui.tryIt)}</h2><LabBox id={id} lab={labs[id]} /></div></section>
}

/** Cursori, risultati e grafico di un modello */
export function LabBox({ id, lab }: { id: string; lab: LabDef }) {
  const { t, lang } = useApp()
  const start = useMemo(() => Object.fromEntries(lab.sliders.map((s) => [s.key, s.value])), [lab])
  const [p, setP] = useState<Record<string, number>>(start)
  const num = (v: number, d: number) => v.toLocaleString(lang, { minimumFractionDigits: d, maximumFractionDigits: d })
  return (
    <div className="lab">
        <h3>{t(lab.title)}</h3>
        <p className="lead">{t(lab.caption)}</p>
        <div className="lab-grid">
          <div>
            {lab.sliders.map((s) => (
              <SliderRow key={s.key} id={`${id}-${s.key}`} label={t(s.label)} value={p[s.key]} text={`${num(p[s.key], s.digits ?? 0)} ${s.unit}`} min={s.min} max={s.max} step={s.step} onChange={(v) => setP({ ...p, [s.key]: v })} />
            ))}
            <dl className="reads">{lab.read(p).map((r, i) => <div key={i}><dt>{t(r.label)}</dt><dd>{num(r.value, r.digits)} <small>{typeof r.unit === 'string' ? r.unit : t(r.unit)}</small></dd></div>)}</dl>
          </div>
          <Plot lab={lab} p={p} />
        </div>
        <p className="note">{t(lab.note ?? ui.labNote)}</p>
    </div>
  )
}
