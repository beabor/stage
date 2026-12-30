/**
 * ============================================================
 *  QUESTO È L'UNICO FILE DA MODIFICARE PER AGGIORNARE IL SITO
 * ============================================================
 *  Ogni testo ha tre lingue: { en, fr, it }.
 *  Se lasci vuoto fr o it, il sito mostra l'inglese.
 *
 *  IMMAGINI: metti il file in  public/projects/  e scrivi il nome
 *            nel campo `image` del progetto, es. 'projects/biomethane.png'
 *  CV:       sostituisci  public/cv.pdf  (stesso nome)
 */
export type Lang = 'en' | 'fr' | 'it'
export type T = { en: string; fr?: string; it?: string }
export type StyleName = 'verde' | 'galleria' | 'bordeaux' | 'editoriale' | 'notte'
export type Category = 'energy' | 'materials' | 'fluid' | 'data'
export type LabId = 'exchanger' | 'liquefaction' | 'wind' | 'hvac' | 'ergun' | 'joint' | 'diffusion' | 'plate' | 'methanator' | 'solar'

export interface Project {
  id: string // diventa l'indirizzo della pagina: #project-<id>
  title: T
  summary: T
  period: string
  place: T
  categories: Category[]
  /** true = in evidenza (pagina iniziale e in cima a Progetti), false = "Altri progetti" */
  featured: boolean
  /** Principio fisico del progetto: nome e una spiegazione breve */
  principle: { name: T; text: T }
  tags: T[]
  /** Paragrafi della pagina di dettaglio */
  story: { heading: T; body: T }[]
  /** Grandezze: nome, significato fisico e valore reale. Vuoto = la sezione non compare. */
  quantities: { name: T; why: T; value: T }[]
  /** Immagine principale. Vuoto = illustrazione disegnata dal sito. */
  image?: string
  imageAlt?: T
  /** Versione intera con didascalia, mostrata nella pagina di dettaglio al posto della copertina */
  detailImage?: { src: string; caption: T }
  /** Altre immagini nella pagina di dettaglio (flowsheet, grafici...) */
  gallery?: { src: string; caption: T }[]
  lab: LabId
}

/* ---------- Impostazioni ---------- */
export const site = {
  /** Aspetto del sito: 'verde' | 'galleria' | 'bordeaux' | 'editoriale' | 'notte' */
  style: 'verde' as StyleName,
  /** Lingua iniziale */
  defaultLang: 'en' as Lang,
  /** false = la pagina "For Syntetica" e tutti i suoi link spariscono */
  showCompanyPage: true,
  /** false = la pagina esiste ma nessun menu ci porta: la vede solo chi riceve il link diretto #syntetica */
  companyLinks: false,
  cv: 'cv.pdf',
  cvPreview: 'cv-preview.png',
}

/* ---------- Chi sono ---------- */
export const person = {
  name: 'Beatrice Bortoli',
  email: 'beatricebortoli3@gmail.com',
  phone: '(+39) 3441244868',
  phoneHref: '+393441244868',
  linkedin: 'https://linkedin.com/in/beatrice-bortoli-3a460532b',
  location: { en: 'Lyon, France', fr: 'Lyon, France', it: 'Lione, Francia' } as T,
  headline: {
    en: 'Energy and process engineering student. Process simulation, transport phenomena and materials.',
    fr: 'Étudiante en génie énergétique et des procédés. Simulation de procédés, phénomènes de transfert et matériaux.',
    it: 'Studentessa di ingegneria energetica e di processo. Simulazione di processo, fenomeni di trasporto e materiali.',
  } as T,
  availability: {
    en: 'I am looking for a 6-month end-of-studies internship from March 2027.',
    fr: "Je recherche un stage de fin d'études de 6 mois à partir de mars 2027.",
    it: 'Cerco uno stage di fine studi di 6 mesi a partire da marzo 2027.',
  } as T,
  facts: [
    {
      label: { en: 'Now', fr: 'Actuellement', it: 'Ora' },
      value: { en: 'Erasmus exchange, École Centrale de Lyon', fr: 'Échange Erasmus, École Centrale de Lyon', it: 'Scambio Erasmus, École Centrale de Lyon' },
    },
    {
      label: { en: 'MSc', fr: 'Master', it: 'Magistrale' },
      value: { en: 'Energy and Nuclear Engineering, Politecnico di Torino', fr: 'Génie énergétique et nucléaire, Politecnico di Torino', it: 'Ingegneria Energetica e Nucleare, Politecnico di Torino' },
    },
    {
      label: { en: 'BSc', fr: 'Licence', it: 'Triennale' },
      value: { en: 'Chemical and Materials Engineering, University of Padua', fr: 'Génie chimique et des matériaux, Université de Padoue', it: 'Ingegneria Chimica e dei Materiali, Università di Padova' },
    },
    {
      label: { en: 'Languages', fr: 'Langues', it: 'Lingue' },
      value: { en: 'English C1, French B2, Italian native', fr: 'Anglais C1, français B2, italien langue maternelle', it: 'Inglese C1, francese B2, italiano madrelingua' },
    },
  ] as { label: T; value: T }[],
}

/* ---------- Categorie dei filtri ---------- */
export const categories: { id: Category; label: T }[] = [
  { id: 'energy', label: { en: 'Energy & Exergy', fr: 'Énergie & exergie', it: 'Energia ed exergia' } },
  { id: 'materials', label: { en: 'Materials & LCA', fr: 'Matériaux & ACV', it: 'Materiali e LCA' } },
  { id: 'fluid', label: { en: 'Fluid & Modelling', fr: 'Fluides & modélisation', it: 'Fluidi e modellazione' } },
  { id: 'data', label: { en: 'Data & Tools', fr: 'Données & outils', it: 'Dati e strumenti' } },
]

/* ---------- Progetti ---------- */
const did: T = { en: 'What I did', fr: "Ce que j'ai fait", it: 'Cosa ho fatto' }
const why: T = { en: 'Why it matters', fr: "Pourquoi c'est important", it: 'Perché conta' }
const polito: T = { en: 'Politecnico di Torino', fr: 'Politecnico di Torino', it: 'Politecnico di Torino' }

