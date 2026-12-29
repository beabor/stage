import type { LabId, T } from '../data/profile'
import { annualEnergy, carnotWork, DIFF, erfc, ergun, exchanger, idealLiquefaction, penetration, roomLoad, volkersen } from './models'

export interface Slider { key: string; label: T; min: number; max: number; step: number; value: number; unit: string; digits?: number; map?: (v: number) => number }
export interface Series { name: T; f: (x: number) => number; kind: 'main' | 'dash' | 'dot' }
export interface Lab {
  title: T
  caption: T
  /** Sostituisce la nota standard sotto il modello */
  note?: T
  sliders: Slider[]
  x: { label: T; unit: string; range: (p: Record<string, number>) => [number, number] }
  y: { label: T; unit: string; range?: (p: Record<string, number>) => [number, number] }
  series: (p: Record<string, number>) => Series[]
  marker?: (p: Record<string, number>) => number
  target?: { value: number; label: T }
  read: (p: Record<string, number>) => { label: T; value: number; unit: string; digits: number }[]
}
const d = (en: string, fr: string, it: string): T => ({ en, fr, it })

export const labs: Record<LabId, Lab> = {
  exchanger: {
    title: d('Fewer tubes or less pumping?', 'Moins de tubes ou moins de pompage ?', 'Meno tubi o meno pompaggio?'),
    caption: d('Tubes needed for the 5.11 MW of my project. Add passes and watch the water speed up and the pressure drop climb.', 'Tubes nécessaires pour les 5,11 MW de mon projet. Ajoutez des passes : l’eau accélère et la perte de charge grimpe.', "Tubi necessari per i 5,11 MW del mio progetto. Aggiungi passaggi: l'acqua accelera e la perdita di carico sale."),
    note: d('Duty, fluids and tube size come from my project. My design uses 530 tubes, slightly more than the minimum. The limit on the water side is 0.7 atm.', "Charge, fluides et tubes sont ceux de mon projet. Mon dimensionnement compte 530 tubes, un peu plus que le minimum. La limite côté eau est de 0,7 atm.", "Carico, fluidi e tubi sono quelli del mio progetto. Il mio dimensionamento usa 530 tubi, poco più del minimo. Il limite lato acqua è 0,7 atm."),
    sliders: [
      { key: 'U', label: d('Assumed overall coefficient', 'Coefficient global supposé', 'Coefficiente globale ipotizzato'), min: 420, max: 700, step: 10, value: 600, unit: 'W/m²K' },
      { key: 't2', label: d('Water outlet temperature', "Température de sortie de l'eau", "Temperatura di uscita dell'acqua"), min: 42, max: 60, step: 1, value: 50, unit: '°C' },
      { key: 'np', label: d('Tube passes', 'Passes côté tubes', 'Passaggi lato tubi'), min: 2, max: 8, step: 2, value: 4, unit: '' },
    ],
    x: { label: d('Assumed overall coefficient', 'Coefficient global supposé', 'Coefficiente globale ipotizzato'), unit: 'W/m²K', range: () => [420, 700] },
    y: { label: d('Tubes needed', 'Tubes nécessaires', 'Tubi necessari'), unit: '' },
    series: (p) => [{ name: d('Tubes', 'Tubes', 'Tubi'), kind: 'main', f: (x) => exchanger(x, p.t2, p.np).tubes }],
    marker: (p) => p.U,
    target: { value: 530, label: d('530, my design', '530, mon dimensionnement', '530, il mio progetto') },
    read: (p) => {
      const e = exchanger(p.U, p.t2, p.np)
      return [
        { label: d('Exchange area', "Surface d'échange", 'Superficie di scambio'), value: e.area, unit: 'm²', digits: 0 },
        { label: d('Tubes', 'Tubes', 'Tubi'), value: Math.ceil(e.tubes), unit: '', digits: 0 },
        { label: d('Water velocity', "Vitesse de l'eau", "Velocità dell'acqua"), value: e.u, unit: 'm/s', digits: 2 },
        { label: d('Water pressure drop', "Perte de charge de l'eau", "Perdita di carico dell'acqua"), value: e.dp, unit: 'atm', digits: 2 },
      ]
    },
  },
  liquefaction: {
    title: d('The price of cold', 'Le prix du froid', 'Il prezzo del freddo'),
    caption: d('Minimum work to remove 1 kJ of heat, down to the boiling point of methane at 1 atm.', "Travail minimal pour extraire 1 kJ de chaleur, jusqu'au point d'ébullition du méthane à 1 atm.", 'Lavoro minimo per sottrarre 1 kJ di calore, fino al punto di ebollizione del metano a 1 atm.'),
    sliders: [
      { key: 't0', label: d('Ambient temperature', 'Température ambiante', 'Temperatura ambiente'), min: 0, max: 40, step: 1, value: 25, unit: '°C' },
      { key: 'eta', label: d('Exergy efficiency', 'Rendement exergétique', 'Efficienza exergetica'), min: 15, max: 70, step: 1, value: 40, unit: '%' },
    ],
    x: { label: d('Temperature of the gas', 'Température du gaz', 'Temperatura del gas'), unit: '°C', range: (p) => [-161.5, p.t0] },
    y: { label: d('Work per kJ of heat', 'Travail par kJ de chaleur', 'Lavoro per kJ di calore'), unit: 'kJ' },
    series: (p) => [{ name: d('Minimum work', 'Travail minimal', 'Lavoro minimo'), kind: 'main', f: (x) => carnotWork(p.t0, x) }],
    read: (p) => {
      const w = idealLiquefaction(p.t0), real = w / (p.eta / 100)
      return [
        { label: d('Ideal work', 'Travail idéal', 'Lavoro ideale'), value: w, unit: 'kWh/kg', digits: 2 },
        { label: d('Real work', 'Travail réel', 'Lavoro reale'), value: real, unit: 'kWh/kg', digits: 2 },
        { label: d('Exergy destroyed', 'Exergie détruite', 'Exergia distrutta'), value: real - w, unit: 'kWh/kg', digits: 2 },
      ]
    },
  },
  wind: {
    title: d('How much does the wind give?', 'Combien donne le vent ?', 'Quanto dà il vento?'),
    caption: d('Yearly energy of a small turbine against the 5,200 kWh of my project.', "Énergie annuelle d'une petite éolienne face aux 5 200 kWh de mon projet.", 'Energia annua di una piccola turbina rispetto ai 5.200 kWh del mio progetto.'),
    sliders: [
      { key: 'v', label: d('Mean wind speed', 'Vitesse moyenne du vent', 'Velocità media del vento'), min: 1, max: 8, step: 0.1, value: 5, unit: 'm/s', digits: 1 },
      { key: 'dia', label: d('Rotor diameter', 'Diamètre du rotor', 'Diametro del rotore'), min: 1.5, max: 6, step: 0.1, value: 3.9, unit: 'm', digits: 1 },
      { key: 'cp', label: d('Power coefficient', 'Coefficient de puissance', 'Coefficiente di potenza'), min: 0.2, max: 0.45, step: 0.01, value: 0.35, unit: '', digits: 2 },
    ],
    x: { label: d('Mean wind speed', 'Vitesse moyenne du vent', 'Velocità media del vento'), unit: 'm/s', range: () => [1, 8] },
    y: { label: d('Energy per year', 'Énergie par an', 'Energia annua'), unit: 'kWh' },
    series: (p) => [{ name: d('Yearly energy', 'Énergie annuelle', 'Energia annua'), kind: 'main', f: (x) => annualEnergy(x, p.dia, p.cp) }],
    marker: (p) => p.v,
    target: { value: 5200, label: d('5,200 kWh', '5 200 kWh', '5.200 kWh') },
    read: (p) => {
      const e = annualEnergy(p.v, p.dia, p.cp)
      return [
        { label: d('Yearly energy', 'Énergie annuelle', 'Energia annua'), value: e, unit: 'kWh', digits: 0 },
        { label: d('Share of the target', "Part de l'objectif", "Quota dell'obiettivo"), value: (e / 5200) * 100, unit: '%', digits: 0 },
      ]
    },
  },
  ergun: {
    title: d('Pressure drop in a packed bed', 'Perte de charge dans un lit fixe', 'Perdita di carico in un letto fisso'),
    caption: d('Ergun equation for a light organic liquid.', "Équation d'Ergun pour un liquide organique léger.", 'Equazione di Ergun per un liquido organico leggero.'),
    sliders: [
      { key: 'dp', label: d('Particle size', 'Taille des particules', 'Dimensione delle particelle'), min: 0.5, max: 5, step: 0.1, value: 1.5, unit: 'mm', digits: 1 },
      { key: 'eps', label: d('Void fraction', 'Taux de vide', 'Grado di vuoto'), min: 0.3, max: 0.6, step: 0.01, value: 0.4, unit: '', digits: 2 },
      { key: 'u', label: d('Superficial velocity', 'Vitesse superficielle', 'Velocità superficiale'), min: 1, max: 50, step: 1, value: 25, unit: 'mm/s' },
    ],
    x: { label: d('Superficial velocity', 'Vitesse superficielle', 'Velocità superficiale'), unit: 'mm/s', range: () => [0, 50] },
    y: { label: d('Pressure drop', 'Perte de charge', 'Perdita di carico'), unit: 'kPa/m' },
    series: (p) => [
      { name: d('Total', 'Total', 'Totale'), kind: 'main', f: (x) => ergun(x, p.dp, p.eps).total },
      { name: d('Viscous part only', 'Part visqueuse seule', 'Solo parte viscosa'), kind: 'dash', f: (x) => ergun(x, p.dp, p.eps).viscous },
    ],
    marker: (p) => p.u,
    read: (p) => {
      const e = ergun(p.u, p.dp, p.eps)
      return [
        { label: d('Pressure drop', 'Perte de charge', 'Perdita di carico'), value: e.total, unit: 'kPa/m', digits: 1 },
        { label: d('Viscous share', 'Part visqueuse', 'Quota viscosa'), value: (e.viscous / e.total) * 100, unit: '%', digits: 0 },
        { label: d('Particle Reynolds', 'Reynolds particulaire', 'Reynolds di particella'), value: e.re, unit: '', digits: 0 },
      ]
    },
  },
  joint: {
    title: d('Where a lap joint works hardest', 'Où un joint à recouvrement travaille le plus', 'Dove un giunto lavora di più'),
    caption: d('Volkersen shear-lag model, epoxy adhesive and 2 mm adherends. The ends carry the peak.', 'Modèle de Volkersen, adhésif époxy et substrats de 2 mm. Les extrémités portent le pic.', 'Modello di Volkersen, adesivo epossidico e aderendi da 2 mm. Il picco è alle estremità.'),
    sliders: [
      { key: 'L', label: d('Overlap length', 'Longueur de recouvrement', 'Lunghezza di sovrapposizione'), min: 5, max: 50, step: 1, value: 25, unit: 'mm' },
      { key: 'ta', label: d('Adhesive thickness', "Épaisseur d'adhésif", "Spessore dell'adesivo"), min: 0.05, max: 1, step: 0.05, value: 0.2, unit: 'mm', digits: 2 },
      { key: 'E', label: d('Laminate stiffness', 'Rigidité du stratifié', 'Rigidezza del laminato'), min: 40, max: 140, step: 5, value: 70, unit: 'GPa' },
    ],
    x: { label: d('Position along the overlap', 'Position le long du recouvrement', 'Posizione lungo la sovrapposizione'), unit: 'mm', range: (p) => [0, p.L] },
    y: { label: d('Shear stress / average', 'Cisaillement / moyenne', 'Taglio / media'), unit: '×' },
    series: (p) => [{ name: d('Shear stress', 'Cisaillement', 'Tensione di taglio'), kind: 'main', f: (x) => volkersen(x - p.L / 2, p.L, p.ta, p.E) }],
    target: { value: 1, label: d('average', 'moyenne', 'media') },
    read: (p) => [
      { label: d('Peak at the ends', 'Pic aux extrémités', 'Picco alle estremità'), value: volkersen(p.L / 2, p.L, p.ta, p.E), unit: '×', digits: 1 },
      { label: d('Stress in the middle', 'Contrainte au milieu', 'Tensione al centro'), value: volkersen(0, p.L, p.ta, p.E), unit: '×', digits: 2 },
    ],
  },
  transport: {
    title: d('Three transfers, one equation', 'Trois transferts, une équation', 'Tre trasporti, una equazione'),
    caption: d('How far a change at the wall reaches into still water.', "Jusqu'où un changement à la paroi pénètre dans une eau immobile.", "Fin dove una variazione alla parete penetra nell'acqua ferma."),
    sliders: [{ key: 's', label: d('Time since the change', 'Temps écoulé', 'Tempo trascorso'), min: 1, max: 600, step: 1, value: 60, unit: 's' }],
    x: { label: d('Distance from the wall', 'Distance de la paroi', 'Distanza dalla parete'), unit: 'mm', range: (p) => [0, 1.5 * penetration(DIFF.momentum, p.s)] },
    y: { label: d('Relative change', 'Variation relative', 'Variazione relativa'), unit: '', range: () => [0, 1] },
    series: (p) => [
      { name: d('Momentum', 'Quantité de mouvement', 'Quantità di moto'), kind: 'main', f: (x) => erfc(x / penetration(DIFF.momentum, p.s)) },
      { name: d('Heat', 'Chaleur', 'Calore'), kind: 'dash', f: (x) => erfc(x / penetration(DIFF.heat, p.s)) },
      { name: d('Mass', 'Matière', 'Materia'), kind: 'dot', f: (x) => erfc(x / penetration(DIFF.mass, p.s)) },
    ],
    read: (p) => [
      { label: d('Momentum depth', 'Profondeur, quantité de mouvement', 'Profondità, quantità di moto'), value: penetration(DIFF.momentum, p.s), unit: 'mm', digits: 1 },
      { label: d('Heat depth', 'Profondeur, chaleur', 'Profondità, calore'), value: penetration(DIFF.heat, p.s), unit: 'mm', digits: 1 },
      { label: d('Mass depth', 'Profondeur, matière', 'Profondità, materia'), value: penetration(DIFF.mass, p.s), unit: 'mm', digits: 2 },
    ],
  },
  hvac: {
    title: d('Walls or air?', 'Les murs ou l’air ?', "Le pareti o l'aria?"),
    caption: d('Winter heat loss of one 20 m² room kept at 22 °C, without heat recovery.', "Pertes hivernales d'une chambre de 20 m² maintenue à 22 °C, sans récupération de chaleur.", 'Dispersione invernale di una stanza di 20 m² a 22 °C, senza recupero di calore.'),
    sliders: [
      { key: 'to', label: d('Outdoor temperature', 'Température extérieure', 'Temperatura esterna'), min: -10, max: 15, step: 1, value: -5, unit: '°C' },
      { key: 'U', label: d('Wall transmittance U', 'Transmittance U du mur', 'Trasmittanza U della parete'), min: 0.2, max: 1.6, step: 0.05, value: 0.4, unit: 'W/m²K', digits: 2 },
      { key: 'n', label: d('Air changes per hour', "Renouvellements d'air par heure", "Ricambi d'aria all'ora"), min: 1, max: 12, step: 1, value: 6, unit: '1/h' },
    ],
    x: { label: d('Air changes per hour', "Renouvellements d'air par heure", "Ricambi d'aria all'ora"), unit: '1/h', range: () => [0, 12] },
    y: { label: d('Heat load', 'Charge thermique', 'Carico termico'), unit: 'W' },
    series: (p) => [
      { name: d('Total load', 'Charge totale', 'Carico totale'), kind: 'main', f: (x) => roomLoad(p.to, p.U, x).total },
      { name: d('Walls only', 'Murs seuls', 'Solo pareti'), kind: 'dash', f: (x) => roomLoad(p.to, p.U, x).walls },
    ],
    marker: (p) => p.n,
    read: (p) => {
      const r = roomLoad(p.to, p.U, p.n)
      return [
        { label: d('Heat load', 'Charge thermique', 'Carico termico'), value: r.total, unit: 'W', digits: 0 },
        { label: d('Carried by the air', "Part due à l'air", "Dovuto all'aria"), value: (r.air / r.total) * 100, unit: '%', digits: 0 },
      ]
    },
  },
}
