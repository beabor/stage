/**
 * Validazione del solutore: convezione di Rayleigh-Bénard, Pr = 0.71, celle periodiche di lunghezza 2.016 H.
 * Riferimento: R. M. Clever e F. H. Busse, J. Fluid Mech. 65 (1974) 625-645.
 */
import { Tank } from '../src/lib/tank.ts'
const reference: [number, number][] = [[5000, 2.116], [10000, 2.661], [20000, 3.258], [50000, 4.245]]
console.log('Ra       Nu (LBM)   Nu (rif.)  errore')
for (const [Ra, ref] of reference) {
  const t = new Tank({ nx: 97, ny: 48, Ra, Pr: 0.71, periodic: true })
  let last = 0
  for (let s = 1; s <= 120000; s++) {
    t.step()
    if (s % 2000 === 0) { const nu = t.nusselt(); if (Math.abs(nu - last) < 1e-4) break; last = nu }
  }
  const nu = t.nusselt()
  console.log(`${String(Ra).padEnd(8)} ${nu.toFixed(3).padEnd(10)} ${ref.toFixed(3).padEnd(10)} ${(((nu - ref) / ref) * 100).toFixed(1)} %`)
}
