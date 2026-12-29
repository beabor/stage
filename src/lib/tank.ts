/**
 * Convezione e mescolamento 2D in un serbatoio, metodo lattice Boltzmann (LBM).
 *
 *  Flusso       D2Q9, collisione TRT, forza di Guo          -> Navier-Stokes incomprimibile
 *  Temperatura  D2Q5, collisione TRT                        -> avvezione-diffusione
 *  Accoppiamento: spinta di Boussinesq  F = g beta (T - 1/2)
 *  Pareti       no-slip (bounce-back a metà cella); T = 1 sul fondo, T = 0 in alto, lati adiabatici
 *  Girante      sorgente di quantità di moto che impone una velocità assiale Up verso il basso
 *
 *  Gruppi adimensionali:  Ra = g beta dT H^3 / (nu k),  Pr = nu / k,  Re = Up D / nu
 *  Nusselt sul fondo:  Nu = -H <dT/dy> / dT     (Nu = 1: sola conduzione)
 *
 *  Validazione: npm run validate  (Rayleigh-Bénard, Clever & Busse 1974)
 */
const CX = [0, 1, -1, 0, 0, 1, -1, -1, 1]
const CY = [0, 0, 0, 1, -1, 1, -1, 1, -1]
const W = [4 / 9, 1 / 9, 1 / 9, 1 / 9, 1 / 9, 1 / 36, 1 / 36, 1 / 36, 1 / 36]
// direzioni opposte: (1,2) (3,4) (5,6) (7,8)

export interface TankOptions { nx: number; ny: number; Ra: number; Pr: number; U?: number; periodic?: boolean }

export class Tank {
  nx: number; ny: number; Ra: number; Pr: number; nu: number; k: number; gb: number; U: number; periodic: boolean
  f: Float32Array[]; f2: Float32Array[]; g: Float32Array[]; g2: Float32Array[]
  u: Float32Array; v: Float32Array; T: Float32Array
  /** girante: centro (celle), diametro, velocità assiale imposta */
  imp: { x: number; y: number; d: number; up: number }
  steps = 0
  /** frazione della spinta termica nominale: Ra è proporzionale al salto di temperatura */
  drive = 1

  constructor(o: TankOptions) {
    this.nx = o.nx; this.ny = o.ny; this.Ra = o.Ra; this.Pr = o.Pr; this.periodic = !!o.periodic
    this.U = o.U ?? 0.1 // velocità di galleggiamento, bassa rispetto al suono del reticolo (0.577)
    this.k = (this.U * this.ny) / Math.sqrt(o.Ra * o.Pr)
    this.nu = this.k * o.Pr
    this.gb = this.U ** 2 / this.ny
    const n = o.nx * o.ny, arr = (m: number) => Array.from({ length: m }, () => new Float32Array(n))
    this.f = arr(9); this.f2 = arr(9); this.g = arr(5); this.g2 = arr(5)
    this.u = new Float32Array(n); this.v = new Float32Array(n); this.T = new Float32Array(n)
    this.imp = { x: o.nx / 2, y: o.ny * 0.4, d: o.ny / 3, up: 0 }
    this.reset()
  }

