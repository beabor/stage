import { useEffect, useRef } from 'react'
import { ui } from '../data/ui'
import { useApp } from '../lib/i18n'

/** Caprolattame (C6H11NO): anello a 7 atomi con il gruppo ammidico. Geometria schematica, idrogeni dei CH2 omessi. */
const Z = [0.05, -0.05, 0.42, -0.38, 0.5, -0.38, 0.4]
const ring = Z.map((z, i) => { const a = (i * 2 * Math.PI) / 7 + 0.35; return [1.5 * Math.cos(a), 1.5 * Math.sin(a), z] })
const out = (i: number, k: number) => [ring[i][0] * k, ring[i][1] * k, ring[i][2]]
// 0 = N, 1 = C(=O), 2..6 = CH2, 7 = O, 8 = H dell'azoto
const RAW = [...ring, out(1, 1.82), out(0, 1.62)]
const mid = [0, 1, 2].map((k) => (Math.min(...RAW.map((p) => p[k])) + Math.max(...RAW.map((p) => p[k]))) / 2)
const ATOMS = RAW.map((p) => p.map((v, k) => v - mid[k])) // centrata, così ruota attorno al suo centro
const RAD = [0.34, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.36, 0.2]
const BONDS: [number, number, number][] = [[0, 1, 0.1], [1, 2, 0.1], [2, 3, 0.1], [3, 4, 0.1], [4, 5, 0.1], [5, 6, 0.1], [6, 0, 0.1], [1, 7, 0.19], [0, 8, 0.08]]

export default function Molecule() {
  const { t, style } = useApp()
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const c = ref.current!, ctx = c.getContext('2d')!
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let id = 0, visible = true, tilt = 0, aim = 0, last = 0
    const draw = (time: number) => {
      const w = c.clientWidth, h = c.clientHeight, dpr = Math.min(2, devicePixelRatio || 1)
      if (!w) return
      if (c.width !== Math.round(w * dpr)) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr) }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = getComputedStyle(c).color
      tilt += (aim - tilt) * 0.06
      const a = Math.sin(time / 4200) * 1.0, b = 0.45 + tilt, S = Math.min(w, h) / 6
      const P = ATOMS.map(([x, y, z]) => {
        const x1 = x * Math.cos(a) + z * Math.sin(a), z1 = -x * Math.sin(a) + z * Math.cos(a)
        const y2 = y * Math.cos(b) - z1 * Math.sin(b), z2 = y * Math.sin(b) + z1 * Math.cos(b), p = 1 / (1 - z2 * 0.07)
        return [w / 2 + x1 * S * p, h / 2 - y2 * S * p, z2]
      })
      const g = Math.max(5, Math.min(w, h) / 62) // passo della griglia di punti
      for (let y = g / 2; y < h; y += g) for (let x = g / 2; x < w; x += g) {
        let d = -9
        P.forEach(([px, py, pz], i) => { const r = RAD[i] * S, q = (x - px) ** 2 + (y - py) ** 2; if (q < r * r) d = Math.max(d, pz + Math.sqrt(r * r - q) / S) })
        for (const [i, j, r] of BONDS) {
          const [ax, ay, az] = P[i], [bx, by, bz] = P[j], dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy || 1
          const s = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / L)), q = Math.hypot(x - ax - s * dx, y - ay - s * dy)
          if (q < r * S && !(r > 0.15 && q < 0.075 * S)) d = Math.max(d, az + s * (bz - az)) // il doppio legame resta vuoto al centro
        }
        if (d < -8) continue
        const f = Math.max(0, Math.min(1, (d + 2) / 4))
        ctx.globalAlpha = 0.35 + 0.65 * f; ctx.beginPath(); ctx.arc(x, y, g * (0.17 + 0.25 * f), 0, 7); ctx.fill()
      }
      ctx.globalAlpha = 1; ctx.font = '600 15px "Mona Sans Variable", Arial, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
      for (const [i, s] of [[7, 'O'], [8, 'H'], [0, 'N']] as const) {
        const [x, y] = P[i], dx = x - w / 2, dy = y - h / 2, l = Math.hypot(dx, dy) || 1, k = i === 0 ? -1 : 1, r = (RAD[i] + 0.27) * S * k
        ctx.fillText(s, x + (dx / l) * r, y + (dy / l) * r)
      }
    }
    const loop = (n: number) => { id = requestAnimationFrame(loop); if (visible && n - last > 30) { last = n; draw(n) } }
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting }), ro = new ResizeObserver(() => draw(last || 2400))
    const move = (e: PointerEvent) => { aim = (e.clientY / innerHeight - 0.5) * 0.9 }
    io.observe(c); ro.observe(c); draw(2400)
    if (!still) { id = requestAnimationFrame(loop); addEventListener('pointermove', move) }
    return () => { cancelAnimationFrame(id); io.disconnect(); ro.disconnect(); removeEventListener('pointermove', move) }
  }, [style])
  return <figure className="molecule"><canvas ref={ref} role="img" aria-label={t(ui.molecule)} /><figcaption>{t(ui.molecule)}</figcaption></figure>
}
