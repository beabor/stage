import { useEffect, useRef, useState } from 'react'
import type { T } from '../data/profile'
import { useApp } from '../lib/i18n'

/** Molecole disegnate a punti che ruotano piano. Geometria schematica, calcolata da angoli e distanze tipiche. */
type V = number[]
type Mol = { name: T; atoms: V[]; rad: number[]; bonds: [number, number, number][]; labels: [number, string][] }
const add = (a: V, b: V, k = 1) => a.map((v, i) => v + b[i] * k)
const unit = (a: V) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l) }
const cross = (a: V, b: V) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const C = 0.32, H = 0.2, CH = 1.05

/** Da uno scheletro di carboni aggiunge gli idrogeni (geometria tetraedrica) */
function alkane(name: T, carbons: V[], links: [number, number][]): Mol {
  const atoms = [...carbons], rad = carbons.map(() => C), bonds: Mol['bonds'] = links.map(([a, b]) => [a, b, 0.11])
  carbons.forEach((c, i) => {
    const u = links.filter((l) => l.includes(i)).map(([a, b]) => unit(add(carbons[a === i ? b : a], c, -1)))
    let hs: V[]
    if (u.length === 0) hs = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]].map(unit)
    else if (u.length === 1) {
      const p = unit(cross(u[0], Math.abs(u[0][2]) < 0.9 ? [0, 0, 1] : [1, 0, 0])), r = cross(u[0], p)
      hs = [0, 1, 2].map((k) => { const a = (k * 2 * Math.PI) / 3 + Math.PI / 6; return add(add(u[0].map((v) => -v / 3), p, 0.943 * Math.cos(a)), r, 0.943 * Math.sin(a)) })
    } else {
      const bis = unit(add(u[0], u[1])).map((v) => -v), n = unit(cross(u[0], u[1]))
      hs = [1, -1].map((k) => add(bis.map((v) => v * 0.577), n, 0.816 * k))
    }
    for (const h of hs) { atoms.push(add(c, h, CH)); rad.push(H); bonds.push([i, atoms.length - 1, 0.08]) }
  })
  return { name, atoms, rad, bonds, labels: [] }
}
const Z = [0.05, -0.05, 0.42, -0.38, 0.5, -0.38, 0.4]
const ring = Z.map((z, i) => { const a = (i * 2 * Math.PI) / 7 + 0.35; return [1.5 * Math.cos(a), 1.5 * Math.sin(a), z] })
const out = (i: number, k: number) => [ring[i][0] * k, ring[i][1] * k, ring[i][2]]
const zig = (n: number) => Array.from({ length: n }, (_, i) => [i * 1.25, i % 2 ? 0.85 : 0, 0])
const chair = Array.from({ length: 6 }, (_, i) => [1.45 * Math.cos((i * Math.PI) / 3), 1.45 * Math.sin((i * Math.PI) / 3), i % 2 ? 0.26 : -0.26])

export const molecules = {
  // C6H11NO: idrogeni dei CH2 omessi
  caprolactam: {
    name: { en: 'Caprolactam, the monomer of nylon 6', fr: 'Caprolactame, le monomère du nylon 6', it: 'Caprolattame, il monomero del nylon 6' },
    atoms: [...ring, out(1, 1.82), out(0, 1.62)], rad: [0.34, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.36, 0.2],
    bonds: [[0, 1, 0.1], [1, 2, 0.1], [2, 3, 0.1], [3, 4, 0.1], [4, 5, 0.1], [5, 6, 0.1], [6, 0, 0.1], [1, 7, 0.19], [0, 8, 0.08]], labels: [[7, 'O'], [8, 'H'], [0, 'N']],
  },
  methane: alkane({ en: 'Methane', fr: 'Méthane', it: 'Metano' }, [[0, 0, 0]], []),
  ammonia: {
    name: { en: 'Ammonia', fr: 'Ammoniac', it: 'Ammoniaca' },
    atoms: [[0, 0.3, 0], ...[0, 1, 2].map((k) => [0.95 * Math.cos((k * 2 * Math.PI) / 3 + 0.5), -0.1, 0.95 * Math.sin((k * 2 * Math.PI) / 3 + 0.5)])],
    rad: [0.38, 0.22, 0.22, 0.22], bonds: [[0, 1, 0.09], [0, 2, 0.09], [0, 3, 0.09]], labels: [],
  },
  cyclohexane: alkane({ en: 'Cyclohexane', fr: 'Cyclohexane', it: 'Cicloesano' }, chair, [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0]]),
  butane: alkane({ en: 'Butane', fr: 'Butane', it: 'Butano' }, zig(4), [[0, 1], [1, 2], [2, 3]]),
} satisfies Record<string, Mol>
export type MoleculeId = keyof typeof molecules
const order: MoleculeId[] = ['caprolactam', 'methane', 'ammonia', 'cyclohexane', 'butane']