  /** Fluido fermo più una piccola perturbazione */
  reset() {
    const { nx, ny } = this
    this.steps = 0; this.u.fill(0); this.v.fill(0)
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const y = (j + 0.5) / ny, x = (i + 0.5) / ny, c = j * nx + i
      const L = nx / ny, m = this.periodic ? 1 : Math.max(1, Math.round(L))
      const wave = 0.06 * Math.sin(Math.PI * y) * Math.cos((2 * Math.PI * x * m) / L + (this.periodic ? 0 : 0.7))
      // validazione: profilo conduttivo. Serbatoio: strati limite sottili e nucleo tiepido, più vicino al regime
      const base = this.periodic ? 1 - y : 0.5 + 0.5 * (Math.exp(-y / 0.07) - Math.exp(-(1 - y) / 0.07))
      const t = base + wave
      this.T[c] = t
      for (let q = 0; q < 9; q++) this.f[q][c] = W[q]
      for (let q = 0; q < 5; q++) this.g[q][c] = t * (q ? 1 / 6 : 1 / 3)
    }
  }

  step() {
    const { nx, ny, f, f2, g, g2, u, v, T, imp, periodic } = this
    const gb = this.gb * this.drive
    // tempi di rilassamento (TRT): il parametro "magico" fissa la parete e la stabilità
    const tp = 3 * this.nu + 0.5, tm = 0.5 + 3 / 16 / (tp - 0.5), wp = 1 / tp, wm = 1 / tm
    const sm = 3 * this.k + 0.5, sp = 0.5 + 0.25 / (sm - 0.5), hp = 1 / sp, hm = 1 / sm
    const ap = 1 - wp / 2, am = 1 - wm / 2
    const y0 = imp.y - 1.6, y1 = imp.y + 1.6, x0 = imp.x - imp.d / 2, x1 = imp.x + imp.d / 2
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const c = j * nx + i
      const a0 = f[0][c], a1 = f[1][c], a2 = f[2][c], a3 = f[3][c], a4 = f[4][c], a5 = f[5][c], a6 = f[6][c], a7 = f[7][c], a8 = f[8][c]
      const t = g[0][c] + g[1][c] + g[2][c] + g[3][c] + g[4][c]
      const rho = a0 + a1 + a2 + a3 + a4 + a5 + a6 + a7 + a8
      let ux = (a1 - a2 + a5 - a6 - a7 + a8) / rho, uy = (a3 - a4 + a5 - a6 + a7 - a8) / rho
      let fx = 0, fy = gb * (t - 0.5)
      if (imp.up > 0 && j >= y0 && j <= y1 && i >= x0 && i <= x1) { fx -= 0.3 * ux; fy += 0.3 * (-imp.up - uy) }
      ux += fx / (2 * rho); uy += fy / (2 * rho)
      u[c] = ux; v[c] = uy; T[c] = t
      const uu = 1.5 * (ux * ux + uy * uy), uF = 3 * (ux * fx + uy * fy)
      f2[0][c] = a0 - wp * (a0 - W[0] * rho * (1 - uu)) - ap * W[0] * uF
      for (let q = 1; q < 9; q += 2) {
        const p = q + 1, cu = CX[q] * ux + CY[q] * uy, cF = CX[q] * fx + CY[q] * fy, w = W[q]
        const A = f[q][c], B = f[p][c]
        const S = wp * ((A + B) / 2 - w * rho * (1 + 4.5 * cu * cu - uu)) - ap * w * (9 * cu * cF - uF)
        const D = wm * ((A - B) / 2 - w * rho * 3 * cu) - am * w * 3 * cF
        this.move(f2, i, j, c, q, p, A - S - D); this.move(f2, i, j, c, p, q, B - S + D)
      }
      g2[0][c] = g[0][c] - hp * (g[0][c] - t / 3)
      for (let q = 1; q < 5; q += 2) {
        const p = q + 1, cu = CX[q] * ux + CY[q] * uy, A = g[q][c], B = g[p][c]
        const S = hp * ((A + B) / 2 - t / 6), D = hm * ((A - B) / 2 - (t * cu) / 2)
        const o1 = A - S - D, o2 = B - S + D
        if (q === 3) { // verticale: temperatura imposta (anti bounce-back)
          if (j + 1 < ny) g2[3][c + nx] = o1; else g2[4][c] = -o1 // in alto T = 0
          if (j > 0) g2[4][c - nx] = o2; else g2[3][c] = -o2 + 1 / 3 // fondo T = 1
        } else { // orizzontale: lati adiabatici o periodici
          if (i + 1 < nx) g2[1][c + 1] = o1; else if (periodic) g2[1][c + 1 - nx] = o1; else g2[2][c] = o1
          if (i > 0) g2[2][c - 1] = o2; else if (periodic) g2[2][c - 1 + nx] = o2; else g2[1][c] = o2
        }
      }
    }
    this.f = f2; this.f2 = f; this.g = g2; this.g2 = g
    this.steps++
  }

  /** Propagazione verso la cella vicina, oppure rimbalzo alla parete */
  move(out: Float32Array[], i: number, j: number, c: number, q: number, opp: number, val: number) {
    let x = i + CX[q]
    const y = j + CY[q]
    if (this.periodic) x = (x + this.nx) % this.nx
    if (x < 0 || x >= this.nx || y < 0 || y >= this.ny) out[opp][c] = val
    else out[q][y * this.nx + x] = val
  }

  nusselt() {
    // gradiente alla parete del secondo ordine, dai punti a 1/2 e 3/2 cella dal fondo (T = 1)
    let s = 0
    for (let i = 0; i < this.nx; i++) s += 8 / 3 - 3 * this.T[i] + this.T[i + this.nx] / 3
    return (s / this.nx) * this.ny
  }
  reynolds() { return (this.imp.up * this.imp.d) / this.nu }
  setReynolds(re: number) { this.imp.up = (re * this.nu) / this.imp.d }
  /** Interpolazione bilineare in coordinate di cella */
  at(a: Float32Array, x: number, y: number) {
    const { nx, ny } = this
    x = Math.min(nx - 1.001, Math.max(0, x - 0.5)); y = Math.min(ny - 1.001, Math.max(0, y - 0.5))
    const i = x | 0, j = y | 0, s = x - i, t = y - j, c = j * nx + i
    return (1 - t) * ((1 - s) * a[c] + s * a[c + 1]) + t * ((1 - s) * a[c + nx] + s * a[c + nx + 1])
  }
}