export const projects: Project[] = [
  {
    id: 'biomethane',
    title: { en: 'Exergy analysis of a biomethane liquefaction plant', fr: "Analyse exergétique d'une unité de liquéfaction de biométhane", it: 'Analisi exergetica di un impianto di liquefazione del biometano' },
    summary: { en: 'A closed nitrogen cycle produces the cold that turns a stream of biomethane into liquid. Exergy analysis shows where the work supplied is degraded.', fr: 'Un cycle fermé à l\'azote produit le froid qui liquéfie un courant de biométhane. L\'analyse exergétique montre où le travail fourni se dégrade.', it: 'Un ciclo chiuso ad azoto produce il freddo che trasforma una corrente di biometano in liquido. L\'analisi exergetica mostra dove si degrada il lavoro fornito.' },
    period: '2025 – 2026',
    place: { en: 'Politecnico di Torino, Thermal Design and Optimization course', fr: 'Politecnico di Torino, cours de conception et optimisation des systèmes énergétiques', it: 'Politecnico di Torino, corso di Progettazione e ottimizzazione di impianti energetici' },
    categories: ['energy', 'fluid'],
    featured: true,
    principle: {
      name: { en: 'Second law of thermodynamics', fr: 'Second principe de la thermodynamique', it: 'Secondo principio della termodinamica' },
      text: { en: 'Energy is conserved, its ability to do work is not. Heat rejected at high temperature, friction and temperature differences destroy exergy.', fr: 'L\'énergie se conserve, sa capacité à fournir du travail non. La chaleur rejetée à haute température, les frottements et les écarts de température détruisent de l\'exergie.', it: 'L\'energia si conserva, la sua capacità di compiere lavoro no. Calore ceduto ad alta temperatura, attriti e differenze di temperatura distruggono exergia.' },
    },
    tags: [{ en: 'Aspen Plus' }, { en: 'Exergy analysis', fr: 'Analyse exergétique', it: 'Analisi exergetica' }, { en: 'Process engineering', fr: 'Génie des procédés', it: 'Ingegneria di processo' }],
    story: [
      { heading: did, body: { en: 'The cold comes from nitrogen. It is compressed to 55 bar, cooled and expanded down to about −175 °C, cold enough to liquefy the biomethane in the second cryogenic exchanger. I took the state of every stream from Aspen and wrote the energy and exergy balances of the nine units.', fr: 'Le froid vient de l\'azote. Il est comprimé à 55 bar, refroidi puis détendu jusqu\'à environ −175 °C, assez froid pour liquéfier le biométhane dans le second échangeur cryogénique. J\'ai pris l\'état de chaque courant dans Aspen et j\'ai écrit les bilans d\'énergie et d\'exergie des neuf équipements.', it: 'Il freddo arriva dall\'azoto. Viene compresso a 55 bar, raffreddato ed espanso fino a circa −175 °C, abbastanza per liquefare il biometano nel secondo scambiatore criogenico. Ho preso da Aspen lo stato di ogni corrente e ho scritto i bilanci di energia ed exergia delle nove unità.' } },
      { heading: { en: 'What came out', fr: 'Ce qui en ressort', it: 'Cosa è emerso' }, body: { en: 'The largest loss is not in the cold part but in the cooler after the second compressor. The gas gets there at about 250 °C and all of that heat is thrown away. If the two stages had closer pressure ratios, the gas would come out less hot and the compressors would need less power.', fr: 'La plus grande perte n\'est pas dans la partie froide, mais dans le refroidisseur après le deuxième compresseur. Le gaz y arrive à environ 250 °C et toute cette chaleur est rejetée. Avec des rapports de pression plus proches entre les deux étages, le gaz sortirait moins chaud et les compresseurs demanderaient moins de puissance.', it: 'La perdita più grande non è nella parte fredda ma nel refrigeratore dopo il secondo compressore. Il gas ci arriva a circa 250 °C e tutto quel calore viene buttato. Con rapporti di compressione più vicini tra i due stadi il gas uscirebbe meno caldo e i compressori richiederebbero meno potenza.' } },
    ],
    quantities: [
      { name: { en: 'Mass flow rate of liquid methane', fr: 'Débit massique de méthane liquide', it: 'Portata massica di metano liquido' }, why: { en: 'The product: it sets the size of the whole plant', fr: 'Le produit : il fixe la taille de toute l\'unité', it: 'È il prodotto: fissa la taglia di tutto l\'impianto' }, value: { en: '27.4 t/day', fr: '27,4 t/jour', it: '27,4 t/giorno' } },
      { name: { en: 'Liquefaction temperature', fr: 'Température de liquéfaction', it: 'Temperatura di liquefazione' }, why: { en: 'Fixed by the vapour pressure of methane at the chosen pressure', fr: 'Fixée par la pression de vapeur du méthane à la pression choisie', it: 'Fissata dalla tensione di vapore del metano alla pressione scelta' }, value: { en: '−152.6 °C', fr: '−152,6 °C', it: '−152,6 °C' } },
      { name: { en: 'Net mechanical power', fr: 'Puissance mécanique nette', it: 'Potenza meccanica netta' }, why: { en: 'Work of the compressors minus the work returned by the expander', fr: 'Travail des compresseurs moins le travail rendu par le détendeur', it: 'Lavoro dei compressori meno quello restituito dall\'espansore' }, value: { en: '1.9 MW', fr: '1,9 MW', it: '1,9 MW' } },
      { name: { en: 'Exergy efficiency', fr: 'Rendement exergétique', it: 'Efficienza exergetica' }, why: { en: 'Minimum work of liquefaction divided by the work actually supplied', fr: 'Travail minimal de liquéfaction rapporté au travail réellement fourni', it: 'Lavoro minimo di liquefazione diviso per il lavoro realmente fornito' }, value: { en: '17%', fr: '17 %', it: '17%' } },
    ],
    image: 'projects/biomethane.png',
    imageAlt: {
      en: 'Aspen Plus flowsheet of the biomethane liquefaction plant, with temperature, pressure, flow and vapour fraction of each stream',
      fr: "Schéma Aspen Plus de l'unité de liquéfaction de biométhane, avec température, pression, débit et fraction vapeur de chaque courant",
      it: "Flowsheet Aspen Plus dell'impianto di liquefazione del biometano, con temperatura, pressione, portata e frazione di vapore di ogni corrente",
    },
    gallery: [], // TODO: { src: 'projects/biomethane-losses.png', caption: { en: '...' } }
    lab: 'liquefaction',
  },
  {
    id: 'ammonia',
    title: { en: 'Ammonia production, from natural gas to synthesis', fr: "Production d'ammoniac, du gaz naturel à la synthèse", it: "Produzione dell'ammoniaca, dal gas naturale alla sintesi" },
    summary: { en: 'From natural gas, steam and air to ammonia: reforming, gas purification and catalytic synthesis, with a closer look at the methanator.', fr: 'Du gaz naturel, de la vapeur et de l\'air à l\'ammoniac : reformage, purification du gaz et synthèse catalytique, avec un regard plus précis sur le méthaneur.', it: 'Da gas naturale, vapore e aria all\'ammoniaca: reforming, purificazione del gas e sintesi catalitica, con un approfondimento sul metanatore.' },
    period: '', // <-- scrivi qui la data, per esempio '2025'
    place: { en: 'Study of an industrial process', fr: "Étude d'un procédé industriel", it: 'Studio di un processo industriale' },
    categories: ['fluid', 'energy'],
    featured: true,
    principle: {
      name: { en: 'Equilibrium against kinetics', fr: 'Équilibre contre cinétique', it: 'Equilibrio contro cinetica' },
      text: { en: 'In exothermic reactions a low temperature favours conversion, a high one favours speed. The catalyst makes the compromise possible.', fr: 'Dans les réactions exothermiques, une basse température favorise la conversion, une température élevée la vitesse. Le catalyseur rend le compromis possible.', it: 'Nelle reazioni esotermiche una temperatura bassa favorisce la conversione, una alta la velocità. Il catalizzatore rende possibile il compromesso.' },
    },
    tags: [{ en: 'Process engineering', fr: 'Génie des procédés', it: 'Ingegneria di processo' }, { en: 'Reaction kinetics', fr: 'Cinétique', it: 'Cinetica' }, { en: 'Heterogeneous catalysis', fr: 'Catalyse hétérogène', it: 'Catalisi eterogenea' }],
    story: [
      { heading: { en: 'The process', fr: 'Le procédé', it: 'Il processo' }, body: { en: 'Ammonia needs three parts of hydrogen and one of nitrogen. The hydrogen comes from natural gas and steam, the nitrogen from air. Most of the plant is there to clean the gas, because sulphur, CO and CO₂ would damage the catalysts further down the line.', fr: 'L\'ammoniac demande trois parts d\'hydrogène et une d\'azote. L\'hydrogène vient du gaz naturel et de la vapeur, l\'azote de l\'air. Une grande partie de l\'usine sert à nettoyer le gaz, car le soufre, le CO et le CO₂ abîmeraient les catalyseurs en aval.', it: 'Per l\'ammoniaca servono tre parti di idrogeno e una di azoto. L\'idrogeno viene da gas naturale e vapore, l\'azoto dall\'aria. Gran parte dell\'impianto serve a pulire il gas, perché zolfo, CO e CO₂ rovinerebbero i catalizzatori più a valle.' } },
      { heading: { en: 'The delicate point', fr: 'Le point délicat', it: 'Il punto delicato' }, body: { en: 'The part I looked at most is the methanator. The gas enters at 300 °C and 30 bar over a nickel catalyst and leaves at about 330 °C, with the traces of CO and CO₂ turned into methane. If too much CO₂ slips through from the previous step, the reaction heats itself up and can ruin the catalyst. For this reason an analyser checks the gas at the inlet, and above a certain limit the reactor is isolated.', fr: 'La partie que j\'ai le plus regardée est le méthaneur. Le gaz entre à 300 °C et 30 bar sur un catalyseur au nickel et sort à environ 330 °C, avec les traces de CO et de CO₂ transformées en méthane. Si trop de CO₂ passe de l\'étape précédente, la réaction s\'échauffe toute seule et peut abîmer le catalyseur. C\'est pourquoi un analyseur contrôle le gaz à l\'entrée et, au-delà d\'une limite, le réacteur est isolé.', it: 'La parte che ho guardato di più è il metanatore. Il gas entra a 300 °C e 30 bar su un catalizzatore al nichel ed esce a circa 330 °C, con le tracce di CO e CO₂ trasformate in metano. Se dal passaggio precedente arriva troppa CO₂, la reazione si scalda da sola e può rovinare il catalizzatore. Per questo un analizzatore controlla il gas in ingresso e, oltre un certo limite, il reattore viene isolato.' } },
    ],
    quantities: [
      { name: { en: 'Methanator inlet temperature', fr: 'Température d\'entrée du méthaneur', it: 'Temperatura di ingresso del metanatore' }, why: { en: 'High enough for the nickel to be active, low enough to avoid sintering', fr: 'Assez élevée pour activer le nickel, assez basse pour éviter le frittage', it: 'Abbastanza alta perché il nichel sia attivo, abbastanza bassa da evitare la sinterizzazione' }, value: { en: '300 °C' } },
      { name: { en: 'Adiabatic temperature rise', fr: 'Élévation adiabatique de température', it: 'Aumento adiabatico di temperatura' }, why: { en: 'Heat of reaction kept by the gas: it grows with the carbon oxides that enter', fr: 'Chaleur de réaction conservée par le gaz : elle croît avec les oxydes de carbone entrants', it: 'Calore di reazione trattenuto dal gas: cresce con gli ossidi di carbonio in ingresso' }, value: { en: '30 °C' } },
      { name: { en: 'Hydrogen to nitrogen molar ratio', fr: 'Rapport molaire hydrogène/azote', it: 'Rapporto molare idrogeno/azoto' }, why: { en: 'Given by the stoichiometry of the synthesis', fr: 'Donné par la stœchiométrie de la synthèse', it: 'Dato dalla stechiometria della sintesi' }, value: { en: '3 : 1' } },
    ],
    image: 'projects/ammonia-plant.png',
    imageAlt: {
      en: 'Flowsheet of the ammonia plant in seven sections, with the methanation section framed in red',
      fr: "Schéma de l'usine d'ammoniac en sept sections, avec la section de méthanation encadrée en rouge",
      it: "Schema dell'impianto ammoniaca in sette sezioni, con la sezione di metanazione nel riquadro rosso",
    },
    gallery: [
      { src: 'projects/methanation-mechanism.jpg', caption: { en: 'How CO₂ becomes methane on nickel, on plain ceria (left) and on a carbon–ceria support (right). Gonçalves et al., Applied Catalysis B 312 (2022) 121376, CC BY 4.0, cropped.', fr: 'Comment le CO₂ devient du méthane sur le nickel, sur cérine seule (à gauche) et sur support carbone–cérine (à droite). Gonçalves et al., Applied Catalysis B 312 (2022) 121376, CC BY 4.0, recadré.', it: 'Come la CO₂ diventa metano sul nichel, su sola ceria (a sinistra) e su supporto carbonio–ceria (a destra). Gonçalves et al., Applied Catalysis B 312 (2022) 121376, CC BY 4.0, ritagliata.' } },
    ],
    lab: 'methanator',
  },
  {
    id: 'heat-exchanger',
    title: { en: 'Sizing a shell-and-tube heat exchanger', fr: "Dimensionnement d'un échangeur à faisceau tubulaire", it: 'Dimensionamento di uno scambiatore a fascio tubiero' },
    summary: { en: 'Thermal and hydraulic design of an exchanger that cools oil with water, from the heat balance to the choice of tubes, passes and baffles.', fr: 'Conception thermique et hydraulique d\'un échangeur qui refroidit de l\'huile avec de l\'eau, du bilan thermique au choix des tubes, des passes et des chicanes.', it: 'Progetto termico e idraulico di uno scambiatore che raffredda olio con acqua, dal bilancio termico alla scelta di tubi, passaggi e diaframmi.' },
    period: '12/2023',
    place: { en: 'University of Padua, Process Plant Design course', fr: "Université de Padoue, cours d'installations de procédés", it: 'Università di Padova, corso di Impiantistica di processo' },
    categories: ['energy', 'fluid'],
    featured: true,
    principle: {
      name: { en: 'Thermal resistances in series', fr: 'Résistances thermiques en série', it: 'Resistenze termiche in serie' },
      text: { en: 'Heat crosses oil, fouling, tube wall and water. The largest resistance, here the oil, decides how much area is needed.', fr: 'La chaleur traverse l\'huile, l\'encrassement, la paroi et l\'eau. La plus grande résistance, ici l\'huile, décide de la surface nécessaire.', it: 'Il calore attraversa olio, sporcamento, parete e acqua. La resistenza più grande, qui l\'olio, decide quanta superficie serve.' },
    },
    tags: [{ en: 'Heat transfer', fr: 'Transfert de chaleur', it: 'Scambio termico' }, { en: 'TEMA type AES', fr: 'Type TEMA AES', it: 'Tipo TEMA AES' }, { en: 'Pressure drop', fr: 'Pertes de charge', it: 'Perdite di carico' }],
    story: [
      { heading: did, body: { en: 'The brief gave the service: oil from 116 to 66 °C in the shell, cooling water from 30 to 50 °C in the tubes. We started from the heat balance, then chose one shell pass and four tube passes to keep the water fast enough. After that came the number of tubes, the shell and the baffles. The oil viscosity depends on the wall temperature, which is itself a result, so that part had to be iterated. Pressure drops were checked on both sides. The AES type has a removable cover and a floating head: the bundle can expand and be pulled out to be cleaned.', fr: 'L\'énoncé donnait le service : huile de 116 à 66 °C dans la calandre, eau de refroidissement de 30 à 50 °C dans les tubes. Nous sommes partis du bilan thermique, puis nous avons choisi une passe côté calandre et quatre côté tubes pour garder une eau assez rapide. Ensuite sont venus le nombre de tubes, la calandre et les chicanes. La viscosité de l\'huile dépend de la température de paroi, qui est elle-même un résultat, donc il a fallu itérer. Les pertes de charge ont été vérifiées des deux côtés. Le type AES a un couvercle démontable et une tête flottante : le faisceau peut se dilater et être sorti pour le nettoyage.', it: 'La consegna dava il servizio: olio da 116 a 66 °C nel mantello, acqua di raffreddamento da 30 a 50 °C nei tubi. Siamo partiti dal bilancio termico, poi abbiamo scelto un passaggio lato mantello e quattro lato tubi per tenere l\'acqua abbastanza veloce. Dopo sono venuti il numero di tubi, il mantello e i diaframmi. La viscosità dell\'olio dipende dalla temperatura di parete, che a sua volta è un risultato, quindi lì è servita un\'iterazione. Le perdite di carico sono state verificate sui due lati. Il tipo AES ha il coperchio rimovibile e la testa flottante: il fascio può dilatarsi e si può estrarre per pulirlo.' } },
    ],
    quantities: [
      { name: { en: 'Heat duty', fr: 'Puissance thermique échangée', it: 'Potenza termica scambiata' }, why: { en: 'Enthalpy lost by the oil and gained by the water', fr: 'Enthalpie perdue par l\'huile et gagnée par l\'eau', it: 'Entalpia persa dall\'olio e acquistata dall\'acqua' }, value: { en: '5.1 MW', fr: '5,1 MW', it: '5,1 MW' } },
      { name: { en: 'Overall heat transfer coefficient', fr: 'Coefficient global d\'échange', it: 'Coefficiente globale di scambio termico' }, why: { en: 'Inverse of the sum of all the resistances', fr: 'Inverse de la somme de toutes les résistances', it: 'Inverso della somma di tutte le resistenze' }, value: { en: '≈ 650 W/m²K' } },
      { name: { en: 'Heat transfer area', fr: 'Surface d\'échange', it: 'Superficie di scambio' }, why: { en: 'Follows from duty, coefficient and mean temperature difference', fr: 'Découle de la puissance, du coefficient et de l\'écart moyen de température', it: 'Segue da potenza, coefficiente e differenza media di temperatura' }, value: { en: '189 m²' } },
      { name: { en: 'Pressure drop, water and oil', fr: 'Perte de charge, eau et huile', it: 'Perdita di carico, acqua e olio' }, why: { en: 'The price of velocity: faster flow transfers more heat and needs more pumping', fr: 'Le prix de la vitesse : un écoulement plus rapide échange plus et demande plus de pompage', it: 'Il prezzo della velocità: un flusso più rapido scambia di più e richiede più pompaggio' }, value: { en: '0.6 / 0.2 atm', fr: '0,6 / 0,2 atm', it: '0,6 / 0,2 atm' } },
    ],
    image: 'projects/heat-exchanger.png',
    imageAlt: {
      en: 'TEMA type AES exchanger: channel with removable cover, one-pass shell and floating head',
      fr: 'Échangeur TEMA de type AES : boîte à couvercle démontable, calandre à une passe et tête flottante',
      it: 'Scambiatore TEMA di tipo AES: canale con copertura rimovibile, fasciame a un passaggio e testa flottante',
    },
    detailImage: {
      src: 'projects/heat-exchanger-full.png',
      caption: {
        en: 'The three parts of an AES exchanger: front head, shell and rear head. Drawings from Towler and Sinnott, Chemical Engineering Design, fig. 19.9.',
        fr: "Les trois parties d'un échangeur AES : tête avant, calandre et tête arrière. Dessins de Towler et Sinnott, Chemical Engineering Design, fig. 19.9.",
        it: 'Le tre parti di uno scambiatore AES: testa anteriore, fasciame e testa posteriore. Disegni da Towler e Sinnott, Chemical Engineering Design, fig. 19.9.',
      },
    },
    gallery: [],
    lab: 'exchanger',
  },
  {
    id: 'porous-bed',
    title: { en: 'Flow of cyclohexane through a porous bed', fr: 'Écoulement de cyclohexane dans un lit poreux', it: 'Flusso di cicloesano in un letto poroso' },
    summary: { en: 'Momentum and mass transport of a liquid through a duct packed with particles: pressure drop, and how a concentration front advances and widens.', fr: 'Transport de quantité de mouvement et de matière d\'un liquide dans une conduite garnie de particules : perte de charge, et avancée et élargissement d\'un front de concentration.', it: 'Trasporto di quantità di moto e di materia di un liquido in un condotto riempito di particelle: perdita di carico, e come avanza e si allarga un fronte di concentrazione.' },
    period: '02/2023 – 05/2023',
    place: { en: 'University of Padua, Transport Phenomena course', fr: 'Université de Padoue, cours de phénomènes de transfert', it: 'Università di Padova, corso di Fenomeni di trasporto' },
    categories: ['fluid'],
    featured: true,
    principle: {
      name: { en: 'Viscous friction and inertia', fr: 'Frottement visqueux et inertie', it: 'Attrito viscoso e inerzia' },
      text: { en: 'The Ergun equation adds two losses: one proportional to velocity, one to its square. Void fraction and particle size govern both.', fr: 'L\'équation d\'Ergun additionne deux pertes : l\'une proportionnelle à la vitesse, l\'autre à son carré. La porosité et la taille des particules gouvernent les deux.', it: 'L\'equazione di Ergun somma due perdite: una proporzionale alla velocità, una al suo quadrato. Grado di vuoto e dimensione delle particelle governano entrambe.' },
    },
    tags: [{ en: 'Fluid dynamics', fr: 'Mécanique des fluides', it: 'Fluidodinamica' }, { en: 'Ergun equation', fr: "Équation d'Ergun", it: 'Equazione di Ergun' }, { en: 'Axial dispersion', fr: 'Dispersion axiale', it: 'Dispersione assiale' }],
    story: [
      { heading: did, body: { en: 'The cyclohexane is at 25 °C and moves at 5 mm/s, and the particles leave 40% of the volume free. I first checked the flow regime, then got the pressure profile from the Ergun equation. As a comparison I calculated the friction on the wall of an empty tube, which is negligible here. About 70% of the loss is viscous, the rest is inertia.', fr: 'Le cyclohexane est à 25 °C et avance à 5 mm/s, et les particules laissent libre 40 % du volume. J\'ai d\'abord vérifié le régime d\'écoulement, puis obtenu le profil de pression avec l\'équation d\'Ergun. Pour comparer, j\'ai calculé le frottement sur la paroi d\'un tube vide, qui est ici négligeable. Environ 70 % de la perte est visqueuse, le reste vient de l\'inertie.', it: 'Il cicloesano è a 25 °C e si muove a 5 mm/s, e le particelle lasciano libero il 40% del volume. Prima ho controllato il regime di moto, poi ho ricavato il profilo di pressione con l\'equazione di Ergun. Per confronto ho calcolato l\'attrito sulla parete di un tubo vuoto, che qui è trascurabile. Circa il 70% della perdita è viscoso, il resto è inerzia.' } },
      { heading: { en: 'What came out', fr: 'Ce qui en ressort', it: 'Cosa è emerso' }, body: { en: 'The other part of the homework is a concentration step at the inlet. With the Ogata–Banks solution the front moves at 12.5 mm/s and gets wider along the way because of axial dispersion.', fr: 'L\'autre partie du devoir est un échelon de concentration à l\'entrée. Avec la solution d\'Ogata–Banks, le front avance à 12,5 mm/s et s\'élargit en chemin à cause de la dispersion axiale.', it: 'L\'altra parte dell\'homework è un gradino di concentrazione all\'ingresso. Con la soluzione di Ogata–Banks il fronte avanza a 12,5 mm/s e lungo la strada si allarga per la dispersione assiale.' } },
    ],
    quantities: [
      { name: { en: 'Pressure gradient in the bed', fr: 'Gradient de pression dans le lit', it: 'Gradiente di pressione nel letto' }, why: { en: 'Force needed to push the liquid between the particles', fr: 'Force nécessaire pour pousser le liquide entre les particules', it: 'Forza necessaria per spingere il liquido tra le particelle' }, value: { en: '≈ 215 Pa/m' } },
      { name: { en: 'Particle Reynolds number', fr: 'Nombre de Reynolds particulaire', it: 'Numero di Reynolds di particella' }, why: { en: 'Inertia over viscosity: a transition regime, where both count', fr: 'Inertie sur viscosité : un régime de transition, où les deux comptent', it: 'Inerzia su viscosità: un regime di transizione, in cui contano entrambe' }, value: { en: '≈ 36' } },
      { name: { en: 'Interstitial velocity', fr: 'Vitesse interstitielle', it: 'Velocità interstiziale' }, why: { en: 'Superficial velocity divided by the void fraction: the speed of the front', fr: 'Vitesse superficielle divisée par la porosité : la vitesse du front', it: 'Velocità superficiale divisa per il grado di vuoto: è la velocità del fronte' }, value: { en: '12.5 mm/s', fr: '12,5 mm/s', it: '12,5 mm/s' } },
    ],
    image: 'projects/porous-bed.jpg',
    imageAlt: {
      en: '3D view of the duct: cyclohexane molecules inside a porous bed, with the R, θ and Z axes',
      fr: 'Vue 3D de la conduite : molécules de cyclohexane dans un lit poreux, avec les axes R, θ et Z',
      it: 'Vista 3D del condotto: molecole di cicloesano in un letto poroso, con gli assi R, θ e Z',
    },
    detailImage: {
      src: 'projects/porous-bed-full.jpg',
      caption: {
        en: 'Sketch of the system: cyclohexane molecules inside the porous bed, with the cylindrical axes.',
        fr: 'Schéma du système : molécules de cyclohexane dans le lit poreux, avec les axes cylindriques.',
        it: 'Schema del sistema: molecole di cicloesano nel letto poroso, con gli assi cilindrici.',
      },
    },
    gallery: [],
    lab: 'ergun',
  },
  {
    id: 'gas-diffusion',
    title: { en: 'Diffusion of ethane and butane in nitrogen', fr: "Diffusion de l'éthane et du butane dans l'azote", it: "Diffusione di etano e butano nell'azoto" },
    summary: { en: 'Ethane and butane spread through still nitrogen. From the concentration measured at one point, the diffusion coefficient of each gas.', fr: 'L\'éthane et le butane se répandent dans de l\'azote immobile. À partir de la concentration mesurée en un point, le coefficient de diffusion de chaque gaz.', it: 'Etano e butano si diffondono nell\'azoto fermo. Dalla concentrazione misurata in un punto si ricava il coefficiente di diffusione di ciascun gas.' },
    period: '02/2023 – 05/2023',
    place: { en: 'University of Padua, Transport Phenomena course, group of four', fr: 'Université de Padoue, cours de phénomènes de transfert, groupe de quatre', it: 'Università di Padova, corso di Fenomeni di trasporto, gruppo di quattro' },
    categories: ['fluid', 'data'],
    featured: true,
    principle: {
      name: { en: 'Fick\'s law', fr: 'Loi de Fick', it: 'Legge di Fick' },
      text: { en: 'Molecules move from high to low concentration without any flow of the mixture. Lighter and smaller molecules travel faster.', fr: 'Les molécules vont des fortes vers les faibles concentrations, sans écoulement du mélange. Les plus légères et les plus petites avancent plus vite.', it: 'Le molecole si spostano da concentrazioni alte a basse senza che la miscela scorra. Quelle più leggere e piccole avanzano più in fretta.' },
    },
    tags: [{ en: 'Mass transfer', fr: 'Transfert de matière', it: 'Scambio di materia' }, { en: "Fick's law", fr: 'Loi de Fick', it: 'Legge di Fick' }, { en: 'Chapman–Enskog' }],
    story: [
      { heading: did, body: { en: 'The duct is split by a partition, with the hydrocarbon on one side and nitrogen on the other. Once the partition is removed, the gases mix only by diffusion. In a group of four we solved the unsteady balance and used the concentration given at 15 cm after 10 minutes to find the coefficient.', fr: 'La conduite est séparée par une cloison, avec l\'hydrocarbure d\'un côté et l\'azote de l\'autre. Une fois la cloison retirée, les gaz ne se mélangent que par diffusion. À quatre, nous avons résolu le bilan instationnaire et utilisé la concentration donnée à 15 cm après 10 minutes pour trouver le coefficient.', it: 'Il condotto è diviso da un setto, con l\'idrocarburo da una parte e l\'azoto dall\'altra. Tolto il setto, i gas si mescolano solo per diffusione. In quattro abbiamo risolto il bilancio non stazionario e usato la concentrazione data a 15 cm dopo 10 minuti per trovare il coefficiente.' } },
      { heading: { en: 'What came out', fr: 'Ce qui en ressort', it: 'Cosa è emerso' }, body: { en: 'Ethane turned out about 1.5 times faster than butane. We then compared the values with Chapman–Enskog theory: the difference is 3.5% for ethane and 6.5% for butane.', fr: 'L\'éthane s\'est révélé environ 1,5 fois plus rapide que le butane. Nous avons ensuite comparé les valeurs à la théorie de Chapman–Enskog : l\'écart est de 3,5 % pour l\'éthane et de 6,5 % pour le butane.', it: 'L\'etano è risultato circa 1,5 volte più veloce del butano. Poi abbiamo confrontato i valori con la teoria di Chapman–Enskog: la differenza è del 3,5% per l\'etano e del 6,5% per il butano.' } },
    ],
    quantities: [
      { name: { en: 'Diffusion coefficient of ethane in nitrogen', fr: 'Coefficient de diffusion de l\'éthane dans l\'azote', it: 'Coefficiente di diffusione dell\'etano in azoto' }, why: { en: 'From the measurement, close to the value of kinetic theory', fr: 'Issu de la mesure, proche de la valeur de la théorie cinétique', it: 'Dalla misura, vicino al valore della teoria cinetica' }, value: { en: '0.148 cm²/s', fr: '0,148 cm²/s', it: '0,148 cm²/s' } },
      { name: { en: 'Diffusion coefficient of butane in nitrogen', fr: 'Coefficient de diffusion du butane dans l\'azote', it: 'Coefficiente di diffusione del butano in azoto' }, why: { en: 'Lower than ethane: a heavier and larger molecule', fr: 'Plus faible que l\'éthane : une molécule plus lourde et plus grande', it: 'Più basso dell\'etano: è una molecola più pesante e più grande' }, value: { en: '0.096 cm²/s', fr: '0,096 cm²/s', it: '0,096 cm²/s' } },
    ],
    image: 'projects/gas-diffusion.png',
    imageAlt: {
      en: 'Seven stages of mixing: nitrogen above, ethane or butane below, before and after the wall between them is removed',
      fr: "Sept étapes du mélange : azote en haut, éthane ou butane en bas, avant et après le retrait de la paroi",
      it: 'Sette fasi del mescolamento: azoto sopra, etano o butano sotto, prima e dopo aver tolto il setto',
    },
    detailImage: {
      src: 'projects/gas-diffusion-full.png',
      caption: {
        en: 'Once the wall is removed, nitrogen and the hydrocarbon mix by diffusion. Each hydrocarbon was studied separately.',
        fr: "Une fois la paroi retirée, l'azote et l'hydrocarbure se mélangent par diffusion. Chaque hydrocarbure a été étudié séparément.",
        it: "Tolto il setto, l'azoto e l'idrocarburo si mescolano per diffusione. Ogni idrocarburo è stato studiato separatamente.",
      },
    },
    gallery: [
      {
        src: 'projects/diffusion-ethane.png',
        caption: { en: 'Ethane in nitrogen: relative concentration along the duct, from 0 to 30 minutes.', fr: "Éthane dans l'azote : concentration relative le long de la conduite, de 0 à 30 minutes.", it: "Etano nell'azoto: concentrazione relativa lungo il condotto, da 0 a 30 minuti." },
      },
      {
        src: 'projects/diffusion-butane.png',
        caption: { en: 'Butane in nitrogen: the curves stay steeper because diffusion is slower.', fr: "Butane dans l'azote : les courbes restent plus raides car la diffusion est plus lente.", it: "Butano nell'azoto: le curve restano più ripide perché la diffusione è più lenta." },
      },
    ],
    lab: 'diffusion',
  },
  {
    id: 'seawater-materials',
    title: { en: 'Material selection for a seawater heat exchanger', fr: "Choix du matériau d'un échangeur à l'eau de mer", it: 'Selezione del materiale per uno scambiatore ad acqua di mare' },
    summary: {
      en: 'Plates that cool underwater servers must conduct heat, stay light and survive salt. Ashby charts narrow down thousands of materials.',
      fr: "Les plaques qui refroidissent des serveurs sous-marins doivent conduire la chaleur, rester légères et résister au sel. Les diagrammes d'Ashby trient des milliers de matériaux.",
      it: 'Le piastre che raffreddano server subacquei devono condurre calore, restare leggere e resistere al sale. Le mappe di Ashby fanno la scelta tra migliaia di materiali.',
    },
    period: '2025 – 2026',
    place: { en: 'Politecnico di Torino, Energy Applications of Materials course, group of five', fr: 'Politecnico di Torino, cours Applications énergétiques des matériaux, groupe de cinq', it: 'Politecnico di Torino, corso di Applicazioni energetiche dei materiali, gruppo di cinque' },
    categories: ['materials', 'energy'],
    featured: false,
    principle: {
      name: { en: 'Conduction against strength', fr: 'Conduction contre résistance', it: 'Conduzione contro resistenza' },
      text: { en: 'A thin plate conducts better, but must hold the pressure. The merit indices combine conductivity, yield strength and density.', fr: 'Une plaque mince conduit mieux, mais doit tenir la pression. Les indices de mérite combinent conductivité, limite élastique et densité.', it: 'Una piastra sottile conduce meglio, ma deve reggere la pressione. Gli indici di merito combinano conducibilità, limite elastico e densità.' },
    },
    tags: [{ en: 'Material selection', fr: 'Choix des matériaux', it: 'Selezione dei materiali' }, { en: 'Ashby charts', fr: "Diagrammes d'Ashby", it: 'Mappe di Ashby' }, { en: 'Corrosion', it: 'Corrosione' }, { en: 'Granta' }],
    story: [
      { heading: did, body: { en: 'On one side of the plates there is seawater, on the other a mix of water and glycol. In a group of five we derived two merit indices, one for a compact exchanger and one for a light one, and plotted them in Granta. Then we filtered the materials by corrosion resistance, composition, processing and cost.', fr: 'D\'un côté des plaques il y a de l\'eau de mer, de l\'autre un mélange d\'eau et de glycol. À cinq, nous avons établi deux indices de mérite, un pour un échangeur compact et un pour un échangeur léger, et nous les avons tracés dans Granta. Ensuite nous avons filtré les matériaux par tenue à la corrosion, composition, mise en forme et coût.', it: 'Da un lato delle piastre c\'è acqua di mare, dall\'altro una miscela di acqua e glicole. In cinque abbiamo ricavato due indici di merito, uno per uno scambiatore compatto e uno per uno leggero, e li abbiamo messi su grafico in Granta. Poi abbiamo filtrato i materiali per resistenza alla corrosione, composizione, lavorazione e costo.' } },
      { heading: { en: 'What came out', fr: 'Ce qui en ressort', it: 'Cosa è emerso' }, body: { en: 'We ended up with Grade 2 titanium. It has a low index and it costs more, but chlorides do not attack it, and maintenance under water would cost far more than the metal. If acceptable corrosion resistance were enough, marine aluminium 5083 would do about five times better for size and almost seven times better for weight, but it would need protection.', fr: 'Nous avons retenu le titane Grade 2. Son indice est faible et il coûte plus cher, mais les chlorures ne l\'attaquent pas, et l\'entretien sous l\'eau coûterait bien plus que le métal. Si une tenue à la corrosion acceptable suffisait, l\'aluminium marin 5083 ferait environ cinq fois mieux pour l\'encombrement et presque sept fois mieux pour le poids, mais il faudrait le protéger.', it: 'Alla fine abbiamo scelto il titanio Grado 2. Ha un indice basso e costa di più, ma i cloruri non lo attaccano, e la manutenzione sott\'acqua costerebbe molto più del metallo. Se bastasse una resistenza alla corrosione accettabile, l\'alluminio navale 5083 andrebbe circa cinque volte meglio per ingombro e quasi sette volte per peso, ma bisognerebbe proteggerlo.' } },
    ],
    quantities: [
      { name: { en: 'Compactness index', fr: 'Indice de compacité', it: 'Indice di compattezza' }, why: { en: 'Heat transferred per unit area: conductivity times the square root of yield strength', fr: 'Chaleur transmise par unité de surface : conductivité fois racine de la limite élastique', it: 'Calore trasmesso per unità di area: conducibilità per radice del limite elastico' }, value: { en: 'titanium 3.6, aluminium 17.6 (×10⁵)', fr: 'titane 3,6, aluminium 17,6 (×10⁵)', it: 'titanio 3,6, alluminio 17,6 (×10⁵)' } },
      { name: { en: 'Lightness index', fr: 'Indice de légèreté', it: 'Indice di leggerezza' }, why: { en: 'Heat transferred per unit mass: conductivity times yield strength, over density', fr: 'Chaleur transmise par unité de masse : conductivité fois limite élastique, sur densité', it: 'Calore trasmesso per unità di massa: conducibilità per limite elastico, diviso densità' }, value: { en: 'titanium 1.5, aluminium 9.7 (×10⁶)', fr: 'titane 1,5, aluminium 9,7 (×10⁶)', it: 'titanio 1,5, alluminio 9,7 (×10⁶)' } },
      { name: { en: 'Corrosion resistance in seawater', fr: 'Tenue à la corrosion en eau de mer', it: 'Resistenza alla corrosione in acqua di mare' }, why: { en: 'The deciding property: chlorides do not attack the oxide layer of titanium', fr: 'La propriété décisive : les chlorures n\'attaquent pas la couche d\'oxyde du titane', it: 'La proprietà che decide: i cloruri non attaccano lo strato di ossido del titanio' }, value: { en: 'titanium Grade 2', fr: 'titane Grade 2', it: 'titanio Grado 2' } },
    ],
    image: 'projects/seawater-materials.png',
    imageAlt: {
      en: 'Two Ashby charts: thermal conductivity against yield strength, and their product against density, with the selection lines',
      fr: "Deux diagrammes d'Ashby : conductivité thermique selon la limite élastique, et leur produit selon la densité, avec les droites de sélection",
      it: 'Due mappe di Ashby: conducibilità termica in funzione del limite elastico, e il loro prodotto in funzione della densità, con le rette di selezione',
    },
    detailImage: {
      src: 'projects/seawater-materials.png',
      caption: {
        en: 'Top: index M₁, for a compact exchanger. Bottom: index M₂, for a light one. The coloured materials are the ones selected.',
        fr: "En haut : indice M₁, pour un échangeur compact. En bas : indice M₂, pour un échangeur léger. Les matériaux en couleur sont ceux retenus.",
        it: 'In alto: indice M₁, per uno scambiatore compatto. In basso: indice M₂, per uno leggero. I materiali colorati sono quelli selezionati.',
      },
    },
    lab: 'plate',
  },
  {
    id: 'cfrp-joints',
    title: { en: 'Acid etching of bonded carbon-fibre joints', fr: 'Attaque acide de joints collés en fibre de carbone', it: 'Attacco acido di giunti incollati in fibra di carbonio' },
    summary: {
      en: "Internship and bachelor's thesis: can sulphuric acid make epoxy-bonded composites hold better under tension and fatigue?",
      fr: "Stage et mémoire de licence : l'acide sulfurique peut-il améliorer la tenue en traction et en fatigue de composites collés à l'époxy ?",
      it: "Tirocinio e tesi triennale: l'acido solforico può migliorare la resistenza a trazione e a fatica di compositi incollati con resina epossidica?",
    },
    period: '02/2024 – 05/2024',
    place: { en: 'University of Padua, DTG, Vicenza', fr: 'Université de Padoue, DTG, Vicence', it: 'Università di Padova, DTG, Vicenza' },
    categories: ['materials'],
    featured: false,
    principle: {
      name: { en: 'Adhesion and cohesion', fr: 'Adhésion et cohésion', it: 'Adesione e coesione' },
      text: { en: 'A joint breaks at its weakest point: at the interface with the fibre, or inside the adhesive. Etching can only improve the interface.', fr: 'Un joint casse à son point le plus faible : à l\'interface avec la fibre, ou dans l\'adhésif. L\'attaque acide n\'améliore que l\'interface.', it: 'Un giunto cede nel punto più debole: all\'interfaccia con la fibra o dentro l\'adesivo. L\'attacco acido può migliorare solo l\'interfaccia.' },
    },
    tags: [{ en: 'CFRP' }, { en: 'Epoxy adhesives', fr: 'Adhésifs époxy', it: 'Adesivi epossidici' }, { en: 'Surface pre-treatment', fr: 'Prétraitement de surface', it: 'Pretrattamento superficiale' }, { en: 'Tensile and fatigue tests', fr: 'Essais de traction et de fatigue', it: 'Prove a trazione e a fatica' }, { en: 'LCA', fr: 'ACV', it: 'LCA' }],
    story: [
      { heading: { en: 'The goal', fr: "L'objectif", it: "L'obiettivo" }, body: { en: 'The work was done with MOST, the Italian national centre for sustainable mobility: bonded carbon fibre parts make vehicles lighter, but the joint is the weak point. The idea was that the acid would expose the fibres and give the adhesive a better grip.', fr: 'Le travail a été fait avec le MOST, le centre national italien pour la mobilité durable : les pièces collées en fibre de carbone allègent les véhicules, mais le joint est le point faible. L\'idée était que l\'acide expose les fibres et donne une meilleure prise à l\'adhésif.', it: 'Il lavoro è stato svolto con il MOST, il centro nazionale per la mobilità sostenibile: i pezzi incollati in fibra di carbonio alleggeriscono i veicoli, ma il giunto è il punto debole. L\'idea era che l\'acido scoprisse le fibre e desse più presa all\'adesivo.' } },
      { heading: did, body: { en: 'In the lab I treated the plates, bonded them in single-lap joints with a controlled adhesive thickness and prepared the specimens. We tested them in tension and in fatigue against joints that had only been sanded. I also applied life cycle assessment to the solutions.', fr: 'Au laboratoire, j\'ai traité les plaques, je les ai collées en joints à simple recouvrement avec une épaisseur d\'adhésif contrôlée et j\'ai préparé les éprouvettes. Nous les avons testées en traction et en fatigue face à des joints seulement poncés. J\'ai aussi appliqué l\'analyse de cycle de vie aux solutions.', it: 'In laboratorio ho trattato le piastre, le ho incollate in giunti a singola sovrapposizione con spessore di adesivo controllato e ho preparato i provini. Li abbiamo provati a trazione e a fatica contro giunti solo carteggiati. Ho anche applicato l\'analisi del ciclo di vita alle soluzioni.' } },
      { heading: { en: 'What came out', fr: 'Ce qui en ressort', it: 'Cosa è emerso' }, body: { en: 'The tensile strength did not change. The fracture surfaces showed that the joints were breaking inside the adhesive, so a better surface could not help. Fatigue life went up a little, on few specimens, and stayed below the 20% that would justify the process in industry. Sanding was enough.', fr: 'La résistance en traction n\'a pas changé. Les surfaces de rupture ont montré que les joints cassaient dans l\'adhésif, donc une meilleure surface ne pouvait rien y faire. La durée de vie en fatigue a un peu augmenté, sur peu d\'éprouvettes, en restant sous les 20 % qui justifieraient le procédé en industrie. Le ponçage suffisait.', it: 'La resistenza a trazione non è cambiata. Le superfici di frattura hanno mostrato che i giunti si rompevano dentro l\'adesivo, quindi una superficie migliore non poteva aiutare. La vita a fatica è salita un po\', su pochi provini, restando sotto il 20% che giustificherebbe il processo in industria. Bastava carteggiare.' } },
    ],
    quantities: [
      { name: { en: 'Mean shear strength', fr: 'Résistance moyenne au cisaillement', it: 'Resistenza media a taglio' }, why: { en: 'Unchanged by the acid: the adhesive itself failed', fr: 'Inchangée par l\'acide : c\'est l\'adhésif qui a cédé', it: 'Non cambia con l\'acido: a cedere è stato l\'adesivo' }, value: { en: 'etched 19.2, sanded 19.4 MPa', fr: 'attaqué 19,2, poncé 19,4 MPa', it: 'con acido 19,2, carteggiato 19,4 MPa' } },
      { name: { en: 'Mean fatigue life', fr: 'Durée de vie moyenne en fatigue', it: 'Vita media a fatica' }, why: { en: 'Slightly longer after etching, where the interface also played a part', fr: 'Un peu plus longue après attaque, là où l\'interface jouait aussi un rôle', it: 'Un po\' più lunga dopo l\'attacco, dove contava anche l\'interfaccia' }, value: { en: 'etched 35,000, sanded 30,000 cycles', fr: 'attaqué 35 000, poncé 30 000 cycles', it: 'con acido 35.000, carteggiato 30.000 cicli' } },
    ],
    image: 'projects/cfrp-joints.png',
    imageAlt: {
      en: 'Carbon-fibre specimens: bonded plate, cut strips and side views of the single-lap joint',
      fr: 'Éprouvettes en fibre de carbone : plaque collée, bandes découpées et vues de côté du joint à simple recouvrement',
      it: 'Provini in fibra di carbonio: piastra incollata, strisce tagliate e viste laterali del giunto a singola sovrapposizione',
    },
    detailImage: {
      src: 'projects/cfrp-joints.png',
      caption: {
        en: 'From bonded plate to specimens. E: etched, NE: non-etched.',
        fr: 'De la plaque collée aux éprouvettes. E : attaqué, NE : non attaqué.',
        it: 'Dalla piastra incollata ai provini. E: con attacco acido, NE: senza attacco acido.',
      },
    },
    gallery: [],
    lab: 'joint',
  },
  {
    id: 'photovoltaic',
    title: { en: 'Performance analysis of a photovoltaic plant', fr: "Analyse de performance d'une installation photovoltaïque", it: 'Analisi delle prestazioni di un impianto fotovoltaico' },
    summary: {
      en: 'Real data, a sun model and a thermal camera to check the photovoltaic plant of the Energy Center in Turin.',
      fr: "Données réelles, modèle solaire et caméra thermique pour examiner l'installation photovoltaïque de l'Energy Center de Turin.",
      it: "Dati reali, un modello del sole e una termocamera per controllare l'impianto fotovoltaico dell'Energy Center di Torino.",
    },
    period: '2025 – 2026',
    place: { en: 'Politecnico di Torino, Energy Systems Laboratory, group of four', fr: 'Politecnico di Torino, laboratoire de systèmes énergétiques, groupe de quatre', it: 'Politecnico di Torino, Laboratorio di impianti energetici, gruppo di quattro' },
    categories: ['energy', 'data'],
    featured: false,
    principle: {
      name: { en: 'Geometry of the sun', fr: 'Géométrie solaire', it: 'Geometria solare' },
      text: { en: 'The height of the sun and the thickness of air crossed fix the highest possible power. What is missing measures the losses of the plant.', fr: 'La hauteur du soleil et l\'épaisseur d\'air traversée fixent la puissance maximale possible. Ce qui manque mesure les pertes de l\'installation.', it: 'L\'altezza del sole e lo spessore d\'aria attraversato fissano la potenza massima possibile. Quello che manca misura le perdite dell\'impianto.' },
    },
    tags: [{ en: 'Photovoltaics', fr: 'Photovoltaïque', it: 'Fotovoltaico' }, { en: 'MATLAB' }, { en: 'Data analysis', fr: 'Analyse de données', it: 'Analisi dei dati' }, { en: 'Thermography', fr: 'Thermographie', it: 'Termografia' }],
    story: [
      { heading: did, body: { en: 'In a group of four we worked on one section of the plant, 63.6 m² of modules on a 12.5 kW inverter. In MATLAB we calculated the most it could produce from the position of the sun, then compared it with the values recorded every 15 minutes.', fr: 'À quatre, nous avons travaillé sur une section de l\'installation, 63,6 m² de modules sur un onduleur de 12,5 kW. Sous MATLAB, nous avons calculé le maximum qu\'elle pouvait produire d\'après la position du soleil, puis nous l\'avons comparé aux valeurs enregistrées toutes les 15 minutes.', it: 'In quattro abbiamo lavorato su una sezione dell\'impianto, 63,6 m² di moduli su un inverter da 12,5 kW. In MATLAB abbiamo calcolato il massimo che poteva produrre dalla posizione del sole, poi l\'abbiamo confrontato con i valori registrati ogni 15 minuti.' } },
      { heading: { en: 'What came out', fr: 'Ce qui en ressort', it: 'Cosa è emerso' }, body: { en: 'On 3 September 2024, an almost clear day, the section peaked at less than half of the calculated value. The performance ratio stays around 0.4 at best, when a healthy plant is near 0.8. We looked at the effect of a cleaning done in April 2021, which had raised production for most of the day, and went over the modules with the thermal camera: one spot was at 58 °C, the rest at about 34 °C. One module was also tested with a multimeter.', fr: 'Le 3 septembre 2024, une journée presque dégagée, la section a atteint au maximum moins de la moitié de la valeur calculée. Le ratio de performance reste au mieux autour de 0,4, alors qu\'une installation saine est proche de 0,8. Nous avons regardé l\'effet d\'un nettoyage fait en avril 2021, qui avait augmenté la production pendant presque toute la journée, et passé les modules à la caméra thermique : un point était à 58 °C, le reste à environ 34 °C. Un module a aussi été testé au multimètre.', it: 'Il 3 settembre 2024, una giornata quasi serena, la sezione è arrivata al massimo a meno di metà del valore calcolato. Il performance ratio resta al meglio intorno a 0,4, quando un impianto sano sta vicino a 0,8. Abbiamo guardato l\'effetto di una pulizia fatta ad aprile 2021, che aveva alzato la produzione per quasi tutta la giornata, e passato i moduli con la termocamera: un punto era a 58 °C, il resto a circa 34 °C. Un modulo l\'abbiamo provato anche con il multimetro.' } },
    ],
    quantities: [
      { name: { en: 'Peak electrical power', fr: 'Puissance électrique de pic', it: 'Potenza elettrica di picco' }, why: { en: 'Compared with the maximum calculated from the position of the sun', fr: 'Comparée au maximum calculé d\'après la position du soleil', it: 'Confrontata con il massimo calcolato dalla posizione del sole' }, value: { en: 'measured 4.3, calculated 9.5 kW', fr: 'mesurée 4,3, calculée 9,5 kW', it: 'misurata 4,3, calcolata 9,5 kW' } },
      { name: { en: 'Performance ratio', fr: 'Ratio de performance', it: 'Performance ratio' }, why: { en: 'Real output over the output expected with that sunshine: it removes the effect of the weather', fr: 'Production réelle sur production attendue avec cet ensoleillement : il élimine l\'effet de la météo', it: 'Produzione reale su quella attesa con quel sole: toglie l\'effetto del meteo' }, value: { en: '≈ 0.4, healthy 0.8', fr: '≈ 0,4, sain 0,8', it: '≈ 0,4, sano 0,8' } },
      { name: { en: 'Hot spot temperature', fr: 'Température du point chaud', it: 'Temperatura del punto caldo' }, why: { en: 'A cell that absorbs power instead of producing it heats up', fr: 'Une cellule qui absorbe de la puissance au lieu d\'en produire chauffe', it: 'Una cella che assorbe potenza invece di produrla si scalda' }, value: { en: '58 °C' } },
    ],
    image: 'projects/photovoltaic.jpg',
    imageAlt: {
      en: 'Thermal image of a photovoltaic module at about 34 °C, with a white and red hot spot at 58 °C near the edge',
      fr: "Image thermique d'un module photovoltaïque à environ 34 °C, avec un point chaud blanc et rouge à 58 °C près du bord",
      it: 'Immagine termica di un modulo fotovoltaico a circa 34 °C, con un punto caldo bianco e rosso a 58 °C vicino al bordo',
    },
    detailImage: {
      src: 'projects/photovoltaic.jpg',
      caption: {
        en: 'Thermal image taken on 15 April 2026. Bottom right, the spot at 58 °C.',
        fr: 'Image thermique prise le 15 avril 2026. En bas à droite, le point à 58 °C.',
        it: 'Immagine termica del 15 aprile 2026. In basso a destra, il punto a 58 °C.',
      },
    },
    gallery: [
      { src: 'projects/pv-production.png', caption: { en: '3 September 2024: measured power (blue) and calculated maximum (orange).', fr: '3 septembre 2024 : puissance mesurée (bleu) et maximum calculé (orange).', it: '3 settembre 2024: potenza misurata (blu) e massimo calcolato (arancio).' } },
      { src: 'projects/pv-ratio.png', caption: { en: 'Performance ratio on the same day. The dip after 15:00 is a passing cloud.', fr: "Ratio de performance le même jour. Le creux après 15 h est un passage nuageux.", it: 'Performance ratio dello stesso giorno. Il calo dopo le 15 è il passaggio di nuvole.' } },
      { src: 'projects/pv-cleaning-efficiency.png', caption: { en: 'Efficiency before (blue) and after (orange) the cleaning of 8 April 2021.', fr: 'Rendement avant (bleu) et après (orange) le nettoyage du 8 avril 2021.', it: "Rendimento prima (blu) e dopo (arancio) la pulizia dell'8 aprile 2021." } },
      { src: 'projects/pv-cleaning-power.png', caption: { en: 'Power on the same two days, chosen because they had almost the same sunshine.', fr: "Puissance les deux mêmes jours, choisis pour leur ensoleillement presque identique.", it: 'Potenza negli stessi due giorni, scelti perché avevano quasi lo stesso sole.' } },
    ],
    lab: 'solar',
  },
  {
    id: 'micro-wind',
    title: { en: 'Feasibility study of a micro-wind system at two sites', fr: "Étude de faisabilité d'un système micro-éolien sur deux sites", it: 'Studio di fattibilità di un sistema micro-eolico in due siti' },
    summary: {
      en: 'A feasibility study for a house of two people, in the city of Turin and on the coast of Apulia.',
      fr: "Étude de faisabilité pour un logement de deux personnes, dans la ville de Turin et sur la côte des Pouilles.",
      it: 'Studio di fattibilità per una casa di due persone, in città a Torino e sulla costa pugliese.',
    },
    period: '2025 – 2026',
    place: { en: 'Politecnico di Torino, Energy Systems Laboratory, group of four', fr: 'Politecnico di Torino, laboratoire de systèmes énergétiques, groupe de quatre', it: 'Politecnico di Torino, Laboratorio di impianti energetici, gruppo di quattro' },
    categories: ['energy', 'data'],
    featured: false,
    principle: {
      name: { en: 'Cubic law of wind power', fr: 'Loi cubique de la puissance éolienne', it: 'Legge cubica della potenza eolica' },
      text: { en: 'Power grows with the cube of wind speed. The site, more than the turbine, decides the energy produced.', fr: 'La puissance croît avec le cube de la vitesse du vent. Le site, plus que l\'éolienne, décide de l\'énergie produite.', it: 'La potenza cresce con il cubo della velocità del vento. È il luogo, più della turbina, a decidere l\'energia prodotta.' },
    },
    tags: [{ en: 'Wind energy', fr: 'Énergie éolienne', it: 'Energia eolica' }, { en: 'Weibull statistics', fr: 'Statistique de Weibull', it: 'Statistica di Weibull' }, { en: 'Techno-economic analysis', fr: 'Analyse technico-économique', it: 'Analisi tecnico-economica' }],
    story: [
      { heading: did, body: { en: 'For Turin we had 13 years of wind data from the Energy Center. In a group of four we combined the wind statistics of each site with the power curves of some small turbines to get the energy of a year. Then we worked out investment, net present value and cost of energy for a house with batteries, connected to the grid.', fr: 'Pour Turin, nous avions 13 ans de données de vent de l\'Energy Center. À quatre, nous avons combiné les statistiques de vent de chaque site avec les courbes de puissance de quelques petites éoliennes pour obtenir l\'énergie d\'une année. Puis nous avons calculé investissement, valeur actuelle nette et coût de l\'énergie pour une maison avec batteries, raccordée au réseau.', it: 'Per Torino avevamo 13 anni di dati del vento dell\'Energy Center. In quattro abbiamo combinato le statistiche del vento di ogni sito con le curve di potenza di alcune piccole turbine per avere l\'energia di un anno. Poi abbiamo calcolato investimento, valore attuale netto e costo dell\'energia per una casa con batterie, collegata alla rete.' } },
      { heading: { en: 'What came out', fr: 'Ce qui en ressort', it: 'Cosa è emerso' }, body: { en: 'In Turin nothing pays back: the best turbine gives 135 kWh a year, 5% of what the house needs. In Monopoli all three do. We chose the 3 kW Hummer, with 8,410 kWh a year, about 0.05 €/kWh and the investment back in the third year.', fr: 'À Turin rien n\'est rentable : la meilleure éolienne donne 135 kWh par an, 5 % des besoins de la maison. À Monopoli les trois le sont. Nous avons choisi la Hummer de 3 kW, avec 8 410 kWh par an, environ 0,05 €/kWh et l\'investissement récupéré la troisième année.', it: 'A Torino non si ripaga niente: la turbina migliore dà 135 kWh all\'anno, il 5% di quello che serve alla casa. A Monopoli si ripagano tutte e tre. Abbiamo scelto la Hummer da 3 kW, con 8.410 kWh all\'anno, circa 0,05 €/kWh e l\'investimento recuperato al terzo anno.' } },
    ],
    quantities: [
      { name: { en: 'Annual energy of the same turbine', fr: 'Énergie annuelle de la même éolienne', it: 'Energia annua della stessa turbina' }, why: { en: 'Wind speed distribution combined with the power curve', fr: 'Distribution des vitesses de vent combinée à la courbe de puissance', it: 'Distribuzione delle velocità del vento combinata con la curva di potenza' }, value: { en: 'Turin 135, Monopoli 3,635 kWh', fr: 'Turin 135, Monopoli 3 635 kWh', it: 'Torino 135, Monopoli 3.635 kWh' } },
      { name: { en: 'Capacity factor of the chosen turbine', fr: 'Facteur de charge de l\'éolienne choisie', it: 'Capacity factor della turbina scelta' }, why: { en: 'Energy produced over the energy at constant full power', fr: 'Énergie produite sur énergie à pleine puissance constante', it: 'Energia prodotta su quella a piena potenza costante' }, value: { en: '32%', fr: '32 %', it: '32%' } },
      { name: { en: 'Net present value', fr: 'Valeur actuelle nette', it: 'Valore attuale netto' }, why: { en: 'Future cash flows brought back to today, minus the investment', fr: 'Flux futurs ramenés à aujourd\'hui, moins l\'investissement', it: 'Flussi di cassa futuri riportati a oggi, meno l\'investimento' }, value: { en: 'positive only in Monopoli', fr: 'positive seulement à Monopoli', it: 'positivo solo a Monopoli' } },
    ],
    image: 'projects/micro-wind.png',
    imageAlt: {
      en: 'Histogram of measured wind speeds with a Weibull curve; most values are below 3 m/s',
      fr: 'Histogramme des vitesses de vent mesurées avec une courbe de Weibull ; la plupart des valeurs sont inférieures à 3 m/s',
      it: 'Istogramma delle velocità del vento misurate con una curva di Weibull; quasi tutti i valori sono sotto i 3 m/s',
    },
    detailImage: {
      src: 'projects/micro-wind.png',
      caption: {
        en: 'Wind speeds measured at the Energy Center in Turin from 2010 to 2023, with the Weibull distribution.',
        fr: "Vitesses de vent mesurées à l'Energy Center de Turin de 2010 à 2023, avec la distribution de Weibull.",
        it: "Velocità del vento misurate all'Energy Center di Torino dal 2010 al 2023, con la distribuzione di Weibull.",
      },
    },
    gallery: [
      { src: 'projects/wind-npv-turin.png', caption: { en: 'Turin: the net present value stays below zero for all turbines. The step in year 13 is the new set of batteries.', fr: "Turin : la valeur actuelle nette reste négative pour toutes les éoliennes. La marche à la 13e année est le remplacement des batteries.", it: 'Torino: il valore attuale netto (VAN) resta sotto zero per tutte le turbine. Il gradino al 13° anno è il cambio delle batterie.' } },
      { src: 'projects/wind-npv-monopoli.png', caption: { en: 'Monopoli: all turbines cross zero. In red the Hummer 3 kW, with (lower line) and without the initial investment.', fr: "Monopoli : toutes les éoliennes passent au-dessus de zéro. En rouge la Hummer 3 kW, avec (ligne basse) et sans l'investissement initial.", it: "Monopoli: tutte le turbine superano lo zero. In rosso la Hummer 3 kW, con (linea più bassa) e senza l'investimento iniziale." } },
    ],
    lab: 'wind',
  },
  {
    id: 'hospital-hvac',
    title: { en: 'Heating and cooling loads of a hospital', fr: "Charges de chauffage et de refroidissement d'un hôpital", it: 'Carichi termici e frigoriferi di un ospedale' },
    summary: { en: 'HVAC load calculation for a building energy systems course project.', fr: 'Calcul des charges CVC dans un projet de systèmes énergétiques du bâtiment.', it: 'Calcolo dei carichi HVAC in un progetto sui sistemi energetici degli edifici.' },
    period: '2025 – 2026',
    place: polito,
    categories: ['energy'],
    featured: false,
    principle: {
      name: { en: 'Heat balance of a room', fr: 'Bilan thermique d\'une pièce', it: 'Bilancio termico di un ambiente' },
      text: { en: 'Heat enters or leaves through walls, windows and fresh air, and people and equipment add their own. The system must make up the difference.', fr: 'La chaleur entre ou sort par les murs, les fenêtres et l\'air neuf, et les personnes et les équipements ajoutent la leur. Le système doit compenser la différence.', it: 'Il calore entra o esce da pareti, finestre e aria di rinnovo, e persone e apparecchi aggiungono il loro. L\'impianto deve compensare la differenza.' },
    },
    tags: [{ en: 'HVAC load calculation', fr: 'Calcul de charges CVC', it: 'Calcolo carichi HVAC' }, { en: 'Building energy systems', fr: 'Énergétique du bâtiment', it: 'Energetica degli edifici' }],
    story: [
      { heading: did, body: { en: 'I calculated the heating and cooling loads of a hospital. Hospitals need many air changes for hygiene, and in the balance the fresh air can weigh more than the walls.', fr: 'J\'ai calculé les charges de chauffage et de refroidissement d\'un hôpital. Un hôpital demande beaucoup de renouvellements d\'air pour l\'hygiène et, dans le bilan, l\'air neuf peut peser plus que les murs.', it: 'Ho calcolato i carichi di riscaldamento e raffrescamento di un ospedale. Gli ospedali richiedono molti ricambi d\'aria per l\'igiene, e nel bilancio l\'aria di rinnovo può pesare più delle pareti.' } },
    ],
    quantities: [],
    image: 'projects/hospital-hvac.png',
    imageAlt: {
      en: 'Line chart of the hourly summer heat balance of an office zone: equipment, lights, people, solar gains and cooling rate',
      fr: "Courbes horaires du bilan thermique d'été d'une zone de bureaux : équipements, éclairage, occupants, apports solaires et puissance de froid",
      it: 'Andamento orario del bilancio termico estivo di una zona uffici: apparecchiature, luci, persone, apporti solari e potenza frigorifera',
    },
    detailImage: {
      src: 'projects/hospital-hvac.png',
      caption: {
        en: 'Summer heat balance of the south-east office zone. Cooling peaks at about 1.87 kW at 10:00.',
        fr: "Bilan thermique d'été de la zone de bureaux sud-est. Le froid atteint environ 1,87 kW à 10 h.",
        it: 'Bilancio termico estivo della zona uffici sud-est. Il raffrescamento arriva a circa 1,87 kW alle 10.',
      },
    },
    gallery: [],
    lab: 'hvac',
  },
]