/** cycle = un clic passa alla molecola successiva */
export default function Molecule({ id, cycle }: { id: MoleculeId; cycle?: boolean }) {
  const { t, style } = useApp()
  const [cur, setCur] = useState(id)
  const mol: Mol = molecules[cycle ? cur : id]
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const mid = [0, 1, 2].map((k) => (Math.min(...mol.atoms.map((p) => p[k])) + Math.max(...mol.atoms.map((p) => p[k]))) / 2)
    const ATOMS = mol.atoms.map((p) => add(p, mid, -1)) // centrata, così ruota attorno al suo centro
    const size = Math.max(...ATOMS.map((p, i) => Math.hypot(...p) + mol.rad[i])) + (mol.labels.length ? 0.3 : 0.1)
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
      const a = Math.sin(time / 4200) * 1.0, b = 0.45 + tilt, S = Math.min(w, h) / (2.12 * size)
      const P = ATOMS.map(([x, y, z]) => {
        const x1 = x * Math.cos(a) + z * Math.sin(a), z1 = -x * Math.sin(a) + z * Math.cos(a)
        const y2 = y * Math.cos(b) - z1 * Math.sin(b), z2 = y * Math.sin(b) + z1 * Math.cos(b), p = 1 / (1 - z2 * 0.07)
        return [w / 2 + x1 * S * p, h / 2 - y2 * S * p, z2]
      })
      const g = Math.max(4, Math.min(w, h) / 62) // passo della griglia di punti
      for (let y = g / 2; y < h; y += g) for (let x = g / 2; x < w; x += g) {
        let d = -9
        P.forEach(([px, py, pz], i) => { const r = mol.rad[i] * S, q = (x - px) ** 2 + (y - py) ** 2; if (q < r * r) d = Math.max(d, pz + Math.sqrt(r * r - q) / S) })
        for (const [i, j, r] of mol.bonds) {
          const [ax, ay, az] = P[i], [bx, by, bz] = P[j], dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy || 1
          const s = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / L)), q = Math.hypot(x - ax - s * dx, y - ay - s * dy)
          if (q < r * S && !(r > 0.15 && q < 0.075 * S)) d = Math.max(d, az + s * (bz - az)) // il doppio legame resta vuoto al centro
        }
        if (d < -8) continue
        const f = Math.max(0, Math.min(1, (d + 2) / 4))
        ctx.globalAlpha = 0.35 + 0.65 * f; ctx.beginPath(); ctx.arc(x, y, g * (0.17 + 0.25 * f), 0, 7); ctx.fill()
      }
      ctx.globalAlpha = 1; ctx.font = '700 15px "Mona Sans Variable", Arial, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
      for (const [i, s] of mol.labels) {
        const [x, y] = P[i], dx = x - w / 2, dy = y - h / 2, l = Math.hypot(dx, dy) || 1, k = i === 0 ? -1 : 1, r = (mol.rad[i] + 0.27) * S * k
        ctx.fillText(s, x + (dx / l) * r, y + (dy / l) * r)
      }
    }
    const loop = (n: number) => { id = requestAnimationFrame(loop); if (visible && n - last > 30) { last = n; draw(n) } }
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting }), ro = new ResizeObserver(() => draw(last || 2400))
    const move = (e: PointerEvent) => { aim = (e.clientY / innerHeight - 0.5) * 0.9 }
    io.observe(c); ro.observe(c); draw(2400)
    if (!still) { id = requestAnimationFrame(loop); addEventListener('pointermove', move) }
    return () => { cancelAnimationFrame(id); io.disconnect(); ro.disconnect(); removeEventListener('pointermove', move) }
  }, [style, mol])
  const canvas = <canvas ref={ref} role="img" aria-label={t(mol.name)} />
  return (
    <figure className="molecule">
      {cycle ? <button onClick={() => setCur(order[(order.indexOf(cur) + 1) % order.length])} title={t({ en: 'Next molecule', fr: 'Molécule suivante', it: 'Molecola successiva' })}>{canvas}</button> : canvas}
      <figcaption>{t(mol.name)}</figcaption>
    </figure>
  )
}
