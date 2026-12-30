/** Formule delle simulazioni. Nessuna dipendenza dall'interfaccia: facili da leggere e verificare. */

/* --- Scambiatore a fascio tubiero 1/2n: dati di servizio del progetto --- */
export function exchanger(Ud: number, t2: number, passes: number) {
  const [T1, T2, t1] = [116, 66, 30] // °C, olio in/out e acqua in
  const di = 0.01905, de = 0.02325, l = 4.88, rho = 990, mu = 0.72e-3
  const q = (160000 / 3600) * 2300 * (T1 - T2) // W
  const W = q / (4190 * (t2 - t1)) // kg/s di acqua
  const a = T1 - t2, b = T2 - t1
  const lmtd = Math.abs(a - b) < 1e-6 ? a : (a - b) / Math.log(a / b)
  const R = (T1 - T2) / (t2 - t1), S = (t2 - t1) / (T1 - t1), r = Math.sqrt(R * R + 1)
  const F = (r * Math.log((1 - S) / (1 - R * S))) / ((R - 1) * Math.log((2 - S * (R + 1 - r)) / (2 - S * (R + 1 + r))))
  const area = q / (Ud * F * lmtd)
  const tubes = area / (Math.PI * de * l)
  const u = W / (rho * (Math.PI / 4) * di ** 2 * (tubes / passes))
  const f = 0.1 * ((rho * u * di) / mu) ** -0.24
  const dp = ((4 * f * l * passes) / di + 3 * passes) * rho * (u ** 2 / 2) / 101325 // atm, distribuite + localizzate
  return { q, W, F, area, tubes, u, dp }
}

/* --- Eolico: distribuzione di Weibull sulle curve di potenza delle turbine del progetto --- */
const CURVES = { // W, a 0, 1, 2... m/s (dopo l'ultimo valore resta costante fino a 20 m/s)
  hummer: [0, 0, 0, 0, 100, 320, 720, 1200, 1750, 2400, 2950, 3150, 3180, 3200],
  hawt: [0, 0, 20, 60, 110, 200, 310, 520, 600, 800, 1000, 1350, 1500, 1600, 1750, 1800, 1750, 1620, 1600],
  ds: [0, 0, 0, 0, 50, 220, 420, 510, 1000, 1400, 1720, 2400, 3000, 3500, 4000],
}
export function windEnergy(vMean: number, k: number, turbine: keyof typeof CURVES) { // kWh/anno
  const c = CURVES[turbine], A = vMean / (0.568 + 0.433 / k) ** (1 / k), dv = 0.05
  let mean = 0
  for (let v = dv / 2; v < 20; v += dv) {
    const i = Math.min(Math.floor(v), c.length - 1), j = Math.min(i + 1, c.length - 1)
    mean += (c[i] + (c[j] - c[i]) * (v - Math.floor(v))) * (k / A) * (v / A) ** (k - 1) * Math.exp(-((v / A) ** k)) * dv
  }
  return mean * 8.76
}

/* --- Ergun, perdita di carico in un letto poroso --- */
const RHO = 779 // kg/m3, cicloesano a 25 °C
const MU = 0.894e-3 // Pa s
export function ergun(uMm: number, dMm: number, eps: number) {
  const u = uMm / 1000, d = dMm / 1000
  const viscous = (150 * MU * (1 - eps) ** 2 * u) / (eps ** 3 * d ** 2)
  const inertial = (1.75 * RHO * (1 - eps) * u ** 2) / (eps ** 3 * d)
  return { viscous: viscous / 1000, total: (viscous + inertial) / 1000, re: (RHO * u * d) / (MU * (1 - eps)) } // kPa/m
}

/* --- Volkersen, tensione di taglio in un giunto a singola sovrapposizione --- */
export function volkersen(x: number, L: number, ta: number, E: number) {
  const G = 900 // MPa, epossidica
  const t = 2 // mm, spessore aderendo
  const w = Math.sqrt((2 * G) / (E * 1000 * t * ta))
  return (((w * L) / 2) * Math.cosh(w * x)) / Math.sinh((w * L) / 2) // tau / tau media, x dal centro
}

/* --- Diffusione di un gas nell'azoto dopo la rimozione del setto in z = 0: c/c0 = erfc(z / sqrt(4Dt)) / 2 --- */
export const DIFF = { ethane: 0.147977, butane: 0.095978 } // cm2/s, dalla relazione
export const C0 = 40.874 // mol/m3, gas ideale a 1 atm e 25 °C
export const gasProfile = (zCm: number, s: number, D: number) => {
  const x = zCm / Math.sqrt(4 * D * s)
  return x >= 0 ? erfc(x) / 2 : 1 - erfc(-x) / 2
}
export function erfc(x: number) { // Abramowitz-Stegun 7.1.26, errore < 1.5e-7
  const t = 1 / (1 + 0.3275911 * x)
  return t * (0.254829592 + t * (-0.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429)))) * Math.exp(-x * x)
}

