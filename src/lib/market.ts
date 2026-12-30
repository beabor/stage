import type { T } from '../data/profile'
import type { Lab } from './labs'
const d = (en: string, fr: string, it: string): T => ({ en, fr, it })

/** Numeri indice: OPEX iniziale = 100 all'anno, investimento = 100, tasso 10%. Nessun dato di Syntetica. */
const R = 0.1, CAPEX = 100
const opex = (p: Record<string, number>) => 100 * (1 - (p.share / 100) * (p.saved / 100))
/** NPV dopo n anni con margine annuo costante */
export const npv = (margin: number, n: number) => -CAPEX + (margin * (1 - (1 + R) ** -n)) / R
/** Anni per arrivare a NPV = 0 (Infinity se non ci arriva mai) */
export const payback = (margin: number) => (margin <= CAPEX * R ? Infinity : -Math.log(1 - (CAPEX * R) / margin) / Math.log(1 + R))

export const marketLab: Lab = {
  title: d('A small saving weighs a lot on the margin', 'Une petite économie pèse beaucoup sur la marge', 'Un piccolo risparmio pesa molto sul margine'),
  caption: d('When the margin is thin, a few points less of OPEX shorten the time to a positive NPV by years. Move the sliders to see it.', 'Quand la marge est mince, quelques points d\'OPEX en moins avancent de plusieurs années une VAN positive. Déplacez les curseurs pour le voir.', 'Quando il margine è sottile, pochi punti in meno di OPEX anticipano di anni un NPV positivo. Sposta i cursori per vederlo.'),
  note: d('Illustrative example with index numbers, not Syntetica data. Initial OPEX is 100 a year, the investment is 100, the discount rate is 10%, and the cost of the energy measures is not included.', 'Exemple illustratif avec des indices, pas des données de Syntetica. L\'OPEX initial vaut 100 par an, l\'investissement 100, le taux d\'actualisation 10 %, et le coût des mesures d\'efficacité n\'est pas compris.', 'Esempio illustrativo con numeri indice, non dati di Syntetica. L\'OPEX iniziale vale 100 all\'anno, l\'investimento 100, il tasso di sconto è il 10% e il costo degli interventi di efficienza non è incluso.'),
  sliders: [
    { key: 'share', label: d('Energy share of OPEX', 'Part de l\'énergie dans l\'OPEX', 'Quota dell\'energia nell\'OPEX'), min: 10, max: 45, step: 1, value: 30, unit: '%' },
    { key: 'saved', label: d('Energy saved', 'Énergie économisée', 'Energia risparmiata'), min: 0, max: 50, step: 1, value: 25, unit: '%' },
    { key: 'price', label: d('Selling price (initial OPEX = 100)', 'Prix de vente (OPEX initial = 100)', 'Prezzo di vendita (OPEX iniziale = 100)'), min: 105, max: 140, step: 1, value: 120, unit: '' },
  ],
  x: { label: d('Years of operation', 'Années d\'exploitation', 'Anni di esercizio'), unit: '', range: () => [0, 15] },
  y: { label: d('NPV, index', 'VAN, indice', 'NPV, indice'), unit: '', range: (p) => [-CAPEX * 1.1, Math.max(40, npv(p.price - opex(p), 15) * 1.1)] },
  series: (p) => [
    { name: d('With energy savings', 'Avec économies d\'énergie', 'Con risparmio energetico'), kind: 'main', f: (x) => npv(p.price - opex(p), x) },
    { name: d('Without', 'Sans', 'Senza'), kind: 'dash', f: (x) => npv(p.price - 100, x) },
  ],
  target: { value: 0, label: d('NPV = 0', 'VAN = 0', 'NPV = 0') },
  read: (p) => [
    { label: d('OPEX after savings', 'OPEX après économies', 'OPEX dopo il risparmio'), value: opex(p), unit: '', digits: 1 },
    { label: d('Time to positive NPV, before', 'Délai pour une VAN positive, avant', 'Tempo per un NPV positivo, prima'), value: payback(p.price - 100), unit: d('years', 'ans', 'anni'), digits: 1 },
    { label: d('Time to positive NPV, after', 'Délai pour une VAN positive, après', 'Tempo per un NPV positivo, dopo'), value: payback(p.price - opex(p)), unit: d('years', 'ans', 'anni'), digits: 1 },
  ],
}