/* ---------- Background ---------- */
export interface Entry { period: string; title: T; org: T; body?: T }

export const experience: Entry[] = [
  {
    period: '2025 – 2026',
    title: { en: 'Academic projects, energy engineering', fr: 'Projets académiques, génie énergétique', it: 'Progetti accademici, ingegneria energetica' },
    org: { en: 'Politecnico di Torino, Turin, Italy', fr: 'Politecnico di Torino, Turin, Italie', it: 'Politecnico di Torino, Torino' },
    body: { en: 'Exergy analysis of a biomethane liquefaction plant, material selection for a seawater exchanger, micro-wind sizing, HVAC loads of a hospital.', fr: "Analyse exergétique d'une unité de liquéfaction de biométhane, choix de matériau pour un échangeur à l'eau de mer, dimensionnement micro-éolien, charges CVC d'un hôpital.", it: 'Analisi exergetica di un impianto di liquefazione del biometano, selezione del materiale per uno scambiatore ad acqua di mare, dimensionamento micro-eolico, carichi HVAC di un ospedale.' },
  },
  {
    period: '02/2024 – 05/2024',
    title: { en: 'Engineering internship', fr: "Stage d'ingénierie", it: 'Tirocinio di ingegneria' },
    org: { en: 'University of Padua, Department of Management and Engineering (DTG), Vicenza, Italy', fr: 'Université de Padoue, département de gestion et ingénierie (DTG), Vicence, Italie', it: 'Università di Padova, Dipartimento di Tecnica e Gestione dei Sistemi Industriali (DTG), Vicenza' },
    body: { en: 'Bonded CFRP joints for lighter vehicles: acid etching, tensile and fatigue tests, LCA.', fr: "Joints collés en CFRP pour alléger les véhicules : attaque acide, essais de traction et de fatigue, ACV.", it: "Giunti incollati in CFRP per veicoli più leggeri: attacco acido, prove a trazione e a fatica, LCA." },
  },
  {
    period: '12/2023',
    title: { en: 'Academic project, process plant design', fr: 'Projet académique, installations de procédés', it: 'Progetto accademico, impiantistica di processo' },
    org: { en: 'University of Padua, Italy', fr: 'Université de Padoue, Italie', it: 'Università di Padova' },
    body: { en: 'Thermal and hydraulic sizing of a shell-and-tube heat exchanger.', fr: "Dimensionnement thermique et hydraulique d'un échangeur à faisceau tubulaire.", it: 'Dimensionamento termico e idraulico di uno scambiatore a fascio tubiero.' },
  },
  {
    period: '02/2023 – 05/2023',
    title: { en: 'Academic projects, transport and fluids', fr: 'Projets académiques, transferts et fluides', it: 'Progetti accademici, trasporto e fluidi' },
    org: { en: 'University of Padua, Department of Industrial Engineering (DII), Italy', fr: 'Université de Padoue, département de génie industriel (DII), Italie', it: 'Università di Padova, Dipartimento di Ingegneria Industriale (DII)' },
    body: { en: 'Flow of cyclohexane through a porous bed, and diffusion of ethane and butane in nitrogen.', fr: "Écoulement de cyclohexane dans un lit poreux, et diffusion de l'éthane et du butane dans l'azote.", it: "Flusso di cicloesano in un letto poroso e diffusione di etano e butano nell'azoto." },
  },
]