/* --- Carico invernale di una stanza: 20 m2, h 3 m, 12 m2 di parete esterna, 22 °C interni --- */
export function roomLoad(tOut: number, U: number, ach: number) {
  const dT = 22 - tOut
  const walls = U * 12 * dT
  const air = (1.2 * 1005 * ach * 60 * dT) / 3600
  return { walls, air, total: walls + air } // W
}

/* --- Piastra di scambiatore sotto pressione: spessore minimo e conduttanza della parete --- */
export const PLATES = { titanium: { k: 19.1, sy: 345 }, aluminium: { k: 120, sy: 215 }, copper: { k: 83.5, sy: 120 } } // W/mK, MPa
const BETA = 0.5 // piastra lunga con bordi incastrati
export function plate(bar: number, spanMm: number, m: { k: number; sy: number }) {
  const t = spanMm * Math.sqrt((BETA * bar * 0.1) / m.sy) // mm
  return { t, u: m.k / t } // u in kW/m2K
}

/* --- Metanatore adiabatico: bilancio di energia e legge di Arrhenius --- */
export const methanatorOut = (co: number, co2: number, tIn = 300) => tIn + (co * 0.01 * 217e3 + co2 * 0.01 * 177e3) / 29.5 // frazioni in %, °C
export const arrhenius = (t: number, t0 = 300, ea = 80100) => Math.exp((ea / 8.314) * (1 / (t0 + 273.15) - 1 / (t + 273.15)))

/* --- Fotovoltaico: altezza del sole a Torino e produzione massima teorica (ora solare) --- */
export const sunHeight = (day: number, h: number) => { // seno dell'altezza solare
  const g = Math.PI / 180, dec = 23.45 * g * Math.cos((360 / 365) * (day - 172) * g), lat = 45.0675 * g
  return Math.sin(dec) * Math.sin(lat) + Math.cos(dec) * Math.cos(lat) * Math.cos(15 * (h - 12) * g)
}
export const pvPower = (day: number, h: number, kw = 12.5) => { const s = sunHeight(day, h); return s > 0 ? kw * 1.4883 * 0.7 ** (s ** -0.678) * s : 0 }
export const pvDay = (day: number) => { let e = 0; for (let i = 0; i < 96; i++) e += pvPower(day, i / 4) / 4; return e } // kWh

/* --- Liquefazione del biometano: ciclo Brayton inverso ad azoto (gas ideali, come in Aspen con IDEAL) --- */
const poly = (c: number[]) => ({ // cp = somma c[k]·(T/300)^k, J/mol/K
  h: (T: number) => c.reduce((a, v, k) => a + (v * 300 * (T / 300) ** (k + 1)) / (k + 1), 0),
  s: (T: number) => c.reduce((a, v, k) => a + (k ? (v * (T / 300) ** k) / k : v * Math.log(T)), 0),
})
const N2 = poly([29.05525, 0.3123, -0.59911, 0.3584]), CH4 = poly([33.50985, 0.83256, -6.51737, 7.94006])
const root = (f: (x: number) => number, a: number, b: number) => { // f crescente
  for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (f(m) > 0) b = m; else a = m }
  return (a + b) / 2
}
export function n2Cycle(flow: number, pInt: number, pMax: number) {
  const K = 273.15, n = flow / 0.0280134, nc = 27400 / 86400 / 0.0160425, Tc = 120.59
  const Q = nc * 14441.53, sens = nc * (CH4.h(40 + K) - CH4.h(Tc)), lat = Q - sens // W
  const step = (T1: number, r: number, eta: number) => { // compressione o espansione reale
    const Ts = root((T) => N2.s(T) - N2.s(T1) - 8.314462 * Math.log(r), 30, 900), dh = N2.h(Ts) - N2.h(T1)
    return root((T) => N2.h(T) - N2.h(T1) - (r > 1 ? dh / eta : dh * eta), 30, 900)
  }
  const T5 = 40 + K, T1 = 5 + K, T2 = step(T1, pInt / 5, 0.8), T4 = step(T5, pMax / pInt, 0.8)
  const T6 = root((T) => N2.h(T) + N2.h(T1) - N2.h(T5) - N2.h(step(T, 5 / pMax, 0.85)) - Q / n, 80, 313)
  const T7 = step(T6, 5 / pMax, 0.85)
  const W = (n * (N2.h(T2) - N2.h(T1) + N2.h(T4) - N2.h(T5) - N2.h(T6) + N2.h(T7))) / 1000 + 45.97 // kW
  const cold = (x: number) => root((T) => N2.h(T) - N2.h(T7) - (x * Q) / n, 30, 900) - K
  const hot = (x: number) => (x * Q <= lat ? Tc : root((T) => nc * (CH4.h(T) - CH4.h(Tc)) - x * Q + lat, 100, 400)) - K
  return { W, w: W / (27400 / 86400) / 3600, eta: 324.3 / W, T4: T4 - K, T7: T7 - K, cold, hot, pinch: Math.min(Tc - T7, Tc - K - cold(lat / Q)) }
}
