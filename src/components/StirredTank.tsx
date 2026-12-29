import { useCallback, useEffect, useRef, useState } from 'react'
import { ui } from '../data/ui'
import { useApp } from '../lib/i18n'
import { Tank } from '../lib/tank'

type Field = 'temperature' | 'speed' | 'vorticity'
const NY = 64 // celle in altezza
const RA = 1e6, PR = 4
const LEVELS = 16
const M = { l: 38, r: 58, t: 10, b: 30 } // margini degli assi
const CORE_W = 10 // W, potenza ipotizzata per un core
const BENCH: [string, number, number][] = [['5 000', 2.114, 2.116], ['10 000', 2.659, 2.661], ['20 000', 3.247, 3.258], ['50 000', 4.185, 4.245]]

const rgb = (c: string) => { let h = c.trim().slice(1); if (h.length === 3) h = [...h].map((x) => x + x).join(''); const n = parseInt(h, 16); return [n >> 16, (n >> 8) & 255, n & 255] }
interface Particle { x: number[]; y: number[]; life: number }

export default function StirredTank({ height = 400 }: { height?: number }) {
  const { t, style, lang } = useApp()
  const canvas = useRef<HTMLCanvasElement>(null)
  const trace = useRef<HTMLCanvasElement>(null)
  const out = useRef<Record<string, HTMLElement | null>>({})
  const [field, setField] = useState<Field>('temperature')
  const [cpu, setCpu] = useState(false)
  const [re, setRe] = useState(40)
  const [running, setRunning] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  /** stato della simulazione, fuori da React per non ridisegnare la pagina a ogni passo */
  const sim = useRef({
    tank: null as Tank | null, parts: [] as Particle[], nu: [] as number[], off: null as HTMLCanvasElement | null,
    probe: null as null | { x: number; y: number }, drag: false, angle: 0, load: 0, busy: 0, mlups: 0, stressUntil: 0,
  })
  const opts = useRef({ field, cpu, re }); opts.current = { field, cpu, re }

  const spawn = (k: Tank): Particle => ({ x: [Math.random() * k.nx], y: [Math.random() * k.ny], life: 60 + Math.random() * 160 })

  const draw = useCallback(() => {
    const c = canvas.current, s = sim.current, k = s.tank
    if (!c || !k || !c.clientWidth) return
    const css = getComputedStyle(c), v = (n: string) => css.getPropertyValue(n).trim()
    const dpr = Math.min(2, window.devicePixelRatio || 1), cw = c.clientWidth, ch = c.clientHeight
    if (c.width !== Math.round(cw * dpr) || c.height !== Math.round(ch * dpr)) { c.width = Math.round(cw * dpr); c.height = Math.round(ch * dpr) }
    const ctx = c.getContext('2d')!
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, cw, ch)
    const pw = cw - M.l - M.r, ph = ch - M.t - M.b, { nx, ny } = k
    const X = (x: number) => M.l + (x / nx) * pw, Y = (y: number) => M.t + ph - (y / ny) * ph
    const f = opts.current.field
    // scala di colore: sequenziale, oppure divergente per la vorticità
    const stops = (f === 'vorticity' ? ['--vneg', '--vzero', '--vpos'] : ['--r0', '--r1', '--r2', '--r3', '--r4', '--r5', '--r6']).map((n) => rgb(v(n)))
    const colour = (q: number) => { const z = q * (stops.length - 1), i = Math.min(stops.length - 2, z | 0), a = z - i; return [0, 1, 2].map((n) => Math.round(stops[i][n] * (1 - a) + stops[i + 1][n] * a)) }
    const bands = Array.from({ length: LEVELS }, (_, l) => colour(l / (LEVELS - 1)))
    const lut = bands.map(([r, g, b]) => ((255 << 24) | (b << 16) | (g << 8) | r) >>> 0)
    const norm = (i: number, j: number) => {
      const q = j * nx + i
      if (f === 'temperature') return k.T[q]
      if (f === 'speed') return Math.hypot(k.u[q], k.v[q]) / k.U
      const i0 = Math.max(0, i - 1), i1 = Math.min(nx - 1, i + 1), j0 = Math.max(0, j - 1), j1 = Math.min(ny - 1, j + 1)
      const w = (k.v[j * nx + i1] - k.v[j * nx + i0]) / (i1 - i0) - (k.u[j1 * nx + i] - k.u[j0 * nx + i]) / (j1 - j0)
      return 0.5 + (w * ny) / k.U / 20
    }
    const F = new Float32Array(nx * ny)
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) F[j * nx + i] = norm(i, j)
    const off = (s.off ??= document.createElement('canvas')), ow = Math.max(2, Math.round(pw * 0.75)), oh = Math.max(2, Math.round(ph * 0.75))
    if (off.width !== ow || off.height !== oh) { off.width = ow; off.height = oh }
    const octx = off.getContext('2d')!, img = octx.createImageData(ow, oh), px = new Uint32Array(img.data.buffer)
    for (let y = 0; y < oh; y++) for (let x = 0; x < ow; x++)
      px[y * ow + x] = lut[Math.max(0, Math.min(LEVELS - 1, (k.at(F, ((x + 0.5) / ow) * nx, (1 - (y + 0.5) / oh) * ny) * LEVELS) | 0))]
    octx.putImageData(img, 0, 0)
    ctx.imageSmoothingEnabled = true; ctx.drawImage(off, M.l, M.t, pw, ph)
    // traiettorie di particelle trasportate dal flusso
    ctx.lineWidth = 1.1; ctx.lineCap = 'round'
    const hot = v('--glyph-hot'), cold = v('--glyph-cold')
    for (const p of s.parts) {
      const n = p.x.length - 1
      if (n < 1) continue
      const q = k.at(F, p.x[n], p.y[n])
      ctx.strokeStyle = (f === 'vorticity' ? q < 0.7 : q > 0.42) ? hot : cold
      ctx.beginPath(); ctx.moveTo(X(p.x[0]), Y(p.y[0])); for (let i = 1; i <= n; i++) ctx.lineTo(X(p.x[i]), Y(p.y[i])); ctx.stroke()
    }
    const ink = v('--ink'), muted = v('--muted'), bg = v('--bg')
    // girante e albero
    const ix = X(k.imp.x), iy = Y(k.imp.y), half = ((k.imp.d / 2) / nx) * pw * (0.25 + 0.75 * Math.abs(Math.cos(s.angle)))
    for (const [col, w] of [[bg, 6], [ink, 3]] as const) {
      ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(ix, M.t); ctx.lineTo(ix, iy); ctx.moveTo(ix - half, iy - 4); ctx.lineTo(ix, iy + 1); ctx.lineTo(ix + half, iy - 4); ctx.stroke()
    }
    // assi
    ctx.strokeStyle = ink; ctx.lineWidth = 1; ctx.strokeRect(M.l + 0.5, M.t + 0.5, pw - 1, ph - 1)
    ctx.font = '12px "Mona Sans Variable", Arial, sans-serif'; ctx.fillStyle = muted
    const num = (z: number, d = 1) => z.toLocaleString(lang, { minimumFractionDigits: d, maximumFractionDigits: d })
    ctx.textAlign = 'right'; ctx.textBaseline = 'middle'
    for (const z of [0, 0.5, 1]) { ctx.fillText(num(z), M.l - 7, Math.min(Y(z * ny), M.t + ph - 4)); ctx.fillRect(M.l - 4, Y(z * ny) - 0.5, 4, 1) }
    ctx.fillText('y/H', M.l - 7, Y(0.75 * ny))
    ctx.textAlign = 'center'; ctx.textBaseline = 'top'
    const step = nx / ny > 2.6 ? 1 : 0.5
    for (let z = 0; X(z * ny) < M.l + pw - 34; z += step) { ctx.fillText(num(z), X(z * ny), M.t + ph + 8); ctx.fillRect(X(z * ny) - 0.5, M.t + ph, 1, 4) }
    ctx.textAlign = 'right'; ctx.fillText('x/H', M.l + pw, M.t + ph + 8)
    // barra dei colori
    const bx = cw - M.r + 14, by = M.t + 20, bh = ph - 20
    bands.forEach(([r, g, b], l) => { ctx.fillStyle = `rgb(${r},${g},${b})`; ctx.fillRect(bx, by + bh - ((l + 1) / LEVELS) * bh, 11, bh / LEVELS + 0.6) })
    ctx.strokeRect(bx + 0.5, by + 0.5, 10, bh - 1)
    ctx.fillStyle = muted; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'
    const lab = f === 'temperature' ? ['T*', '0', num(0.5), '1'] : f === 'speed' ? ['u/U', '0', num(0.5), '1'] : ['ωH/U', '−10', '0', '10']
    ctx.fillText(lab[0], bx, M.t + 6)
    ;[0, 0.5, 1].forEach((z, i) => ctx.fillText(lab[i + 1], bx + 15, by + bh - z * (bh - 12) - 6))
    // sonda
    if (s.probe && !s.drag) {
      const { x, y } = s.probe, a = X(x), b = Y(y), sp = Math.hypot(k.at(k.u, x, y), k.at(k.v, x, y)) / k.U
      const txt = `T* ${num(k.at(k.T, x, y), 2)}   u/U ${num(sp, 2)}`, w = ctx.measureText(txt).width + 16
      const lx = a + w + 14 > M.l + pw ? a - w - 10 : a + 10, ly = b < M.t + 34 ? b + 10 : b - 34
      ctx.strokeStyle = bg; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(a, b, 5, 0, 7); ctx.stroke(); ctx.strokeStyle = ink; ctx.lineWidth = 1.5; ctx.stroke()
      ctx.fillStyle = bg; ctx.fillRect(lx, ly, w, 24); ctx.strokeStyle = ink; ctx.lineWidth = 1; ctx.strokeRect(lx + 0.5, ly + 0.5, w - 1, 23)
      ctx.fillStyle = ink; ctx.fillText(txt, lx + 8, ly + 12.5)
    }
  }, [lang])

  /** Numeri e andamento di Nu nel tempo */
  const report = useCallback(() => {
    const s = sim.current, k = s.tank, c = trace.current
    if (!k || !c || !c.clientWidth) return
    const set = (n: string, txt: string) => { const e = out.current[n]; if (e) e.textContent = txt }
    const sci = (z: number) => { const e = Math.floor(Math.log10(z * 1.05)); return `${(z / 10 ** e).toLocaleString(lang, { maximumFractionDigits: 1 })}·10${[...String(e)].map((d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]).join('')}` }
    set('ra', sci(k.Ra * k.drive)); set('re', String(Math.round(k.reynolds())))
    set('nu', (s.nu.at(-1) ?? 1).toLocaleString(lang, { minimumFractionDigits: 1, maximumFractionDigits: 1 }))
    set('load', `${Math.round(s.load * 100)} %`)
    set('heat', `${((s.busy / 1000) * CORE_W).toLocaleString(lang, { maximumFractionDigits: 1 })} J`)
    set('mlups', `${s.mlups.toLocaleString(lang, { maximumFractionDigits: 1 })} M`)
    const css = getComputedStyle(c), v = (n: string) => css.getPropertyValue(n).trim()
    const dpr = Math.min(2, window.devicePixelRatio || 1), w = c.clientWidth, h = c.clientHeight
    c.width = w * dpr; c.height = h * dpr
    const ctx = c.getContext('2d')!; ctx.scale(dpr, dpr)
    const max = Math.max(10, ...s.nu) * 1.08, min = Math.min(0, ...s.nu), x = (i: number) => M.l + (i / 299) * (w - M.l - M.r), y = (n: number) => h - 6 - ((n - min) / (max - min)) * (h - 14)
    ctx.font = '12px "Mona Sans Variable", Arial, sans-serif'; ctx.textAlign = 'right'; ctx.textBaseline = 'middle'
    const top = Math.floor(max / 5) * 5
    for (const n of [0, top]) { ctx.fillStyle = v('--line'); ctx.fillRect(M.l, y(n), w - M.l - M.r, 1); ctx.fillStyle = v('--muted'); ctx.fillText(String(n), M.l - 7, y(n)) }
    ctx.strokeStyle = v('--accent'); ctx.lineWidth = 2; ctx.lineJoin = 'round'; ctx.beginPath()
    s.nu.forEach((n, i) => (i ? ctx.lineTo(x(i), y(n)) : ctx.moveTo(x(i), y(n)))); ctx.stroke()
  }, [lang])

  const advance = useCallback((n: number) => {
    const s = sim.current, k = s.tank!
    k.setReynolds(opts.current.re)
    for (let i = 0; i < n; i++) k.step()
    s.angle += opts.current.re * n * 0.0011
    s.parts.forEach((p, i) => {
      const l = p.x.length - 1, x = p.x[l] + k.at(k.u, p.x[l], p.y[l]) * n * 1.6, y = p.y[l] + k.at(k.v, p.x[l], p.y[l]) * n * 1.6
      p.x.push(x); p.y.push(y); if (p.x.length > 22) { p.x.shift(); p.y.shift() }
      if (--p.life < 0 || x < 0 || y < 0 || x > k.nx || y > k.ny) s.parts[i] = spawn(k)
    })
    const nu = k.nusselt(), prev = s.nu.at(-1) ?? nu
    if (k.steps % 3 === 0 || !s.nu.length) { s.nu.push(prev * 0.85 + nu * 0.15); if (s.nu.length > 300) s.nu.shift() }
  }, [])

  const restart = useCallback(() => {
    const c = canvas.current!, s = sim.current
    const nx = Math.max(40, Math.round((NY * (c.clientWidth - M.l - M.r)) / (c.clientHeight - M.t - M.b)))
    const k = (s.tank = new Tank({ nx, ny: NY, Ra: RA, Pr: PR }))
    s.parts = Array.from({ length: Math.round(nx * 1.7) }, () => spawn(k)); s.nu = []; s.busy = 0
    const t0 = performance.now()
    while (performance.now() - t0 < 260 && k.steps < 900) advance(6) // breve avvio, così la prima immagine è già in moto
    draw(); report()
  }, [advance, draw, report])

  useEffect(() => {
    const c = canvas.current!
    let w = 0
    const size = () => { if (!c.clientWidth || c.clientWidth === w) return; w = c.clientWidth; restart() }
    const ro = new ResizeObserver(size); ro.observe(c); size()
    return () => ro.disconnect()
  }, [restart])
  useEffect(() => { draw(); report() }, [style, field, draw, report])

  useEffect(() => {
    if (!running) return
    let id = 0, visible = true, prev = performance.now(), per = 1.5, frame = 0
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; prev = performance.now() }); io.observe(canvas.current!)
    const loop = (now: number) => {
      id = requestAnimationFrame(loop)
      const s = sim.current, k = s.tank
      if (!visible || !k) return
      const dt = Math.max(4, now - prev); prev = now
      if (dt > 500) return
      const t0 = performance.now(), o = opts.current
      const n = o.cpu ? 4 : Math.max(1, Math.min(8, Math.floor(8 / per)))
      advance(n)
      const calc = performance.now() - t0
      per = per * 0.95 + (calc / n) * 0.05
      s.mlups = s.mlups * 0.97 + ((n * k.nx * k.ny) / Math.max(0.1, calc) / 1000) * 0.03
      draw()
      if (now < s.stressUntil) { const end = performance.now() + Math.min(12, dt * 0.55); let z = 1; while (performance.now() < end) z = Math.sin(z) + 1 }
      const used = performance.now() - t0
      s.busy += used
      s.load = s.load * 0.96 + Math.min(1, used / Math.max(dt, used)) * 0.04
      // Ra segue il carico misurato: 80 % di carico = spinta nominale
      k.drive += ((o.cpu ? Math.max(0.05, Math.min(1, s.load / 0.8)) : 1) - k.drive) * 0.05
      if (++frame % 6 === 0) report()
    }
    id = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(id); io.disconnect() }
  }, [running, advance, draw, report])

  const pointer = (e: React.PointerEvent) => {
    const c = canvas.current!, s = sim.current, k = s.tank
    if (!k) return
    const b = c.getBoundingClientRect(), x = ((e.clientX - b.left - M.l) / (b.width - M.l - M.r)) * k.nx, y = (1 - (e.clientY - b.top - M.t) / (b.height - M.t - M.b)) * k.ny
    const inside = x >= 0 && y >= 0 && x <= k.nx && y <= k.ny
    if (e.type === 'pointerdown' && inside) { s.drag = true; c.setPointerCapture(e.pointerId) }
    if (e.type === 'pointerup' || e.type === 'pointercancel') s.drag = false
    if (s.drag) { const r = k.imp.d / 2 + 2; k.imp.x = Math.max(r, Math.min(k.nx - r, x)); k.imp.y = Math.max(6, Math.min(k.ny - 8, y)) }
    s.probe = inside && e.type !== 'pointerleave' ? { x, y } : null
    if (!running) draw()
  }
  const ref = (n: string) => (e: HTMLElement | null) => { out.current[n] = e }
  const dec = (z: number, d: number) => z.toLocaleString(lang, { minimumFractionDigits: d, maximumFractionDigits: d })

  return (
    <figure className="tank">
      <canvas ref={canvas} style={{ height }} onPointerMove={pointer} onPointerDown={pointer} onPointerUp={pointer} onPointerCancel={pointer} onPointerLeave={pointer} role="img" aria-label={t(ui.tankAlt)} />
      <figcaption className="wrap">
        <p>{t(ui.tank)}</p>
        <div className="tank-row">
          <div className="seg" role="group" aria-label={t(ui.field)}>
            {(['temperature', 'speed', 'vorticity'] as Field[]).map((f) => <button key={f} aria-pressed={field === f} onClick={() => setField(f)}>{t(ui[f])}</button>)}
          </div>
          <label className="tank-re" htmlFor="tank-re"><span>{t(ui.impeller)}</span><input id="tank-re" type="range" min={0} max={150} step={5} value={re} onChange={(e) => setRe(+e.target.value)} /></label>
          <div className="tank-btns">
            <button className="btn small" onClick={() => setRunning(!running)}>{t(running ? ui.pause : ui.play)}</button>
            <button className="btn small" onClick={restart}>{t(ui.reset)}</button>
          </div>
        </div>
        <dl className="tank-nums">
          <div><dt>Ra</dt><dd ref={ref('ra')} /></div><div><dt>Pr</dt><dd>{PR}</dd></div><div><dt>Re</dt><dd ref={ref('re')} /></div><div className="key"><dt>Nu</dt><dd ref={ref('nu')} /></div>
        </dl>
        <div className="tank-trace"><p>{t(ui.nuTrace)}</p><canvas ref={trace} aria-hidden="true" /></div>
        <div className="tank-row">
          <span id="heat-from">{t(ui.heat)}</span>
          <div className="seg" role="group" aria-labelledby="heat-from">
            <button aria-pressed={!cpu} onClick={() => setCpu(false)}>{t(ui.heatFixed)}</button>
            <button aria-pressed={cpu} onClick={() => { setCpu(true); setRunning(true) }}>{t(ui.heatCpu)}</button>
          </div>
          {cpu && <button className="btn small" onClick={() => { sim.current.stressUntil = performance.now() + 6000; setRunning(true) }}>{t(ui.stress)}</button>}
        </div>
        {cpu && (
          <div className="tank-cpu">
            <dl className="tank-nums">
              <div className="key"><dt>{t(ui.cpuLoad)}</dt><dd ref={ref('load')} /></div><div><dt>{t(ui.cpuHeat)}</dt><dd ref={ref('heat')} /></div><div><dt>{t(ui.cpuSpeed)}</dt><dd ref={ref('mlups')} /></div>
            </dl>
            <p>{t(ui.cpuText)}</p>
          </div>
        )}
        <details>
          <summary>{t(ui.model)}</summary>
          <p>{t(ui.modelText)}</p>
          <p className="eq">∇·u = 0<br />∂u/∂t + u·∇u = −∇p/ρ + ν∇²u + gβ(T − ½)ŷ + f<br />∂T/∂t + u·∇T = κ∇²T<br />Ra = gβΔT H³/νκ, Pr = ν/κ, Re = U<sub>p</sub>D/ν, Nu = −H⟨∂T/∂y⟩<sub>y=0</sub>/ΔT</p>
          <p>{t(ui.benchText)}</p>
          <table>
            <thead><tr><th>Ra</th><th>Nu, {t(ui.thisSolver)}</th><th>Nu, {t(ui.reference)}</th><th>{t(ui.difference)}</th></tr></thead>
            <tbody>{BENCH.map(([ra, a, b]) => <tr key={ra}><td>{ra}</td><td>{dec(a, 2)}</td><td>{dec(b, 2)}</td><td>{dec(((a - b) / b) * 100, 1)} %</td></tr>)}</tbody>
          </table>
        </details>
      </figcaption>
    </figure>
  )
}