export const education: Entry[] = [
  {
    period: '09/2026 – 09/2027',
    title: { en: 'Erasmus exchange in Energy Engineering', fr: 'Échange Erasmus en génie énergétique', it: 'Scambio Erasmus in Ingegneria Energetica' },
    org: { en: 'École Centrale de Lyon, France', it: 'École Centrale de Lyon, Francia' },
  },
  {
    period: '09/2025 – 09/2027',
    title: { en: 'MSc in Energy and Nuclear Engineering', fr: 'Master en génie énergétique et nucléaire', it: 'Laurea magistrale in Ingegneria Energetica e Nucleare' },
    org: { en: 'Politecnico di Torino, Italy', fr: 'Politecnico di Torino, Italie', it: 'Politecnico di Torino' },
    body: { en: 'LM-30, 120 ECTS' },
  },
  {
    period: '07/2024 – 06/2025',
    title: { en: 'Applied Computer Science courses', fr: 'Cours en informatique appliquée', it: 'Corsi di informatica applicata' },
    org: { en: 'Karel de Grote University of Applied Sciences and Arts, Antwerp, Belgium', fr: 'Karel de Grote, Anvers, Belgique', it: 'Karel de Grote, Anversa, Belgio' },
  },
  {
    period: '09/2021 – 09/2024',
    title: { en: 'BSc in Chemical and Materials Engineering', fr: 'Licence en génie chimique et des matériaux', it: 'Laurea in Ingegneria Chimica e dei Materiali' },
    org: { en: 'University of Padua, Italy', fr: 'Université de Padoue, Italie', it: 'Università di Padova' },
    body: { en: '180 ECTS' },
  },
]

