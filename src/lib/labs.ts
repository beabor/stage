import type { LabId, T } from '../data/profile'
import { windEnergy, C0, DIFF, ergun, exchanger, n2Cycle, plate, PLATES, methanatorOut, arrhenius, sunHeight, pvPower, pvDay, gasProfile, roomLoad, volkersen } from './models'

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
  read: (p: Record<string, number>) => { label: T; value: number; unit: string | T; digits: number }[]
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
    title: d('Can the nitrogen liquefy the gas?', "L'azote peut-il liquéfier le gaz ?", "L'azoto riesce a liquefare il gas?"),
    caption: d('Temperatures inside the cryogenic exchanger, from the cold end to the warm end. If the curves cross, the plant cannot work.', "Températures dans l'échangeur cryogénique, du côté froid au côté chaud. Si les courbes se croisent, l'unité ne peut pas fonctionner.", "Temperature dentro lo scambiatore criogenico, dal lato freddo a quello caldo. Se le curve si incrociano, l'impianto non può funzionare."),
    note: d('Same assumptions as my Aspen Plus model: ideal gases, no pressure drops. Starting values are those of my design. Try 5.2 kg/s to see the curves cross, or 20 bar as intermediate pressure to save power.', "Mêmes hypothèses que mon modèle Aspen Plus : gaz parfaits, sans pertes de charge. Les valeurs de départ sont celles de mon projet. Essayez 5,2 kg/s pour voir les courbes se croiser, ou 20 bar de pression intermédiaire pour économiser de la puissance.", 'Stesse ipotesi del mio modello Aspen Plus: gas ideali, senza perdite di carico. I valori iniziali sono quelli del mio progetto. Prova 5,2 kg/s per vedere le curve incrociarsi, o 20 bar di pressione intermedia per risparmiare potenza.'),
    sliders: [
      { key: 'm', label: d('Nitrogen flow', "Débit d'azote", 'Portata di azoto'), min: 5, max: 15, step: 0.1, value: 7.5, unit: 'kg/s', digits: 1 },
      { key: 'pi', label: d('Intermediate pressure', 'Pression intermédiaire', 'Pressione intermedia'), min: 8, max: 28, step: 0.1, value: 12.1, unit: 'bar', digits: 1 },
      { key: 'pf', label: d('Final pressure', 'Pression finale', 'Pressione finale'), min: 30, max: 60, step: 1, value: 55, unit: 'bar' },
    ],
    x: { label: d('Heat exchanged', 'Chaleur échangée', 'Calore scambiato'), unit: '%', range: () => [0, 100] },
    y: { label: d('Temperature', 'Température', 'Temperatura'), unit: '°C', range: () => [-200, 50] },
    series: (p) => {
      const c = n2Cycle(p.m, p.pi, p.pf)
      return [
        { name: d('Biomethane', 'Biométhane', 'Biometano'), kind: 'main', f: (x) => c.hot(x / 100) },
        { name: d('Nitrogen', 'Azote', 'Azoto'), kind: 'dash', f: (x) => c.cold(x / 100) },
      ]
    },
    marker: () => 54.5,
    read: (p) => {
      const c = n2Cycle(p.m, p.pi, p.pf)
      return [
        { label: d('Smallest gap (negative: impossible)', 'Écart minimal (négatif : impossible)', 'Distanza minima (negativa: impossibile)'), value: c.pinch, unit: '°C', digits: 1 },
        { label: d('Net power', 'Puissance nette', 'Potenza netta'), value: c.W, unit: 'kW', digits: 0 },
        { label: d('Exergy efficiency', 'Rendement exergétique', 'Efficienza exergetica'), value: c.eta * 100, unit: '%', digits: 1 },
      ]
    },
  },
  wind: {
    title: d('How much does the wind give?', 'Combien donne le vent ?', 'Quanto dà il vento?'),
    caption: d('Yearly energy of three turbines of the project against the 2,700 kWh a house of two people needs.', "Énergie annuelle de trois éoliennes du projet face aux 2 700 kWh d'un logement de deux personnes.", 'Energia annua di tre turbine del progetto rispetto ai 2.700 kWh di una casa di due persone.'),
    note: d('Power curves of my project with a full Weibull distribution, so the energy in a windy place is higher than in the report, which used only two wind classes. Try 1.4 m/s and a shape of 1.7 to see Turin.', "Courbes de puissance de mon projet avec une distribution de Weibull complète : l'énergie en lieu venteux est donc plus élevée que dans le rapport, qui n'utilisait que deux classes de vent. Essayez 1,4 m/s et une forme de 1,7 pour voir Turin.", "Curve di potenza del mio progetto con una distribuzione di Weibull completa: l'energia in un luogo ventoso è quindi più alta che nella relazione, che usava solo due classi di vento. Prova 1,4 m/s e una forma di 1,7 per vedere Torino."),
    sliders: [
      { key: 'v', label: d('Mean wind speed', 'Vitesse moyenne du vent', 'Velocità media del vento'), min: 1, max: 8, step: 0.1, value: 6.5, unit: 'm/s', digits: 1 },
      { key: 'k', label: d('Shape k (higher: steadier wind)', 'Forme k (plus haut : vent plus régulier)', 'Forma k (più alta: vento più costante)'), min: 1.3, max: 4, step: 0.1, value: 2, unit: '', digits: 1 },
    ],
    x: { label: d('Mean wind speed', 'Vitesse moyenne du vent', 'Velocità media del vento'), unit: 'm/s', range: () => [1, 8] },
    y: { label: d('Energy per year', 'Énergie par an', 'Energia annua'), unit: 'kWh' },
    series: (p) => [
      { name: { en: 'Hummer 3 kW' }, kind: 'main', f: (x) => windEnergy(x, p.k, 'hummer') },
      { name: { en: 'DS3000' }, kind: 'dash', f: (x) => windEnergy(x, p.k, 'ds') },
      { name: { en: 'HAWT1500' }, kind: 'dot', f: (x) => windEnergy(x, p.k, 'hawt') },
    ],
    marker: (p) => p.v,
    target: { value: 2700, label: d('House: 2,700 kWh', 'Logement : 2 700 kWh', 'Casa: 2.700 kWh') },
    read: (p) => [
      { label: d('Hummer 3 kW, energy', 'Hummer 3 kW, énergie', 'Hummer 3 kW, energia'), value: windEnergy(p.v, p.k, 'hummer'), unit: 'kWh', digits: 0 },
      { label: d('HAWT1500, energy', 'HAWT1500, énergie', 'HAWT1500, energia'), value: windEnergy(p.v, p.k, 'hawt'), unit: 'kWh', digits: 0 },
      { label: d('Capacity factor, Hummer', 'Facteur de charge, Hummer', 'Capacity factor, Hummer'), value: windEnergy(p.v, p.k, 'hummer') / 262.8, unit: '%', digits: 0 },
    ],
  },
  ergun: {
    title: d('Pressure drop in a packed bed', 'Perte de charge dans un lit fixe', 'Perdita di carico in un letto fisso'),
    caption: d('Ergun equation for cyclohexane at 25 °C.', "Équation d'Ergun pour le cyclohexane à 25 °C.", 'Equazione di Ergun per il cicloesano a 25 °C.'),
    note: d('The starting values are those of my project. Move them to see what the bed costs in pressure.', 'Les valeurs de départ sont celles de mon projet. Modifiez-les pour voir ce que coûte le lit en pression.', 'I valori iniziali sono quelli del mio progetto. Cambiali per vedere quanto costa il letto in pressione.'),
    sliders: [
      { key: 'dp', label: d('Particle size', 'Taille des particules', 'Dimensione delle particelle'), min: 0.5, max: 8, step: 0.1, value: 5, unit: 'mm', digits: 1 },
      { key: 'eps', label: d('Void fraction', 'Taux de vide', 'Grado di vuoto'), min: 0.3, max: 0.6, step: 0.01, value: 0.4, unit: '', digits: 2 },
      { key: 'u', label: d('Superficial velocity', 'Vitesse superficielle', 'Velocità superficiale'), min: 1, max: 20, step: 0.5, value: 5, digits: 1, unit: 'mm/s' },
    ],
    x: { label: d('Superficial velocity', 'Vitesse superficielle', 'Velocità superficiale'), unit: 'mm/s', range: () => [0, 20] },
    y: { label: d('Pressure drop', 'Perte de charge', 'Perdita di carico'), unit: 'Pa/m' },
    series: (p) => [
      { name: d('Total', 'Total', 'Totale'), kind: 'main', f: (x) => ergun(x, p.dp, p.eps).total * 1000 },
      { name: d('Viscous part only', 'Part visqueuse seule', 'Solo parte viscosa'), kind: 'dash', f: (x) => ergun(x, p.dp, p.eps).viscous * 1000 },
    ],
    marker: (p) => p.u,
    read: (p) => {
      const e = ergun(p.u, p.dp, p.eps)
      return [
        { label: d('Pressure drop', 'Perte de charge', 'Perdita di carico'), value: e.total * 1000, unit: 'Pa/m', digits: 0 },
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
  diffusion: {
    title: d('Two gases, one race', 'Deux gaz, une course', 'Due gas, una gara'),
    caption: d('Concentration along the duct after the wall at 0 cm is removed. The marker is the sensor.', "Concentration le long de la conduite après retrait de la paroi à 0 cm. Le repère est le capteur.", 'Concentrazione lungo il condotto dopo aver tolto il setto a 0 cm. Il segno è il sensore.'),
    note: d('Diffusion coefficients and starting values come from my project: sensor at 15 cm, reading after 10 minutes.', 'Coefficients de diffusion et valeurs de départ issus de mon projet : capteur à 15 cm, mesure après 10 minutes.', 'Coefficienti di diffusione e valori iniziali vengono dal mio progetto: sensore a 15 cm, lettura dopo 10 minuti.'),
    sliders: [
      { key: 'min', label: d('Time', 'Temps', 'Tempo'), min: 0.5, max: 60, step: 0.5, value: 10, unit: 'min', digits: 1 },
      { key: 'z', label: d('Sensor position', 'Position du capteur', 'Posizione del sensore'), min: 0, max: 45, step: 1, value: 15, unit: 'cm' },
    ],
    x: { label: d('Position', 'Position', 'Posizione'), unit: 'cm', range: () => [-50, 50] },
    y: { label: d('Relative concentration', 'Concentration relative', 'Concentrazione relativa'), unit: '', range: () => [0, 1] },
    series: (p) => [
      { name: d('Ethane', 'Éthane', 'Etano'), kind: 'main', f: (x) => gasProfile(x, p.min * 60, DIFF.ethane) },
      { name: d('Butane', 'Butane', 'Butano'), kind: 'dash', f: (x) => gasProfile(x, p.min * 60, DIFF.butane) },
    ],
    marker: (p) => p.z,
    read: (p) => [
      { label: d('Ethane at the sensor', 'Éthane au capteur', 'Etano al sensore'), value: C0 * gasProfile(p.z, p.min * 60, DIFF.ethane), unit: 'mol/m³', digits: 2 },
      { label: d('Butane at the sensor', 'Butane au capteur', 'Butano al sensore'), value: C0 * gasProfile(p.z, p.min * 60, DIFF.butane), unit: 'mol/m³', digits: 2 },
    ],
  },
  solar: {
    title: d('How much could this roof give?', 'Combien ce toit pourrait-il donner ?', 'Quanto potrebbe dare questo tetto?'),
    caption: d('Highest possible power on a clear day in Turin, and what is left with a plant that performs worse.', "Puissance maximale par temps clair à Turin, et ce qu'il en reste avec une installation moins performante.", "Potenza massima in una giornata serena a Torino, e quella che resta se l'impianto rende meno."),
    note: d('Sun model from my project, for a 12.5 kW section treated as horizontal. Hours are solar time: 12 is when the sun is highest. The starting values are 3 September 2024, when the measured peak was 45% of the maximum. A real day also has clouds.', "Modèle solaire issu de mon projet, pour une section de 12,5 kW considérée comme horizontale. Les heures sont solaires : à 12, le soleil est au plus haut. Valeurs de départ : 3 septembre 2024, avec un pic mesuré à 45 % du maximum. Un jour réel a aussi des nuages.", 'Modello del sole dal mio progetto, per una sezione da 12,5 kW considerata orizzontale. Le ore sono solari: alle 12 il sole è più alto. I valori iniziali sono il 3 settembre 2024, quando il picco misurato era il 45% del massimo. Un giorno reale ha anche le nuvole.'),
    sliders: [
      { key: 'd', label: d('Day of the year', "Jour de l'année", "Giorno dell'anno"), min: 1, max: 365, step: 1, value: 247, unit: '' },
      { key: 'r', label: d('Share of the maximum produced', 'Part du maximum produite', 'Quota del massimo prodotta'), min: 10, max: 100, step: 5, value: 45, unit: '%' },
    ],
    x: { label: d('Solar time', 'Heure solaire', 'Ora solare'), unit: 'h', range: () => [4, 20] },
    y: { label: d('Power', 'Puissance', 'Potenza'), unit: 'kW', range: () => [0, 13] },
    series: (p) => [
      { name: d('Maximum', 'Maximum', 'Massimo'), kind: 'main', f: (x) => pvPower(p.d, x) },
      { name: d('Produced', 'Produite', 'Prodotta'), kind: 'dash', f: (x) => (pvPower(p.d, x) * p.r) / 100 },
    ],
    marker: () => 12,
    read: (p) => [
      { label: d('Highest sun', 'Hauteur maximale du soleil', 'Altezza massima del sole'), value: (Math.asin(sunHeight(p.d, 12)) * 180) / Math.PI, unit: '°', digits: 1 },
      { label: d('Maximum energy in the day', "Énergie maximale de la journée", 'Energia massima nel giorno'), value: pvDay(p.d), unit: 'kWh', digits: 0 },
      { label: d('Energy lost', 'Énergie perdue', 'Energia persa'), value: pvDay(p.d) * (1 - p.r / 100), unit: 'kWh', digits: 0 },
    ],
  },
  methanator: {
    title: d('How much CO₂ can the methanator take?', 'Combien de CO₂ le méthaneur supporte-t-il ?', 'Quanta CO₂ sopporta il metanatore?'),
    caption: d('Gas temperature leaving the bed when all the CO and CO₂ react. The gas enters at 300 °C.', 'Température du gaz en sortie de lit quand tout le CO et le CO₂ réagissent. Le gaz entre à 300 °C.', "Temperatura del gas in uscita dal letto quando tutta la CO e la CO₂ reagiscono. Il gas entra a 300 °C."),
    note: d('Energy balance without heat losses, with constant gas properties. The rate uses the activation energy measured by Quindimil et al. on Ni/Al₂O₃ (80 kJ/mol, 315–430 °C): beyond that range it is only indicative.', "Bilan d'énergie sans pertes, avec des propriétés de gaz constantes. La vitesse utilise l'énergie d'activation mesurée par Quindimil et al. sur Ni/Al₂O₃ (80 kJ/mol, 315–430 °C) : hors de cette plage, elle est seulement indicative.", "Bilancio di energia senza perdite, con proprietà del gas costanti. La velocità usa l'energia di attivazione misurata da Quindimil et al. su Ni/Al₂O₃ (80 kJ/mol, 315–430 °C): fuori da questo intervallo è solo indicativa."),
    sliders: [
      { key: 'c', label: d('CO₂ in the gas', 'CO₂ dans le gaz', 'CO₂ nel gas'), min: 0, max: 3, step: 0.1, value: 0.1, unit: '%', digits: 1 },
      { key: 'm', label: d('CO in the gas', 'CO dans le gaz', 'CO nel gas'), min: 0, max: 1, step: 0.1, value: 0.3, unit: '%', digits: 1 },
    ],
    x: { label: d('CO₂ in the gas', 'CO₂ dans le gaz', 'CO₂ nel gas'), unit: '%', range: () => [0, 3] },
    y: { label: d('Outlet temperature', 'Température de sortie', 'Temperatura di uscita'), unit: '°C', range: () => [300, 560] },
    series: (p) => [{ name: d('Outlet temperature', 'Température de sortie', 'Temperatura di uscita'), kind: 'main', f: (x) => methanatorOut(p.m, x) }],
    marker: (p) => p.c,
    read: (p) => [
      { label: d('Outlet temperature', 'Température de sortie', 'Temperatura di uscita'), value: methanatorOut(p.m, p.c), unit: '°C', digits: 0 },
      { label: d('Temperature rise', 'Hausse de température', 'Aumento di temperatura'), value: methanatorOut(p.m, p.c) - 300, unit: '°C', digits: 0 },
      { label: d('Reaction rate, compared with the inlet', "Vitesse de réaction, par rapport à l'entrée", "Velocità di reazione, rispetto all'ingresso"), value: arrhenius(methanatorOut(p.m, p.c)), unit: '×', digits: 1 },
    ],
  },
  plate: {
    title: d('Strong and thin, or soft and thick?', 'Résistant et mince, ou tendre et épais ?', 'Resistente e sottile, o tenero e spesso?'),
    caption: d('Heat passed by the thinnest plate that holds the pressure, for each square metre and degree.', 'Chaleur transmise par la plaque la plus mince qui tient la pression, par mètre carré et par degré.', 'Calore trasmesso dalla piastra più sottile che regge la pressione, per metro quadro e per grado.'),
    note: d('Material data come from my project. It assumes a long plate with clamped edges (β = 0.5) and no safety factor. Only the metal is counted: in a real exchanger the two fluids add most of the resistance.', "Données des matériaux issues de mon projet. On suppose une plaque longue à bords encastrés (β = 0,5), sans coefficient de sécurité. Seul le métal est compté : dans un échangeur réel, les deux fluides ajoutent l'essentiel de la résistance.", 'I dati dei materiali vengono dal mio progetto. Si ipotizza una piastra lunga con bordi incastrati (β = 0,5), senza coefficiente di sicurezza. Conta solo il metallo: in uno scambiatore reale la maggior parte della resistenza viene dai due fluidi.'),
    sliders: [
      { key: 'p', label: d('Pressure difference', 'Différence de pression', 'Differenza di pressione'), min: 0.5, max: 10, step: 0.5, value: 3, unit: 'bar', digits: 1 },
      { key: 'b', label: d('Distance between supports', 'Distance entre appuis', 'Distanza tra i supporti'), min: 10, max: 100, step: 5, value: 30, unit: 'mm' },
    ],
    x: { label: d('Pressure difference', 'Différence de pression', 'Differenza di pressione'), unit: 'bar', range: () => [0.5, 10] },
    y: { label: d('Heat through the plate', 'Chaleur à travers la plaque', 'Calore attraverso la piastra'), unit: 'kW/m²K' },
    series: (p) => [
      { name: d('Aluminium 5083', 'Aluminium 5083', 'Alluminio 5083'), kind: 'main', f: (x) => plate(x, p.b, PLATES.aluminium).u },
      { name: d('Copper alloy', 'Alliage de cuivre', 'Lega di rame'), kind: 'dash', f: (x) => plate(x, p.b, PLATES.copper).u },
      { name: d('Titanium', 'Titane', 'Titanio'), kind: 'dot', f: (x) => plate(x, p.b, PLATES.titanium).u },
    ],
    marker: (p) => p.p,
    read: (p) => [
      { label: d('Titanium thickness', 'Épaisseur en titane', 'Spessore in titanio'), value: plate(p.p, p.b, PLATES.titanium).t, unit: 'mm', digits: 2 },
      { label: d('Aluminium thickness', 'Épaisseur en aluminium', 'Spessore in alluminio'), value: plate(p.p, p.b, PLATES.aluminium).t, unit: 'mm', digits: 2 },
      { label: d('Copper alloy thickness', 'Épaisseur en alliage de cuivre', 'Spessore in lega di rame'), value: plate(p.p, p.b, PLATES.copper).t, unit: 'mm', digits: 2 },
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
