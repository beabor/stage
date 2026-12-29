/** Formule delle simulazioni. Nessuna dipendenza dall'interfaccia: facili da leggere e verificare. */

/* --- Liquefazione del metano a 1 atm --- */
const TB = 111.7 // K, ebollizione CH4 a 1 atm
const HFG = 510 // kJ/kg
const CP = 2.12 // kJ/(kg K), media tra TB e temperatura ambiente
/** Lavoro minimo (reversibile) in kWh/kg: T0*Δs − Δh */
export function idealLiquefaction(t0C: number) {
  const T0 = t0C + 273.15
  const ds = CP * Math.log(T0 / TB) + HFG / TB
  const dh = CP * (T0 - TB) + HFG
  return (T0 * ds - dh) / 3600
}
/** Lavoro di Carnot per kJ di calore sottratto a temperatura T */
export const carnotWork = (t0C: number, tC: number) => (t0C + 273.15) / (tC + 273.15) - 1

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

/* --- Eolico: distribuzione di Rayleigh integrata sulla curva di potenza --- */
export function annualEnergy(vMean: number, diameter: number, cp: number) {
  const A = (Math.PI * diameter ** 2) / 4
  const [cutIn, rated, cutOut] = [3, 11, 25]
  const P = (v: number) => (v < cutIn || v > cutOut ? 0 : 0.5 * 1.225 * A * cp * Math.min(v, rated) ** 3)
  let mean = 0
  const dv = 0.05
  for (let v = dv / 2; v < 30; v += dv) {
    const pdf = ((Math.PI * v) / (2 * vMean ** 2)) * Math.exp((-Math.PI / 4) * (v / vMean) ** 2)
    mean += P(v) * pdf * dv
  }
  return (mean * 8760) / 1000 // kWh/anno
}

/* --- Ergun, perdita di carico in un letto poroso --- */
const RHO = 870 // kg/m3, liquido organico leggero
const MU = 0.6e-3 // Pa s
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

/* --- Diffusione in mezzo semi-infinito: theta = erfc(y / sqrt(4Dt)) --- */
export const DIFF = { heat: 1.43e-7, mass: 1e-9, momentum: 1e-6 } // m2/s, acqua
export function erfc(x: number) { // Abramowitz-Stegun 7.1.26, errore < 1.5e-7
  const t = 1 / (1 + 0.3275911 * x)
  return t * (0.254829592 + t * (-0.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429)))) * Math.exp(-x * x)
}
export const penetration = (D: number, s: number) => Math.sqrt(4 * D * s) * 1000 // mm

/* --- Carico invernale di una stanza: 20 m2, h 3 m, 12 m2 di parete esterna, 22 °C interni --- */
export function roomLoad(tOut: number, U: number, ach: number) {
  const dT = 22 - tOut
  const walls = U * 12 * dT
  const air = (1.2 * 1005 * ach * 60 * dT) / 3600
  return { walls, air, total: walls + air } // W
}

/* --- Scale-up di serbatoi agitati --- */
export type Rule = 'pv' | 'tip' | 're'
export function scaleUp(k: number, n1: number, rule: Rule) {
  const n = n1 * k ** { pv: -2 / 3, tip: -1, re: -2 }[rule]
  const r = n / n1
  return { n, pv: r ** 3 * k ** 2, tip: r * k, time: 1 / r, re: r * k ** 2 }
}
