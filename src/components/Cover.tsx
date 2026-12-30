import type { Project, T } from '../data/profile'
import { asset } from '../lib/router'
import { useApp } from '../lib/i18n'
import { DIFF, gasProfile, volkersen } from '../lib/models'

/** Mostra project.image se presente, altrimenti un'illustrazione disegnata qui sotto. */
export default function Cover({ project }: { project: Project }) {
  const { t } = useApp()
  if (project.image) return <img className={`cover cover-${project.id}`} src={asset(project.image)} alt={project.imageAlt ? t(project.imageAlt) : t(project.title)} />
  return <svg className="cover" viewBox="0 0 640 400" preserveAspectRatio={project.lab === 'diffusion' || project.lab === 'methanator' ? 'xMidYMid meet' : 'xMidYMid slice'} style={{ background: 'var(--r0)' }} aria-hidden="true">{art[project.lab](t)}</svg>
}
const r = (i: number) => `var(--r${Math.max(0, Math.min(6, Math.round(i)))})`

const art: Record<Project['lab'], (t: (x: T) => string) => React.ReactNode> = {
  // scambiatore a fascio tubiero AES: A canale con coperchio, E fasciame a un passaggio, S testa flottante
  exchanger: () => {
    const zone = 334 / 7, ys = Array.from({ length: 8 }, (_, i) => 150 + i * 17.2)
    const label = { fontFamily: 'var(--display)', fontWeight: 800, fontSize: 40, fill: r(6), textAnchor: 'middle' as const }
    const temp = { fontFamily: 'var(--body)', fontWeight: 650, fontSize: 19, fill: r(6) }
    return <>
      <rect width="640" height="400" fill={r(1)} />
      <path d="M190 290L176 344H232L218 290M362 290L348 344H404L390 290" fill={r(6)} />
      <path d="M104 98H130V312H104ZM168 98H194V140H168ZM446 280H472V322H446Z" fill={r(3)} stroke={r(6)} strokeWidth="5" />
      <path d="M490 114H536Q602 118 602 210T536 306H490Z" fill={r(2)} stroke={r(6)} strokeWidth="6" />
      {Array.from({ length: 7 }, (_, i) => <rect key={i} x={156 + i * zone} y="130" width={zone + 0.6} height="160" fill={r([5, 5, 4, 4, 3, 3, 2][i])} />)}
      <rect x="84" y="130" width="66" height="80" fill={r(2)} /><rect x="84" y="210" width="66" height="80" fill={r(0)} />
      {ys.map((y) => <path key={y} d={`M156 ${y}H504`} stroke={r(6)} strokeWidth="9" />)}
      {ys.map((y) => <path key={y} d={`M156 ${y}H504`} stroke={r(0)} strokeWidth="5" />)}
      {Array.from({ length: 6 }, (_, i) => <rect key={i} x={153 + (i + 1) * zone} y={i % 2 ? 170 : 130} width="6" height="120" fill={r(6)} />)}
      <path d="M510 144Q566 150 566 210T510 276Z" fill={r(0)} stroke={r(6)} strokeWidth="6" />
      <path d="M156 130H490M156 290H490M84 130H150M84 290H150M84 210H150" stroke={r(6)} strokeWidth="6" />
      <path d="M70 114H84V306H70ZM144 114H157V306H144ZM484 104H496V316H484ZM500 138H511V282H500Z" fill={r(6)} />
      <text x="54" y="222" {...label}>A</text><text x="320" y="106" {...label}>E</text><text x="560" y="92" {...label}>S</text>
      <text x="206" y="112" {...temp}>116 °C</text><text x="438" y="368" textAnchor="start" {...temp}>66 °C</text>
      <text x="117" y="84" textAnchor="middle" {...temp}>50 °C</text><text x="117" y="338" textAnchor="middle" {...temp}>30 °C</text>
    </>
  },
  // scambiatore a piastre + serbatoio criogenico
  liquefaction: () => <>
    <rect width="640" height="400" fill={r(1)} />
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={70 + i * 32} y="70" width="32" height="220" fill={r(6 - i * 0.62)} />)}
    {Array.from({ length: 8 }, (_, i) => <line key={i} x1={102 + i * 32} x2={102 + i * 32} y1="70" y2="290" stroke={r(0)} strokeWidth="2" />)}
    <path d="M0 110H70M358 110H420V210H452M452 260H400V250H358M70 250H0" fill="none" stroke={r(6)} strokeWidth="7" />
    <path d="M70 110H358M70 250H358" stroke={r(0)} strokeWidth="3" strokeDasharray="10 9" />
    <path d="M490 340L474 386M572 340L588 386" stroke={r(6)} strokeWidth="9" />
    <circle cx="531" cy="250" r="98" fill={r(0)} /><path d="M439 283A98 98 0 0 0 623 283Z" fill={r(3)} /><path d="M531 152A98 98 0 0 1 531 348A130 130 0 0 0 531 152Z" fill={r(6)} opacity=".12" />
    <circle cx="531" cy="250" r="98" fill="none" stroke={r(6)} strokeWidth="6" />
  </>,
  // letto poroso: linee di flusso che aggirano i grani
  ergun: () => {
    const g: [number, number, number][] = []
    for (let i = 0; i < 9; i++) for (let j = 0; j < 5; j++) g.push([110 + i * 53 + (j % 2) * 26, 88 + j * 56, 19 + ((i * 7 + j * 5) % 6)])
    const flow = (y0: number) => {
      let d = `M0 ${y0}`
      for (let x = 8; x <= 640; x += 8) {
        let y = y0
        for (const [cx, cy, R] of g) { const dx = x - cx, dy = y0 - cy, q = dx * dx + dy * dy; y += (dy >= 0 ? 1 : -1) * R * Math.exp(-q / (R * R * 1.1)) }
        d += `L${x} ${y.toFixed(1)}`
      }
      return d
    }
    return <>
      <rect width="640" height="400" fill={r(2)} /><rect y="46" width="640" height="308" fill={r(1)} />
      {Array.from({ length: 17 }, (_, i) => <path key={i} d={flow(62 + i * 17.3)} fill="none" stroke={r(3 + (i % 3) * 0.6)} strokeWidth="3" />)}
      {g.map(([x, y, R], i) => <g key={i}><circle cx={x} cy={y} r={R} fill={r(5 + ((i * 3) % 2))} /><path d={`M${x - R * 0.6} ${y - R * 0.25}A${R * 0.66} ${R * 0.66} 0 0 1 ${x + R * 0.1} ${y - R * 0.65}`} fill="none" stroke={r(3)} strokeWidth="3" strokeLinecap="round" /></g>)}
      <path d="M0 46H640M0 354H640" stroke={r(6)} strokeWidth="7" />
    </>
  },
  // giunto: il colore dell'adesivo segue il modello di Volkersen
  joint: () => {
    const n = 40, peak = volkersen(12.5, 25, 0.2, 70)
    return <>
      <rect width="640" height="400" fill={r(1)} />
      <path d="M0 128H430V186H0Z" fill={r(6)} /><path d="M210 214H640V272H210Z" fill={r(6)} />
      {[142, 157, 172].map((y) => <path key={y} d={`M0 ${y}H430`} stroke={r(4)} strokeWidth="2" opacity=".75" />)}
      {[228, 243, 258].map((y) => <path key={y} d={`M210 ${y}H640`} stroke={r(4)} strokeWidth="2" opacity=".75" />)}
      {Array.from({ length: n }, (_, i) => { const v = volkersen(((i + 0.5) / n - 0.5) * 25, 25, 0.2, 70) / peak; return <rect key={i} x={210 + i * 5.5} y="186" width="5.7" height="28" fill={r(1.6 + v * 2.9)} /> })}
      <path d="M150 157H64M64 157l20 -12M64 157l20 12" fill="none" stroke={r(0)} strokeWidth="6" /><path d="M490 243H576M576 243l-20 -12M576 243l-20 12" fill="none" stroke={r(0)} strokeWidth="6" />
      <path d={'M' + Array.from({ length: 41 }, (_, i) => `${210 + i * 5.5},${364 - (volkersen((i / 40 - 0.5) * 25, 25, 0.2, 70) / peak) * 66}`).join('L')} fill="none" stroke={r(4)} strokeWidth="5" />
      <path d="M210 366H430" stroke={r(6)} strokeWidth="2" />
    </>
  },
  // turbine su una collina
  wind: () => <>
    <rect width="640" height="400" fill={r(1)} /><circle cx="480" cy="150" r="84" fill={r(2)} />
    {[70, 112, 196, 238].map((y, i) => <path key={y} d={`M${-20 + i * 70} ${y}q60 -16 120 0t120 0t120 0`} fill="none" stroke={r(3)} strokeWidth="3" strokeLinecap="round" />)}
    <path d="M0 320Q190 240 360 300T640 270V400H0Z" fill={r(3)} />
    {([[205, 150, 1], [420, 190, 0.7], [560, 205, 0.5]] as const).map(([x, y, s]) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-5 0L-9 175H9L5 0Z" fill={r(6)} />
      {[20, 140, 260].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 0C14 -26 9 -72 2 -112C-6 -74 -7 -30 0 0Z" fill={r(5)} />)}
      <circle r="9" fill={r(6)} /></g>)}
    <path d="M0 352Q240 290 420 340T640 322V400H0Z" fill={r(6)} />
  </>,
  hvac: () => <>
    <rect width="640" height="400" fill={r(1)} />
    <rect x="90" y="70" width="460" height="290" fill={r(6)} />
    {Array.from({ length: 24 }, (_, i) => { const c = i % 6, l = (i / 6) | 0; return <rect key={i} x={106 + c * 73} y={86 + l * 67} width="63" height="54" fill={r(1.5 + ((c * 5 + l * 3) % 7) * 0.5)} /> })}
    <path d="M106 145H545M106 212H545M106 279H545" stroke={r(3)} strokeWidth="4" />
    <rect x="250" y="38" width="96" height="32" fill={r(4)} /><rect x="400" y="48" width="60" height="22" fill={r(4)} /><path d="M0 360H640" stroke={r(6)} strokeWidth="6" />
  </>,
  // impianto ammoniaca: schema a blocchi, con il metanatore in evidenza
  methanator: (t) => {
    const W = 130, H = 74, X = [14, 175, 336, 497], Y = [52, 172, 292]
    const box: [number, number, T, string][] = [
      [0, 0, { en: 'Sulphur|removal', fr: 'Désulfu-|ration', it: 'Desolfo-|razione' }, '350–400 °C'],
      [1, 0, { en: 'Primary|reformer', fr: 'Reformeur|primaire', it: 'Reformer|primario' }, '780–830 °C'],
      [2, 0, { en: 'Secondary|reformer', fr: 'Reformeur|secondaire', it: 'Reformer|secondario' }, '≈ 1000 °C'],
      [3, 0, { en: 'CO shift|(two stages)', fr: 'Conversion|du CO', it: 'Shift del CO|(due stadi)' }, '400 / 200 °C'],
      [3, 1, { en: 'CO₂|removal', fr: 'Élimination|du CO₂', it: 'Rimozione|della CO₂' }, ''],
      [2, 1, { en: 'Methanator', fr: 'Méthaneur', it: 'Metanatore' }, '300 → 330 °C'],
      [1, 1, { en: 'Compressor', fr: 'Compresseur', it: 'Compressore' }, '100–250 bar'],
      [1, 2, { en: 'Synthesis|reactor', fr: 'Réacteur|de synthèse', it: 'Reattore|di sintesi' }, '350–550 °C'],
      [2, 2, { en: 'Cooling and|separation', fr: 'Refroidis. et|séparation', it: 'Raffredd. e|separazione' }, ''],
    ]
    const line = { fill: 'none', stroke: r(6), strokeWidth: 2.5, markerEnd: 'url(#am)' }
    const lab = { fontFamily: 'var(--body)', fontSize: 14.5, fontWeight: 600, fill: r(6) }
    return <>
      <defs><marker id="am" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="4.6" markerHeight="4.6" orient="auto"><path d="M0 0L8 4L0 8Z" fill={r(6)} /></marker></defs>
      {[0, 1, 2].map((i) => <path key={i} d={`M${X[i] + W} 89H${X[i + 1] - 1}`} {...line} />)}
      <path d={`M${X[3] + W / 2} ${Y[0] + H}V${Y[1] - 1}`} {...line} />
      <path d={`M${X[3]} 209H${X[2] + W + 1}`} {...line} /><path d={`M${X[2]} 209H${X[1] + W + 1}`} {...line} />
      <path d={`M${X[1] + W / 2} ${Y[1] + H}V${Y[2] - 1}`} {...line} /><path d={`M${X[1] + W} 329H${X[2] - 1}`} {...line} />
      <path d={`M${X[2] + W} 329H${X[3] + 24}`} {...line} />
      <path d={`M${X[2] + W / 2} ${Y[2] + H}V386H${X[1] + W / 2}V${Y[2] + H + 1}`} {...line} strokeDasharray="6 5" />
      <path d={`M${X[0] + W / 2} 26V${Y[0] - 1}`} {...line} /><path d={`M${X[1] + W / 2} 26V${Y[0] - 1}`} {...line} /><path d={`M${X[2] + W / 2} 26V${Y[0] - 1}`} {...line} />
      <path d={`M${X[3] + 110} ${Y[1] + H}V268`} {...line} />
      <g {...lab} textAnchor="middle">
        <text x={X[0] + W / 2} y="19">CH₄</text><text x={X[1] + W / 2} y="19">H₂O</text><text x={X[2] + W / 2} y="19">{t({ en: 'Air: O₂ + N₂', fr: 'Air : O₂ + N₂', it: 'Aria: O₂ + N₂' })}</text>
        <text x={X[3] + 110} y="284">CO₂</text>
        <text x={X[0] + W / 2} y="325">N₂ + 3H₂</text><text x={X[0] + W / 2} y="345">⇌ 2NH₃</text>
      </g>
      <text x={X[3] + 30} y="336" fontFamily="var(--display)" fontWeight="800" fontSize="24" fill={r(6)}>NH₃</text>
      {box.map(([c, l, name, temp]) => {
        const on = temp.startsWith('300'), n = t(name).split('|'), rows = n.length + (temp ? 1 : 0), y0 = Y[l] + H / 2 - (rows - 1) * 9.5 + 5
        return <g key={`${c}${l}`} textAnchor="middle" fontFamily="var(--body)" fill={on ? r(0) : r(6)}>
          <rect x={X[c]} y={Y[l]} width={W} height={H} fill={on ? r(5) : r(1)} stroke={r(6)} strokeWidth="2.5" />
          {n.map((w, i) => <text key={i} x={X[c] + W / 2} y={y0 + i * 19} fontSize="16" fontWeight="700">{w}</text>)}
          {temp && <text x={X[c] + W / 2} y={y0 + n.length * 19} fontSize="14">{temp}</text>}
        </g>
      })}
    </>
  },
  solar: () => <rect width="640" height="400" fill={r(3)} />,
  plate: () => <rect width="640" height="400" fill={r(2)} />,
  // condotto con due gas: la densità dei punti segue il profilo di diffusione dopo 10 minuti
  diffusion: () => {
    const rnd = (n: number) => { const q = Math.sin(n * 127.1 + 311.7) * 43758.5453; return q - Math.floor(q) }
    const lane = (D: number, y0: number, h: number, colour: string, seed: number, R: number) => [false, true].flatMap((front) => Array.from({ length: 330 }, (_, i) => {
      const x = rnd(i + seed), z = (x - 0.5) * 100, keep = rnd(i * 1.7 + seed + 9) < gasProfile(z, 600, D)
      if (keep !== front) return null // prima l'azoto, poi l'idrocarburo sopra
      return <circle key={`${seed}-${i}`} cx={50 + x * 540} cy={y0 + 12 + rnd(i * 2.3 + seed + 5) * (h - 24)} r={keep ? R : 3.4} fill={keep ? colour : r(2)} />
    }))
    return <>
      <rect width="640" height="400" fill={r(0)} />
      {([[52, DIFF.ethane, r(4), 1, 5.4], [218, DIFF.butane, r(6), 700, 7.4]] as const).map(([y, D, c, seed, R]) => <g key={y}>
        <rect x="36" y={y} width="568" height="130" rx="64" fill={r(1)} stroke={r(6)} strokeWidth="5" />
        {lane(D, y, 130, c, seed, R)}
        <path d={`M320 ${y - 16}V${y + 146}`} stroke={r(6)} strokeWidth="4" strokeDasharray="9 8" />
      </g>)}
    </>
  },
}