export const certifications: { title: T; detail: T }[] = [
  { title: { en: 'IELTS, level C1', fr: 'IELTS, niveau C1', it: 'IELTS, livello C1' }, detail: { en: '2025' } },
]
export const volunteering: { title: T; detail: T }[] = [
  { title: { en: 'Porto Burci' }, detail: { en: 'Volunteer at local events', fr: "Bénévole lors d'événements locaux", it: 'Volontaria in eventi locali' } },
]

/* ---------- Competenze ---------- */
export const skills: { area: T; items: T[]; projects?: string[] }[] = [
  { area: { en: 'Simulation', it: 'Simulazione' }, items: [{ en: 'Aspen Plus' }], projects: ['biomethane'] },
  {
    area: { en: 'Energy', fr: 'Énergie', it: 'Energia' },
    items: [
      { en: 'Exergy analysis', fr: 'Analyse exergétique', it: 'Analisi exergetica' },
      { en: 'Transport phenomena', fr: 'Phénomènes de transfert', it: 'Fenomeni di trasporto' },
      { en: 'Heat exchanger sizing', fr: "Dimensionnement d'échangeurs", it: 'Dimensionamento di scambiatori' },
      { en: 'HVAC load calculation', fr: 'Calcul de charges CVC', it: 'Calcolo carichi HVAC' },
      { en: 'Micro-wind sizing', fr: 'Dimensionnement micro-éolien', it: 'Dimensionamento micro-eolico' },
      { en: 'Photovoltaic performance analysis', fr: 'Analyse de performance photovoltaïque', it: 'Analisi delle prestazioni fotovoltaiche' },
    ],
    projects: ['biomethane', 'heat-exchanger', 'porous-bed', 'ammonia', 'gas-diffusion', 'photovoltaic', 'hospital-hvac', 'micro-wind'],
  },
  {
    area: { en: 'Programming', fr: 'Programmation', it: 'Programmazione' },
    items: [{ en: 'Python' }, { en: 'MATLAB (modelling, data analysis)', fr: 'MATLAB (modélisation, analyse de données)', it: 'MATLAB (modellazione, analisi dati)' }, { en: 'C++' }, { en: 'Java' }],
  },
  {
    area: { en: 'Data', fr: 'Données', it: 'Dati' },
    items: [
      { en: 'Data analysis', fr: 'Analyse de données', it: 'Analisi dei dati' },
      { en: 'Analytical models', fr: 'Modèles analytiques', it: 'Modelli analitici' },
      { en: 'Techno-economic analysis', fr: 'Analyse technico-économique', it: 'Analisi tecnico-economica' },
    ],
    projects: ['photovoltaic', 'micro-wind', 'gas-diffusion'],
  },
  {
    area: { en: 'Materials', fr: 'Matériaux', it: 'Materiali' },
    items: [
      { en: 'CFRP composites', fr: 'Composites CFRP', it: 'Compositi CFRP' },
      { en: 'Adhesive joints', fr: 'Joints collés', it: 'Giunti adesivi' },
      { en: 'Surface pre-treatment', fr: 'Prétraitement de surface', it: 'Pretrattamento superficiale' },
      { en: 'Material selection (Ashby charts, Granta)', fr: "Choix des matériaux (diagrammes d'Ashby, Granta)", it: 'Selezione dei materiali (mappe di Ashby, Granta)' },
      { en: 'Life cycle assessment (LCA)', fr: 'Analyse de cycle de vie (ACV)', it: 'Analisi del ciclo di vita (LCA)' },
    ],
    projects: ['cfrp-joints', 'seawater-materials'],
  },
  { area: { en: 'Design' }, items: [{ en: 'Blender (3D modelling)', fr: 'Blender (modélisation 3D)', it: 'Blender (modellazione 3D)' }] },
  {
    area: { en: 'Office', fr: 'Bureautique' },
    items: [{ en: 'Excel (automation, finance)', fr: 'Excel (automatisation, finance)', it: 'Excel (automazione, finanza)' }, { en: 'Word (reports)', fr: 'Word (rapports)', it: 'Word (relazioni)' }, { en: 'PowerPoint (presentations)', fr: 'PowerPoint (présentations)', it: 'PowerPoint (presentazioni)' }],
  },
  {
    area: { en: 'Languages', fr: 'Langues', it: 'Lingue' },
    items: [{ en: 'English, C1 (IELTS 2025)', fr: 'Anglais, C1 (IELTS 2025)', it: 'Inglese, C1 (IELTS 2025)' }, { en: 'French, B2', fr: 'Français, B2', it: 'Francese, B2' }, { en: 'Italian, native', fr: 'Italien, langue maternelle', it: 'Italiano, madrelingua' }],
  },
  {
    area: { en: 'Soft skills', fr: 'Savoir-être' },
    items: [
      { en: 'Teamwork', fr: "Travail d'équipe", it: 'Lavoro di squadra' },
      { en: 'Problem solving', fr: 'Résolution de problèmes' },
      { en: 'Critical thinking', fr: 'Esprit critique', it: 'Pensiero critico' },
      { en: 'Adaptability', fr: 'Adaptabilité', it: 'Adattabilità' },
      { en: 'Empathy', fr: 'Empathie', it: 'Empatia' },
    ],
  },
]

/* ---------- Pagina per l'azienda ---------- */
export type Fit = 'done' | 'base' | 'learn'
export const company = {
  name: 'Syntetica',
  nav: { en: 'For Syntetica', fr: 'Pour Syntetica', it: 'Per Syntetica' } as T,
  title: { en: 'Why my background fits Syntetica', fr: 'Pourquoi mon parcours correspond à Syntetica', it: 'Perché il mio percorso è adatto a Syntetica' } as T,
  intro: { en: 'I am applying for the process simulation and CFD internship. Here is how I understand the company, what in my studies prepares me for this work, and what I still have to learn.', fr: 'Je candidate au stage en simulation de procédés et CFD. Voici comment je comprends l\'entreprise, ce qui dans mes études me prépare à ce travail et ce qu\'il me reste à apprendre.', it: 'Mi candido allo stage in simulazione di processo e CFD. Qui trovate come ho capito l\'azienda, cosa nei miei studi mi prepara a questo lavoro e cosa devo ancora imparare.' } as T,
  teaser: { en: 'What the company does, why my background fits, and how my projects relate to its process.', fr: 'Ce que fait l\'entreprise, pourquoi mon parcours correspond et le lien entre mes projets et son procédé.', it: 'Cosa fa l\'azienda, perché il mio percorso è adatto e il legame tra i miei progetti e il suo processo.' } as T,
  /** Il ciclo in breve, mostrato come sequenza */
  loop: [
    { en: 'Mixed textile waste', fr: 'Déchets textiles mélangés', it: 'Rifiuti tessili misti' },
    { en: 'Depolymerisation', fr: 'Dépolymérisation', it: 'Depolimerizzazione' },
    { en: 'Purified monomers', fr: 'Monomères purifiés', it: 'Monomeri purificati' },
    { en: 'New nylon in pellets', fr: 'Nouveau nylon en granulés', it: 'Nuovo nylon in granuli' },
    { en: 'Yarn and clothing', fr: 'Fil et vêtements', it: 'Filato e vestiti' },
  ] as T[],
  /** Riassunto dell'azienda (fonti in fondo alla sezione) */
  about: [
    { heading: { en: 'What it does', fr: 'Ce qu\'elle fait', it: 'Cosa fa' }, body: { en: 'Syntetica recycles nylon from discarded textiles. It handles the two most common types, nylon 6 and nylon 6,6, together, without sorting them first. The product is nylon in pellets, which other companies turn into yarn.', fr: 'Syntetica recycle le nylon des textiles usagés. Elle traite ensemble les deux types les plus courants, le nylon 6 et le nylon 6,6, sans les trier au préalable. Le produit est du nylon en granulés, que d\'autres entreprises transforment en fil.', it: 'Syntetica ricicla il nylon dei tessuti usati. Tratta insieme i due tipi più comuni, nylon 6 e nylon 6,6, senza separarli prima. Il prodotto è nylon in granuli, che altre aziende trasformano in filato.' } },
    { heading: { en: 'Why it is difficult', fr: 'Pourquoi c\'est difficile', it: 'Perché è difficile' }, body: { en: 'Nylon in clothes is often blended with elastane, cotton or polyester. Melting everything would give a poor mixture, so the nylon has to be separated chemically from the other fibres.', fr: 'Dans les vêtements, le nylon est souvent mélangé à de l\'élasthanne, du coton ou du polyester. Tout fondre donnerait un mauvais mélange : il faut séparer chimiquement le nylon des autres fibres.', it: 'Nei vestiti il nylon è spesso mescolato con elastan, cotone o poliestere. Fondere tutto darebbe una miscela scadente, quindi il nylon va separato chimicamente dalle altre fibre.' } },
    { heading: { en: 'The principle', fr: 'Le principe', it: 'Il principio' }, body: { en: 'Depolymerisation cuts the bonds of the nylon chain and returns its monomers. Once purified, they can be joined again into nylon equal to new. The reaction runs at low temperature and pressure, and leaves the other fibres to be recovered.', fr: 'La dépolymérisation coupe les liaisons de la chaîne de nylon et redonne ses monomères. Une fois purifiés, ils se réassemblent en un nylon équivalent au neuf. La réaction a lieu à basse température et basse pression, et les autres fibres restent récupérables.', it: 'La depolimerizzazione taglia i legami della catena del nylon e restituisce i monomeri. Una volta purificati, si riuniscono in un nylon uguale al nuovo. La reazione avviene a bassa temperatura e bassa pressione, e lascia recuperabili le altre fibre.' } },
    { heading: { en: 'Where it stands', fr: 'Où elle en est', it: 'A che punto è' }, body: { en: 'The process is moving from the laboratory in Villejuif to a pilot with Michelin in Clermont-Ferrand. A demonstration plant for hundreds of tonnes a year is the next step. Lululemon, Etam and Victoria\'s Secret are among its partners.', fr: 'Le procédé passe du laboratoire de Villejuif à un pilote avec Michelin à Clermont-Ferrand. L\'étape suivante est un démonstrateur de plusieurs centaines de tonnes par an. Lululemon, Etam et Victoria\'s Secret figurent parmi ses partenaires.', it: 'Il processo sta passando dal laboratorio di Villejuif a un pilota con Michelin a Clermont-Ferrand. Il passo dopo è un impianto dimostrativo da centinaia di tonnellate l\'anno. Tra i partner ci sono Lululemon, Etam e Victoria\'s Secret.' } },
  ] as { heading: T; body: T }[],
  sources: [
    { name: 'Michelin, 2026', url: 'https://www.michelin.com/en/publications/products-and-services/syntetica-and-michelin-center-for-sustainable-materials' },
    { name: 'TechCrunch, 2026', url: 'https://techcrunch.com/2026/07/15/lululemon-backs-nylon-recycling-startup-syntetica-in-30m-series-a/' },
    { name: 'European Commission, CORDIS', url: 'https://cordis.europa.eu/project/id/101315077' },
  ],
  /** Perché il percorso si allinea all'azienda */
  why: [
    { heading: { en: 'Chemistry first, then energy', fr: 'La chimie d\'abord, puis l\'énergie', it: 'Prima la chimica, poi l\'energia' }, body: { en: 'My bachelor\'s was in chemical and materials engineering, my master\'s is in energy. Syntetica\'s process needs both: reactions and separations that work, with an energy demand low enough to compete with new nylon.', fr: 'Ma licence était en génie chimique et des matériaux, mon master est en énergie. Le procédé de Syntetica demande les deux : des réactions et des séparations qui fonctionnent, avec une consommation d\'énergie assez basse pour concurrencer le nylon neuf.', it: 'La triennale era in ingegneria chimica e dei materiali, la magistrale è in energetica. Il processo di Syntetica richiede entrambe: reazioni e separazioni che funzionano, con un consumo di energia abbastanza basso da competere con il nylon nuovo.' }, projects: ['ammonia', 'biomethane'] },
    { heading: { en: 'I have worked with polymers in a laboratory', fr: 'J\'ai travaillé sur des polymères en laboratoire', it: 'Ho lavorato con i polimeri in laboratorio' }, body: { en: 'In my internship in Padua I treated carbon fibre composites with acid, bonded them and tested them until they broke. I learned how a chemical treatment changes a polymer surface, and that a careful test can disprove the expected result.', fr: 'Pendant mon stage à Padoue, j\'ai traité à l\'acide des composites en fibre de carbone, je les ai collés et testés jusqu\'à la rupture. J\'ai appris comment un traitement chimique modifie une surface polymère, et qu\'un essai soigné peut contredire le résultat attendu.', it: 'Nel tirocinio a Padova ho trattato con acido compositi in fibra di carbonio, li ho incollati e provati fino a rottura. Ho imparato come un trattamento chimico cambia una superficie polimerica, e che una prova fatta bene può smentire il risultato atteso.' }, projects: ['cfrp-joints'] },
    { heading: { en: 'I start from the physics of transport', fr: 'Je pars de la physique des transferts', it: 'Parto dalla fisica del trasporto' }, body: { en: 'CFD solves the same balances of momentum, heat and mass that I have used by hand for a porous bed, a heat exchanger and gas diffusion. I still have to learn the software, but I know which result to expect and how to check it.', fr: 'La CFD résout les mêmes bilans de quantité de mouvement, de chaleur et de matière que j\'ai utilisés à la main pour un lit poreux, un échangeur et la diffusion de gaz. Il me reste à apprendre le logiciel, mais je sais quel ordre de résultat attendre et comment le vérifier.', it: 'La CFD risolve gli stessi bilanci di quantità di moto, calore e materia che ho usato a mano per un letto poroso, uno scambiatore e la diffusione dei gas. Devo ancora imparare il software, ma so che tipo di risultato aspettarmi e come verificarlo.' }, projects: ['porous-bed', 'heat-exchanger', 'gas-diffusion'] },
    { heading: { en: 'I compare models with real data', fr: 'Je compare les modèles aux données réelles', it: 'Confronto i modelli con i dati reali' }, body: { en: 'For a photovoltaic plant I compared the calculated power with the measured one and looked for the causes of the difference. The internship asks for the same reasoning, with data from the pilot.', fr: 'Pour une installation photovoltaïque, j\'ai comparé la puissance calculée à la puissance mesurée et cherché les causes de l\'écart. Le stage demande le même raisonnement, avec les données du pilote.', it: 'Per un impianto fotovoltaico ho confrontato la potenza calcolata con quella misurata e cercato le cause della differenza. Lo stage chiede lo stesso ragionamento, con i dati del pilota.' }, projects: ['photovoltaic'] },
  ] as { heading: T; body: T; projects: string[] }[],
  /** Mercato e competitività del nylon riciclato */
  market: {
    title: { en: 'Keeping recycled nylon competitive', fr: 'Garder le nylon recyclé compétitif', it: 'Mantenere competitivo il nylon riciclato' } as T,
    pricesTitle: { en: 'Nylon 6 price in Europe, €/kg', fr: 'Prix du nylon 6 en Europe, €/kg', it: 'Prezzo del nylon 6 in Europa, €/kg' } as T,
    /** Intervalli di prezzo in €/kg */
    prices: [
      { name: { en: 'Virgin, December 2025', fr: 'Vierge, décembre 2025', it: 'Vergine, dicembre 2025' }, low: 1.55, high: 1.71, kind: 'virgin' },
      { name: { en: 'Virgin, August 2026', fr: 'Vierge, août 2026', it: 'Vergine, agosto 2026' }, low: 2.3, high: 2.5, kind: 'virgin' },
      { name: { en: 'Recycled, estimate for August 2026', fr: 'Recyclé, estimation août 2026', it: 'Riciclato, stima agosto 2026' }, low: 2.53, high: 3.25, kind: 'recycled' },
    ] as { name: T; low: number; high: number; kind: 'virgin' | 'recycled' }[],
    pricesNote: { en: 'Virgin: contract prices reported by ICIS and Plasticker. Recycled has no public list price: I applied the 10 to 30% premium estimated by IndexBox to the August price.', fr: 'Vierge : prix contractuels publiés par ICIS et Plasticker. Le recyclé n\'a pas de prix public : j\'ai appliqué au prix d\'août la prime de 10 à 30 % estimée par IndexBox.', it: 'Vergine: prezzi a contratto riportati da ICIS e Plasticker. Il riciclato non ha un listino pubblico: ho applicato al prezzo di agosto il sovrapprezzo del 10-30% stimato da IndexBox.' } as T,
    points: [
      { heading: { en: 'The risk: being priced out of the market', fr: 'Le risque : être hors marché', it: 'Il rischio: finire fuori mercato' }, body: { en: 'Recycled nylon is still only about 2% of all nylon, and one of the reasons is that virgin nylon costs less. The price of virgin also moves a lot. In 2026 it rose in eight months by about as much as the highest premium paid for recycled, and it can fall back just as fast. A plant that is profitable only when oil is expensive is not safe. Syntetica says the same: customers should not have to pay a green premium.', fr: 'Le nylon recyclé ne représente encore qu\'environ 2 % du nylon, entre autres parce que le vierge coûte moins cher. Le prix du vierge varie aussi beaucoup. En 2026, il a augmenté en huit mois à peu près autant que la prime la plus élevée payée pour le recyclé, et il peut redescendre aussi vite. Une usine rentable seulement quand le pétrole est cher n\'est pas à l\'abri. Syntetica le dit aussi : le client ne doit pas payer de prime verte.', it: 'Il nylon riciclato è ancora solo il 2% circa di tutto il nylon, anche perché il vergine costa meno. Il prezzo del vergine poi si muove molto. Nel 2026 è salito in otto mesi più o meno quanto il sovrapprezzo più alto pagato per il riciclato, e può scendere altrettanto in fretta. Un impianto che guadagna solo quando il petrolio è caro non è al sicuro. Lo dice anche Syntetica: il cliente non deve pagare un sovrapprezzo verde.' }, projects: [] },
      { heading: { en: 'Energy use can decide whether recycling pays', fr: 'L\'énergie peut décider si le recyclage est rentable', it: 'L\'energia può decidere se il riciclo conviene' }, body: { en: 'The selling price is set by the market. What the plant can control is its operating cost (OPEX). A 2023 study compared four ways of depolymerising nylon 6 in plants of the same size. In the route that used the most energy, utilities were 43% of OPEX and the net present value (NPV) never became positive. The route that used the least energy paid back first.', fr: 'Le prix de vente est fixé par le marché. Ce que l\'usine peut maîtriser, c\'est son coût d\'exploitation (OPEX). Une étude de 2023 a comparé quatre voies de dépolymérisation du nylon 6 pour des usines de même taille. Dans la voie la plus énergivore, les utilités représentaient 43 % de l\'OPEX et la valeur actuelle nette (VAN) n\'est jamais devenue positive. La voie la moins énergivore a été amortie la première.', it: 'Il prezzo di vendita lo fissa il mercato. Quello che l\'impianto può controllare è il costo operativo (OPEX). Uno studio del 2023 ha confrontato quattro modi di depolimerizzare il nylon 6 in impianti della stessa taglia. In quello che consumava più energia, le utenze erano il 43% dell\'OPEX e il valore attuale netto (NPV) non diventava mai positivo. Quello che ne consumava meno si è ripagato per primo.' }, projects: [] },
      { heading: { en: 'What I can bring from energy engineering', fr: 'Ce que je peux apporter du génie énergétique', it: 'Cosa posso portare dall\'ingegneria energetica' }, body: { en: 'My master\'s trains me to find where a plant wastes useful work and to reduce it. In practice: recover heat from hot streams to warm cold ones, size exchangers that balance area, pumping and fouling, and use exergy to choose what to change first. In another nylon 6 study, heat integration cut the demand for external heat by 25%. Each change can then be judged by one question: how much does it lower the cost per kilogram, and how much sooner does the NPV turn positive?', fr: 'Mon master m\'apprend à trouver où une usine gaspille du travail utile et à réduire ces pertes. Concrètement : récupérer la chaleur des courants chauds pour les courants froids, dimensionner des échangeurs qui équilibrent surface, pompage et encrassement, et utiliser l\'exergie pour choisir quoi modifier d\'abord. Dans une autre étude sur le nylon 6, l\'intégration thermique a réduit de 25 % le besoin de chaleur externe. Chaque modification se juge alors par une question : de combien baisse le coût par kilogramme, et combien de temps gagne-t-on avant une VAN positive ?', it: 'La magistrale mi insegna a trovare dove un impianto spreca lavoro utile e a ridurre quelle perdite. In pratica: recuperare calore dalle correnti calde per scaldare quelle fredde, dimensionare scambiatori che bilancino superficie, pompaggio e sporcamento, e usare l\'exergia per scegliere cosa cambiare prima. In un altro studio sul nylon 6, l\'integrazione termica ha ridotto del 25% il calore esterno richiesto. Ogni modifica si giudica poi con una domanda: di quanto abbassa il costo al chilo, e quanto prima l\'NPV diventa positivo?' }, projects: ['heat-exchanger', 'biomethane', 'micro-wind'] },
    ] as { heading: T; body: T; projects: string[] }[],
    sources: [
      { name: 'Textile Exchange, 2025', url: 'https://textileexchange.org/app/uploads/2025/09/Materials-Market-Report-2025.pdf' },
      { name: 'Epignosis / ICIS, 2026', url: 'https://epignosisinsights.com/reports/global-nylon-pa6-pa66-price-tracker' },
      { name: 'IndexBox, 2026', url: 'https://www.indexbox.io/store/world-recycled-polyamide-nylon-pellets-market-analysis-forecast-size-trends-and-insights/' },
      { name: 'Minor et al., 2023', url: 'https://pure.mpg.de/rest/items/item_3528783_4/component/file_3531933/content' },
      { name: 'Separation and Purification Technology', url: 'https://www.sciencedirect.com/science/article/pii/S1383586625050993' },
      { name: 'TechCrunch, 2026', url: 'https://techcrunch.com/2026/07/15/lululemon-backs-nylon-recycling-startup-syntetica-in-30m-series-a/' },
    ],
  },
  processNote: {
    en: 'Simplified from public descriptions of the process. The order of the steps is my reading, not a Syntetica flowsheet.',
    fr: "Schéma simplifié à partir de descriptions publiques. L'ordre des étapes est mon interprétation, pas un schéma de Syntetica.",
    it: "Schema semplificato da descrizioni pubbliche. L'ordine dei passaggi è una mia lettura, non uno schema di Syntetica.",
  } as T,
  steps: [
    {
      name: { en: 'Mixed textile', fr: 'Textile mélangé', it: 'Tessuto misto' },
      question: { en: 'What does a nylon-rich feed with elastane, polyester and cotton change downstream?', fr: "Qu'est-ce qu'une charge riche en nylon, avec élasthanne, polyester et coton, change en aval ?", it: 'Cosa cambia a valle con una carica ricca di nylon che contiene elastan, poliestere e cotone?' },
      bring: { en: 'My internship covered polymer composites, chemical surface treatment and mechanical testing.', fr: 'Mon stage portait sur les composites polymères, le traitement chimique de surface et les essais mécaniques.', it: 'Il mio tirocinio ha riguardato compositi polimerici, trattamento chimico delle superfici e prove meccaniche.' },
      projects: ['cfrp-joints'],
    },
    {
      name: { en: 'Depolymerisation', fr: 'Dépolymérisation', it: 'Depolimerizzazione' },
      question: { en: 'Is the reactor limited by mixing, by heat transfer or by the reaction itself?', fr: "Le réacteur est-il limité par le mélange, par le transfert de chaleur ou par la réaction ?", it: 'Il reattore è limitato dal mescolamento, dallo scambio termico o dalla reazione?' },
      bring: { en: 'Catalytic reactors and the effect of temperature on reaction rate, in the ammonia process. Diffusion coefficients calculated from a concentration reading.', fr: "Réacteurs catalytiques et effet de la température sur la vitesse de réaction, dans le procédé ammoniac. Coefficients de diffusion calculés à partir d'une mesure de concentration.", it: "Reattori catalitici ed effetto della temperatura sulla velocità di reazione, nel processo dell'ammoniaca. Coefficienti di diffusione calcolati da una misura di concentrazione." },
      projects: ['ammonia', 'gas-diffusion'],
    },
    {
      name: { en: 'Solid separation', fr: 'Séparation des solides', it: 'Separazione dei solidi' },
      question: { en: 'How does the liquid drain through the fibres that do not react?', fr: "Comment le liquide s'écoule-t-il à travers les fibres qui ne réagissent pas ?", it: 'Come drena il liquido attraverso le fibre che non reagiscono?' },
      bring: { en: 'Pressure drop and dispersion of an organic liquid flowing through a porous bed.', fr: "Perte de charge et dispersion d'un liquide organique dans un lit poreux.", it: 'Perdita di carico e dispersione di un liquido organico in un letto poroso.' },
      projects: ['porous-bed'],
    },
    {
      name: { en: 'Monomer purification', fr: 'Purification des monomères', it: 'Purificazione dei monomeri' },
      question: { en: 'Which unit costs the most energy, and does the thermodynamic model hold?', fr: "Quelle unité coûte le plus d'énergie, et le modèle thermodynamique est-il fiable ?", it: 'Quale unità costa più energia, e il modello termodinamico regge?' },
      bring: { en: 'Energy and exergy balances of a liquefaction plant modelled in Aspen Plus, and the thermal and hydraulic design of a heat exchanger.', fr: "Bilans d'énergie et d'exergie d'une unité de liquéfaction modélisée sous Aspen Plus, et conception thermique et hydraulique d'un échangeur.", it: 'Bilanci di energia ed exergia di un impianto di liquefazione modellato in Aspen Plus, e progetto termico e idraulico di uno scambiatore.' },
      projects: ['biomethane', 'heat-exchanger'],
    },
  ] as { name: T; question: T; bring: T; projects: string[] }[],
  match: [
    { need: { en: 'Process simulator', fr: 'Simulateur de procédés', it: 'Simulatore di processo' }, evidence: { en: 'Aspen Plus, for the exergy analysis of a biomethane liquefaction plant.', fr: "Aspen Plus, pour l'analyse exergétique d'une unité de liquéfaction de biométhane.", it: "Aspen Plus, per l'analisi exergetica di un impianto di liquefazione del biometano." }, fit: 'done' },
    { need: { en: 'Mass, energy and exergy balances', fr: 'Bilans matière, énergie et exergie', it: 'Bilanci di materia, energia ed exergia' }, evidence: { en: 'Plant exergy analysis, hospital HVAC loads, transport phenomena.', fr: "Analyse exergétique d'une unité, charges CVC d'un hôpital, phénomènes de transfert.", it: 'Analisi exergetica di impianto, carichi HVAC di un ospedale, fenomeni di trasporto.' }, fit: 'done' },
    { need: { en: 'Models compared with plant data', fr: 'Modèles comparés aux données d\'installation', it: 'Modelli confrontati con dati d\'impianto' }, evidence: { en: 'Photovoltaic plant: calculated power against 15-minute records, then a search for the causes of the gap.', fr: 'Installation photovoltaïque : puissance calculée face aux relevés toutes les 15 minutes, puis recherche des causes de l\'écart.', it: 'Impianto fotovoltaico: potenza calcolata contro registrazioni ogni 15 minuti, poi ricerca delle cause dello scarto.' }, fit: 'done' },
    { need: { en: 'Equipment design', fr: "Conception d'équipements", it: 'Progetto di apparecchiature' }, evidence: { en: 'Sized a 5.11 MW shell-and-tube exchanger, with pressure-drop checks on both sides. Selected plate materials for a seawater exchanger.', fr: "Dimensionnement d'un échangeur tubulaire de 5,11 MW, avec vérification des pertes de charge des deux côtés. Choix du matériau des plaques d'un échangeur à l'eau de mer.", it: 'Dimensionato uno scambiatore a fascio tubiero da 5,11 MW, con verifica delle perdite di carico sui due lati. Scelto il materiale delle piastre per uno scambiatore ad acqua di mare.' }, fit: 'done' },
    { need: { en: 'Excel and clear data', fr: 'Excel et données claires', it: 'Excel e dati chiari' }, evidence: { en: 'Excel for automation and finance, MATLAB and Python for analysis.', fr: "Excel pour l'automatisation et la finance, MATLAB et Python pour l'analyse.", it: "Excel per automazione e finanza, MATLAB e Python per l'analisi." }, fit: 'done' },
    { need: { en: 'English at work', fr: 'Anglais au travail', it: 'Inglese al lavoro' }, evidence: { en: 'C1, IELTS 2025. French B2 as well.', fr: 'C1, IELTS 2025. Français B2 également.', it: 'C1, IELTS 2025. Anche francese B2.' }, fit: 'done' },
    { need: { en: 'Phase equilibria and separation', fr: 'Équilibres de phases et séparation', it: 'Equilibri di fase e separazioni' }, evidence: { en: 'A chemical engineering degree and a liquefaction plant, not yet a monomer purification train.', fr: "Une formation en génie chimique et une unité de liquéfaction, pas encore une purification de monomères.", it: 'Una laurea in ingegneria chimica e un impianto di liquefazione, non ancora una purificazione di monomeri.' }, fit: 'base' },
    { need: { en: 'CFD tool', fr: 'Outil CFD', it: 'Strumento CFD' }, evidence: { en: 'No CFD package on my resume yet. I start from fluid dynamics in porous media and transport theory.', fr: "Pas encore de logiciel CFD sur mon CV. Je pars de la dynamique des fluides en milieu poreux et de la théorie des transferts.", it: 'Nessun software CFD nel mio CV, per ora. Parto dalla fluidodinamica nei mezzi porosi e dalla teoria del trasporto.' }, fit: 'learn' },
  ] as { need: T; evidence: T; fit: Fit }[],
  disclaimer: {
    en: 'Personal application page. Not affiliated with Syntetica.',
    fr: 'Page de candidature personnelle, sans lien officiel avec Syntetica.',
    it: 'Pagina di candidatura personale, non affiliata a Syntetica.',
  } as T,
  mailSubject: 'Process simulation and CFD internship, March 2027',
}
