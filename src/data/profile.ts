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
export type LabId = 'exchanger' | 'liquefaction' | 'wind' | 'hvac' | 'ergun' | 'joint' | 'transport'

export interface Project {
  id: string // diventa l'indirizzo della pagina: #project-<id>
  title: T
  summary: T
  period: string
  place: T
  categories: Category[]
  /** true = scheda grande, false = lista "Other projects" */
  featured: boolean
  highlight: { value: T; label: T }
  tags: T[]
  /** Paragrafi della pagina di dettaglio */
  story: { heading: T; body: T }[]
  /** Risultati numerici reali. Vuoto = la sezione non compare. */
  results: { value: string; label: T }[]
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
    summary: {
      en: 'A plant studied in Aspen Plus to find where useful work is lost, and why.',
      fr: "Une unité étudiée sous Aspen Plus pour localiser les pertes de travail utile et les expliquer.",
      it: 'Un impianto studiato in Aspen Plus per capire dove si perde lavoro utile, e perché.',
    },
    period: '2025 – 2026',
    place: polito,
    categories: ['energy', 'fluid'],
    featured: true,
    highlight: {
      value: { en: 'Aspen Plus' },
      label: { en: 'main sources of irreversibility identified', fr: "principales sources d'irréversibilité identifiées", it: 'principali fonti di irreversibilità individuate' },
    },
    tags: [{ en: 'Aspen Plus' }, { en: 'Exergy analysis', fr: 'Analyse exergétique', it: 'Analisi exergetica' }, { en: 'Process engineering', fr: 'Génie des procédés', it: 'Ingegneria di processo' }],
    story: [
      {
        heading: did,
        body: {
          en: 'I carried out an exergy analysis of a biomethane liquefaction plant in Aspen Plus and identified the main sources of irreversibility and thermodynamic loss.',
          fr: "J'ai réalisé l'analyse exergétique d'une unité de liquéfaction de biométhane sous Aspen Plus et identifié les principales sources d'irréversibilité et de pertes thermodynamiques.",
          it: "Ho svolto l'analisi exergetica di un impianto di liquefazione del biometano in Aspen Plus e ho individuato le principali fonti di irreversibilità e di perdita termodinamica.",
        },
      },
      {
        heading: why,
        body: {
          en: 'An energy balance shows that nothing disappears. An exergy balance shows which unit wastes the most useful work, so it tells you where a design change pays off.',
          fr: "Un bilan énergétique montre que rien ne disparaît. Un bilan exergétique montre quelle unité gaspille le plus de travail utile, donc où une modification de conception est rentable.",
          it: "Un bilancio energetico mostra che nulla scompare. Un bilancio exergetico mostra quale unità spreca più lavoro utile, quindi dove conviene modificare il progetto.",
        },
      },
    ],
    // TODO: aggiungi i numeri veri dal file Aspen, es.
    // { value: '42 %', label: { en: 'overall exergy efficiency', fr: '...', it: '...' } },
    results: [],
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
    id: 'heat-exchanger',
    title: { en: 'Sizing a shell-and-tube heat exchanger', fr: "Dimensionnement d'un échangeur à faisceau tubulaire", it: 'Dimensionamento di uno scambiatore a fascio tubiero' },
    summary: {
      en: 'From a fixed heat duty to a full design: cooling 160 t/h of oil with water, within the pressure-drop limits.',
      fr: "D'une charge thermique imposée à un dimensionnement complet : refroidir 160 t/h d'huile avec de l'eau, sans dépasser les pertes de charge admises.",
      it: "Da un carico termico prestabilito al progetto completo: raffreddare 160 t/h di olio con acqua, entro le perdite di carico ammesse.",
    },
    period: '12/2023',
    place: { en: 'University of Padua, Process Plant Design course', fr: "Université de Padoue, cours d'installations de procédés", it: 'Università di Padova, corso di Impiantistica di processo' },
    categories: ['energy', 'fluid'],
    featured: true,
    highlight: {
      value: { en: '5.11 MW', fr: '5,11 MW', it: '5,11 MW' },
      label: { en: 'heat duty, met with 530 tubes', fr: 'de charge thermique, assurés par 530 tubes', it: 'di carico termico, scambiati con 530 tubi' },
    },
    tags: [{ en: 'Heat transfer', fr: 'Transfert de chaleur', it: 'Scambio termico' }, { en: 'TEMA type AES', fr: 'Type TEMA AES', it: 'Tipo TEMA AES' }, { en: 'Pressure drop', fr: 'Pertes de charge', it: 'Perdite di carico' }],
    story: [
      {
        heading: did,
        body: {
          en: 'The brief fixed the service: oil from 116 to 66 °C in the shell, cooling water from 30 to 50 °C in the tubes. I closed the heat balance, chose one shell pass and four tube passes to keep the water fast enough, then calculated tubes, shell and baffles. An iteration on the wall temperature corrected the oil viscosity.',
          fr: "Le cahier des charges fixait le service : huile de 116 à 66 °C côté calandre, eau de refroidissement de 30 à 50 °C côté tubes. J'ai établi le bilan thermique, choisi une passe côté calandre et quatre côté tubes pour garder une vitesse d'eau suffisante, puis calculé les tubes, la calandre et les chicanes. Une itération sur la température de paroi a corrigé la viscosité de l'huile.",
          it: "La consegna fissava il servizio: olio da 116 a 66 °C nel fasciame, acqua di raffreddamento da 30 a 50 °C nei tubi. Ho chiuso il bilancio termico, scelto un passaggio lato fasciame e quattro lato tubi per tenere l'acqua abbastanza veloce, poi calcolato tubi, fasciame e diaframmi. Un'iterazione sulla temperatura di parete ha corretto la viscosità dell'olio.",
        },
      },
      {
        heading: why,
        body: {
          en: 'Sizing is a trade-off. Faster fluid transfers more heat but costs more pumping, and fouling takes its share. The AES layout has a removable cover and a floating head, so the bundle can expand and be pulled out for cleaning.',
          fr: "Dimensionner, c'est arbitrer. Un fluide plus rapide échange mieux mais coûte plus en pompage, et l'encrassement prend sa part. Le type AES a un couvercle démontable et une tête flottante : le faisceau peut se dilater et être extrait pour le nettoyage.",
          it: "Dimensionare è un compromesso. Un fluido più veloce scambia meglio ma costa di più in pompaggio, e lo sporcamento fa la sua parte. Il tipo AES ha una copertura rimovibile e una testa flottante: il fascio può dilatarsi ed essere estratto per la pulizia.",
        },
      },
    ],
    results: [
      { value: '1 / 4', label: { en: 'Shell / tube passes', fr: 'Passes calandre / tubes', it: 'Passaggi fasciame / tubi' } },
      { value: '189 m²', label: { en: 'Exchange area', fr: "Surface d'échange", it: 'Superficie di scambio' } },
      { value: '≈ 650 W/m²K', label: { en: 'Overall coefficient, about 8% above the design value', fr: 'Coefficient global, environ 8 % au-dessus de la valeur de calcul', it: 'Coefficiente globale, circa 8% sopra il valore di progetto' } },
      { value: '≈ 0.6 / 0.7 atm', label: { en: 'Water pressure drop / limit', fr: "Perte de charge de l'eau / limite", it: "Perdita di carico dell'acqua / limite" } },
      { value: '≈ 0.2 / 0.5 atm', label: { en: 'Oil pressure drop / limit', fr: "Perte de charge de l'huile / limite", it: "Perdita di carico dell'olio / limite" } },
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
    title: { en: 'Flow of an organic compound through a porous bed', fr: "Écoulement d'un composé organique dans un lit poreux", it: 'Flusso di un composto organico in un letto poroso' },
    summary: {
      en: 'An analytical model of momentum transfer between a fluid and the bed it crosses.',
      fr: "Un modèle analytique du transfert de quantité de mouvement entre un fluide et le lit qu'il traverse.",
      it: 'Un modello analitico dello scambio di quantità di moto tra un fluido e il letto che attraversa.',
    },
    period: '02/2023 – 05/2023',
    place: { en: 'University of Padua, Department of Industrial Engineering', fr: 'Université de Padoue, département de génie industriel', it: 'Università di Padova, Dipartimento di Ingegneria Industriale' },
    categories: ['fluid'],
    featured: true,
    highlight: {
      value: { en: 'Porous bed', fr: 'Lit poreux', it: 'Letto poroso' },
      label: { en: 'geometry and fluid–matrix interaction modelled', fr: 'géométrie et interaction fluide–matrice modélisées', it: 'geometria e interazione fluido–matrice modellate' },
    },
    tags: [{ en: 'Fluid dynamics', fr: 'Mécanique des fluides', it: 'Fluidodinamica' }, { en: 'Porous media', fr: 'Milieux poreux', it: 'Mezzi porosi' }, { en: 'Analytical modelling', fr: 'Modélisation analytique', it: 'Modellazione analitica' }],
    story: [
      {
        heading: did,
        body: {
          en: 'I wrote the analytical formulation for an organic compound flowing through a porous-bed duct. The model describes the bed geometry and the hydrodynamic interaction between the fluid and the porous matrix.',
          fr: "J'ai établi la formulation analytique de l'écoulement d'un composé organique dans une conduite à lit poreux. Le modèle décrit la géométrie du lit et l'interaction hydrodynamique entre le fluide et la matrice poreuse.",
          it: "Ho scritto la formulazione analitica del flusso di un composto organico in un condotto a letto poroso. Il modello descrive la geometria del letto e l'interazione idrodinamica tra il fluido e la matrice porosa.",
        },
      },
      {
        heading: why,
        body: {
          en: 'Filters, packed columns and beds of solid residue all obey the same balance. Particle size and void fraction decide the pressure drop, and therefore the pump and the vessel.',
          fr: "Filtres, colonnes garnies et lits de résidus solides obéissent au même bilan. La taille des particules et le taux de vide fixent la perte de charge, donc la pompe et l'équipement.",
          it: 'Filtri, colonne a riempimento e letti di residuo solido seguono lo stesso bilancio. Dimensione delle particelle e grado di vuoto fissano la perdita di carico, quindi la pompa e il recipiente.',
        },
      },
    ],
    results: [], // TODO
    image: 'projects/porous-bed.jpg',
    imageAlt: {
      en: '3D view of the duct: cyclohexane molecules inside a porous bed, with the R, θ and Z axes',
      fr: 'Vue 3D de la conduite : molécules de cyclohexane dans un lit poreux, avec les axes R, θ et Z',
      it: 'Vista 3D del condotto: molecole di cicloesano in un letto poroso, con gli assi R, θ e Z',
    },
    detailImage: {
      src: 'projects/porous-bed-full.jpg',
      caption: {
      en: 'Geometry of the model: cyclohexane in a porous-bed duct, diameter 3 cm, length 30 cm.',
      fr: 'Géométrie du modèle : cyclohexane dans une conduite à lit poreux, diamètre 3 cm, longueur 30 cm.',
      it: 'Geometria del modello: cicloesano in un condotto a letto poroso, diametro 3 cm, lunghezza 30 cm.',
      },
    },
    gallery: [],
    lab: 'ergun',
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
    featured: true,
    highlight: {
      value: { en: '35,000 cycles', fr: '35 000 cycles', it: '35.000 cicli' },
      label: { en: 'mean fatigue life after etching, against 30,000 without', fr: 'de durée de vie moyenne en fatigue après attaque, contre 30 000 sans', it: 'di vita media a fatica dopo l\'attacco, contro 30.000 senza' },
    },
    tags: [{ en: 'CFRP' }, { en: 'Epoxy adhesives', fr: 'Adhésifs époxy', it: 'Adesivi epossidici' }, { en: 'Surface pre-treatment', fr: 'Prétraitement de surface', it: 'Pretrattamento superficiale' }, { en: 'Tensile and fatigue tests', fr: 'Essais de traction et de fatigue', it: 'Prove a trazione e a fatica' }, { en: 'LCA', fr: 'ACV', it: 'LCA' }],
    story: [
      {
        heading: { en: 'The goal', fr: "L'objectif", it: "L'obiettivo" },
        body: {
          en: 'Bonded carbon-fibre parts make vehicles lighter, and lighter vehicles emit less. The joint is the weak point. The project, run with MOST, the Italian centre for sustainable mobility, tested whether a sulphuric acid etch could strengthen it by exposing the fibres to the adhesive.',
          fr: "Les pièces collées en fibre de carbone allègent les véhicules, qui émettent alors moins. Le joint est le point faible. Le projet, mené avec le MOST, le centre italien pour la mobilité durable, a testé si une attaque à l'acide sulfurique pouvait le renforcer en exposant les fibres à l'adhésif.",
          it: "I componenti incollati in fibra di carbonio alleggeriscono i veicoli, che così emettono meno. Il giunto è il punto debole. Il progetto, svolto con il MOST, il centro nazionale per la mobilità sostenibile, ha verificato se un attacco con acido solforico potesse rinforzarlo esponendo le fibre all'adesivo.",
        },
      },
      {
        heading: did,
        body: {
          en: 'I etched the plates, bonded them into single-lap joints with a controlled adhesive thickness, and cut the specimens. Tensile and fatigue tests compared them with joints that were only sanded, and the fracture surfaces showed how each one failed. I also applied life cycle assessment to the solutions.',
          fr: "J'ai attaqué les plaques, je les ai collées en joints à simple recouvrement avec une épaisseur d'adhésif contrôlée, puis découpé les éprouvettes. Des essais de traction et de fatigue les ont comparées à des joints seulement poncés, et les faciès de rupture ont montré leur mode de défaillance. J'ai aussi appliqué l'analyse de cycle de vie aux solutions.",
          it: "Ho trattato le piastre, le ho incollate in giunti a singola sovrapposizione con spessore di adesivo controllato e ho ricavato i provini. Prove a trazione e a fatica li hanno confrontati con giunti solo carteggiati, e le superfici di frattura hanno mostrato come cedeva ciascuno. Ho anche applicato l'analisi del ciclo di vita alle soluzioni.",
        },
      },
      {
        heading: { en: 'What came out', fr: 'Ce qui en ressort', it: 'Cosa è emerso' },
        body: {
          en: 'Tensile strength did not change: those joints broke inside the adhesive, so the surface was not the limit. Fatigue life rose slightly, on a few specimens, but stayed below the 20% gain that would justify the process in industry. Sanding was enough.',
          fr: "La résistance en traction n'a pas changé : ces joints ont rompu dans l'adhésif, la surface n'était donc pas la limite. La durée de vie en fatigue a légèrement augmenté, sur peu d'éprouvettes, mais sans atteindre les 20 % de gain qui justifieraient le procédé dans l'industrie. Le ponçage suffisait.",
          it: "La resistenza a trazione non è cambiata: quei giunti si sono rotti dentro l'adesivo, quindi il limite non era la superficie. La vita a fatica è aumentata leggermente, su pochi provini, ma senza arrivare al 20% che giustificherebbe il processo in industria. La carteggiatura era sufficiente.",
        },
      },
    ],
    results: [
      { value: '19.2 / 19.4 MPa', label: { en: 'Tensile test, mean shear strength: etched / sanded', fr: 'Essai de traction, résistance moyenne au cisaillement : attaqué / poncé', it: 'Prova a trazione, resistenza media a taglio: con acido / carteggiato' } },
      { value: '3.5 / 3.0 × 10⁴', label: { en: 'Fatigue test, mean cycles to failure: etched / sanded', fr: 'Essai de fatigue, cycles moyens à rupture : attaqué / poncé', it: 'Prova a fatica, cicli medi a rottura: con acido / carteggiato' } },
      { value: 'ISO 4587', label: { en: 'Standard used for the specimens', fr: 'Norme utilisée pour les éprouvettes', it: 'Norma usata per i provini' } },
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
    id: 'micro-wind',
    title: { en: 'Feasibility and sizing of a micro-wind system', fr: "Faisabilité et dimensionnement d'un système micro-éolien", it: 'Fattibilità e dimensionamento di un sistema micro-eolico' },
    summary: {
      en: 'Decentralised generation with turbines chosen for low visual and noise impact.',
      fr: 'Production décentralisée avec des turbines à faible impact visuel et sonore.',
      it: 'Generazione distribuita con turbine a basso impatto visivo e acustico.',
    },
    period: '2025 – 2026',
    place: polito,
    categories: ['energy', 'data'],
    featured: true,
    highlight: {
      value: { en: '5,200 kWh', fr: '5 200 kWh', it: '5.200 kWh' },
      label: { en: 'per year, the size of the system', fr: 'par an, la taille du système', it: "all'anno, la taglia del sistema" },
    },
    tags: [{ en: 'Micro-wind sizing', fr: 'Dimensionnement micro-éolien', it: 'Dimensionamento micro-eolico' }, { en: 'Techno-economic analysis', fr: 'Analyse technico-économique', it: 'Analisi tecnico-economica' }],
    story: [
      {
        heading: did,
        body: {
          en: 'I studied the feasibility of a micro-wind system for decentralised power generation and sized it at 5,200 kWh per year, using turbines with low visual and noise impact.',
          fr: "J'ai étudié la faisabilité d'un système micro-éolien pour la production décentralisée et l'ai dimensionné à 5 200 kWh par an, avec des turbines à faible impact visuel et sonore.",
          it: "Ho studiato la fattibilità di un sistema micro-eolico per la generazione distribuita e l'ho dimensionato a 5.200 kWh all'anno, con turbine a basso impatto visivo e acustico.",
        },
      },
      {
        heading: why,
        body: {
          en: 'Wind power grows with the cube of speed, so a small error in the wind data becomes a large error in the yield. Sizing is mostly a question of how far you trust the input.',
          fr: "La puissance éolienne croît avec le cube de la vitesse : une petite erreur sur le vent devient une grande erreur sur la production. Dimensionner, c'est surtout savoir quelle confiance accorder aux données.",
          it: "La potenza eolica cresce con il cubo della velocità: un piccolo errore sul vento diventa un grande errore sulla produzione. Dimensionare vuol dire soprattutto sapere quanto fidarsi dei dati.",
        },
      },
    ],
    results: [], // TODO
    image: 'projects/micro-wind.png',
    imageAlt: {
      en: 'Histogram of measured wind speeds with a Weibull curve; most values are below 3 m/s',
      fr: 'Histogramme des vitesses de vent mesurées avec une courbe de Weibull ; la plupart des valeurs sont inférieures à 3 m/s',
      it: 'Istogramma delle velocità del vento misurate con una curva di Weibull; quasi tutti i valori sono sotto i 3 m/s',
    },
    detailImage: {
      src: 'projects/micro-wind.png',
      caption: {
        en: 'Measured wind speeds at the Energy Center site, with the Weibull distribution.',
        fr: 'Vitesses de vent mesurées sur le site Energy Center, avec la distribution de Weibull.',
        it: 'Velocità del vento misurate nel sito Energy Center, con la distribuzione di Weibull.',
      },
    },
    gallery: [],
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
    highlight: { value: { en: 'HVAC', fr: 'CVC', it: 'HVAC' }, label: { en: 'heating and cooling loads', fr: 'charges de chauffage et de froid', it: 'carichi di riscaldamento e raffrescamento' } },
    tags: [{ en: 'HVAC load calculation', fr: 'Calcul de charges CVC', it: 'Calcolo carichi HVAC' }, { en: 'Building energy systems', fr: 'Énergétique du bâtiment', it: 'Energetica degli edifici' }],
    story: [
      { heading: did, body: { en: 'I calculated the heating and cooling loads of a hospital, as part of a project on building energy systems.', fr: "J'ai calculé les charges de chauffage et de refroidissement d'un hôpital, dans un projet sur les systèmes énergétiques du bâtiment.", it: 'Ho calcolato i carichi di riscaldamento e raffrescamento di un ospedale, in un progetto sui sistemi energetici degli edifici.' } },
      { heading: why, body: { en: 'Hospitals need high air-change rates for hygiene, so the air can weigh more than the walls in the heat balance.', fr: "Les hôpitaux exigent des taux de renouvellement d'air élevés : l'air peut peser plus que les parois dans le bilan thermique.", it: "Gli ospedali richiedono molti ricambi d'aria per motivi igienici: nel bilancio termico l'aria può pesare più delle pareti." } },
    ],
    results: [], // TODO: es. potenza di picco in kW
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
  {
    id: 'transport-phenomena',
    title: { en: 'Analytical tools for transport phenomena', fr: 'Outils analytiques pour les phénomènes de transfert', it: 'Strumenti analitici per i fenomeni di trasporto' },
    summary: { en: 'Heat, mass and momentum transfer, modelled to improve processes.', fr: "Transferts de chaleur, de matière et de quantité de mouvement, modélisés pour améliorer des procédés.", it: 'Trasporto di calore, materia e quantità di moto, modellato per migliorare i processi.' },
    period: '02/2023 – 05/2023',
    place: { en: 'University of Padua, Department of Industrial Engineering', fr: 'Université de Padoue, département de génie industriel', it: 'Università di Padova, Dipartimento di Ingegneria Industriale' },
    categories: ['fluid', 'data'],
    featured: false,
    highlight: { value: { en: '3 transfers', fr: '3 transferts', it: '3 trasporti' }, label: { en: 'heat, mass and momentum', fr: 'chaleur, matière et quantité de mouvement', it: 'calore, materia e quantità di moto' } },
    tags: [{ en: 'Heat transfer', fr: 'Transfert de chaleur', it: 'Scambio termico' }, { en: 'Mass transfer', fr: 'Transfert de matière', it: 'Scambio di materia' }, { en: 'Analytical modelling', fr: 'Modélisation analytique', it: 'Modellazione analitica' }],
    story: [
      { heading: did, body: { en: 'I developed analytical tools for heat, mass and momentum transfer, used to model and improve processes.', fr: "J'ai développé des outils analytiques pour les transferts de chaleur, de matière et de quantité de mouvement, afin de modéliser et d'améliorer des procédés.", it: 'Ho sviluppato strumenti analitici per il trasporto di calore, materia e quantità di moto, usati per modellare e migliorare i processi.' } },
      { heading: why, body: { en: 'The three transfers share one mathematical form. Knowing which is slowest tells you what limits the process: stirring, heating or diffusion.', fr: "Les trois transferts partagent une même forme mathématique. Savoir lequel est le plus lent indique ce qui limite le procédé : l'agitation, le chauffage ou la diffusion.", it: 'I tre trasporti hanno la stessa forma matematica. Sapere qual è il più lento dice cosa limita il processo: agitazione, riscaldamento o diffusione.' } },
    ],
    results: [], // TODO
    image: '', // TODO: 'projects/transport.png'
    gallery: [],
    lab: 'transport',
  },
]

/* ---------- Background ---------- */
export interface Entry { period: string; title: T; org: T; body?: T }

export const experience: Entry[] = [
  {
    period: '2025 – 2026',
    title: { en: 'Academic projects, energy engineering', fr: 'Projets académiques, génie énergétique', it: 'Progetti accademici, ingegneria energetica' },
    org: { en: 'Politecnico di Torino, Turin, Italy', fr: 'Politecnico di Torino, Turin, Italie', it: 'Politecnico di Torino, Torino' },
    body: { en: 'Exergy analysis of a biomethane liquefaction plant, micro-wind sizing, HVAC loads of a hospital.', fr: "Analyse exergétique d'une unité de liquéfaction de biométhane, dimensionnement micro-éolien, charges CVC d'un hôpital.", it: 'Analisi exergetica di un impianto di liquefazione del biometano, dimensionamento micro-eolico, carichi HVAC di un ospedale.' },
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
    body: { en: 'Analytical tools for transport phenomena and fluid dynamics in porous media.', fr: 'Outils analytiques pour les phénomènes de transfert et la dynamique des fluides en milieu poreux.', it: 'Strumenti analitici per i fenomeni di trasporto e fluidodinamica nei mezzi porosi.' },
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
    ],
    projects: ['biomethane', 'heat-exchanger', 'transport-phenomena', 'hospital-hvac', 'micro-wind'],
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
    projects: ['micro-wind', 'transport-phenomena'],
  },
  {
    area: { en: 'Materials', fr: 'Matériaux', it: 'Materiali' },
    items: [
      { en: 'CFRP composites', fr: 'Composites CFRP', it: 'Compositi CFRP' },
      { en: 'Adhesive joints', fr: 'Joints collés', it: 'Giunti adesivi' },
      { en: 'Surface pre-treatment', fr: 'Prétraitement de surface', it: 'Pretrattamento superficiale' },
      { en: 'Life cycle assessment (LCA)', fr: 'Analyse de cycle de vie (ACV)', it: 'Analisi del ciclo di vita (LCA)' },
    ],
    projects: ['cfrp-joints'],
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
  title: { en: 'My background, set against your process', fr: 'Mon parcours face à votre procédé', it: 'Il mio percorso, accanto al vostro processo' } as T,
  intro: {
    en: 'You are taking a nylon recycling process from the lab to a pilot, and you need models that explain it. This page shows which parts I have already worked on, and what I would still need to learn.',
    fr: "Vous faites passer un procédé de recyclage du nylon du laboratoire au pilote, et il vous faut des modèles qui l'expliquent. Cette page montre ce que j'ai déjà pratiqué et ce qu'il me reste à apprendre.",
    it: 'State portando un processo di riciclo del nylon dal laboratorio al pilota, e vi servono modelli che lo spieghino. Questa pagina mostra su cosa ho già lavorato e cosa dovrei ancora imparare.',
  } as T,
  teaser: {
    en: 'A page for the process simulation and CFD internship: your process step by step, a stirred-tank scale-up tool, and an honest skills match.',
    fr: 'Une page pour le stage en simulation de procédés et CFD : votre procédé étape par étape, un outil de changement d’échelle de cuve agitée et une comparaison honnête des compétences.',
    it: 'Una pagina per lo stage in simulazione di processo e CFD: il vostro processo passo per passo, uno strumento di scale-up per serbatoi agitati e un confronto onesto delle competenze.',
  } as T,
  processNote: {
    en: 'Simplified from public descriptions of the process. The order of the steps is my reading, not a Syntetica flowsheet.',
    fr: "Schéma simplifié à partir de descriptions publiques. L'ordre des étapes est mon interprétation, pas un schéma de Syntetica.",
    it: "Schema semplificato da descrizioni pubbliche. L'ordine dei passaggi è una mia lettura, non uno schema di Syntetica.",
  } as T,
  steps: [
    {
      name: { en: 'Mixed textile', fr: 'Textile mélangé', it: 'Tessuto misto' },
      question: { en: 'What does a nylon-rich feed with elastane, polyester and cotton change downstream?', fr: "Qu'est-ce qu'une charge riche en nylon, avec élasthanne, polyester et coton, change en aval ?", it: 'Cosa cambia a valle con una carica ricca di nylon che contiene elastan, poliestere e cotone?' },
      bring: { en: 'My internship covered composite materials, surface treatment and life cycle assessment.', fr: "Mon stage portait sur les matériaux composites, le traitement de surface et l'analyse de cycle de vie.", it: 'Il mio tirocinio ha riguardato materiali compositi, trattamento delle superfici e analisi del ciclo di vita.' },
      project: 'cfrp-joints',
    },
    {
      name: { en: 'Depolymerisation', fr: 'Dépolymérisation', it: 'Depolimerizzazione' },
      question: { en: 'Is the reactor limited by mixing, by heat transfer or by the reaction itself?', fr: "Le réacteur est-il limité par le mélange, par le transfert de chaleur ou par la réaction ?", it: 'Il reattore è limitato dal mescolamento, dallo scambio termico o dalla reazione?' },
      bring: { en: 'I have built analytical tools for heat, mass and momentum transfer, the three rates to compare here.', fr: "J'ai développé des outils analytiques pour les transferts de chaleur, de matière et de quantité de mouvement, les trois vitesses à comparer ici.", it: 'Ho sviluppato strumenti analitici per calore, materia e quantità di moto, le tre velocità da confrontare qui.' },
      project: 'transport-phenomena',
    },
    {
      name: { en: 'Solid separation', fr: 'Séparation des solides', it: 'Separazione dei solidi' },
      question: { en: 'How does the liquid drain through the fibres that do not react?', fr: "Comment le liquide s'écoule-t-il à travers les fibres qui ne réagissent pas ?", it: 'Come drena il liquido attraverso le fibre che non reagiscono?' },
      bring: { en: 'I have modelled an organic compound flowing through a porous bed. It is the closest match to this step.', fr: "J'ai modélisé l'écoulement d'un composé organique dans un lit poreux. C'est le projet le plus proche de cette étape.", it: 'Ho modellato il flusso di un composto organico in un letto poroso. È il progetto più vicino a questo passaggio.' },
      project: 'porous-bed',
    },
    {
      name: { en: 'Monomer purification', fr: 'Purification des monomères', it: 'Purificazione dei monomeri' },
      question: { en: 'Which unit costs the most energy, and does the thermodynamic model hold?', fr: "Quelle unité coûte le plus d'énergie, et le modèle thermodynamique est-il fiable ?", it: 'Quale unità costa più energia, e il modello termodinamico regge?' },
      bring: { en: 'I have used Aspen Plus to trace the thermodynamic losses of a biomethane liquefaction plant.', fr: "J'ai utilisé Aspen Plus pour localiser les pertes thermodynamiques d'une unité de liquéfaction de biométhane.", it: 'Ho usato Aspen Plus per localizzare le perdite termodinamiche di un impianto di liquefazione del biometano.' },
      project: 'biomethane',
    },
  ] as { name: T; question: T; bring: T; project: string }[],
  match: [
    { need: { en: 'Process simulator', fr: 'Simulateur de procédés', it: 'Simulatore di processo' }, evidence: { en: 'Aspen Plus, for the exergy analysis of a biomethane liquefaction plant.', fr: "Aspen Plus, pour l'analyse exergétique d'une unité de liquéfaction de biométhane.", it: "Aspen Plus, per l'analisi exergetica di un impianto di liquefazione del biometano." }, fit: 'done' },
    { need: { en: 'Mass, energy and exergy balances', fr: 'Bilans matière, énergie et exergie', it: 'Bilanci di materia, energia ed exergia' }, evidence: { en: 'Plant exergy analysis, hospital HVAC loads, transport phenomena.', fr: "Analyse exergétique d'une unité, charges CVC d'un hôpital, phénomènes de transfert.", it: 'Analisi exergetica di impianto, carichi HVAC di un ospedale, fenomeni di trasporto.' }, fit: 'done' },
    { need: { en: 'Equipment design', fr: "Conception d'équipements", it: 'Progetto di apparecchiature' }, evidence: { en: 'Sized a 5.11 MW shell-and-tube exchanger, with pressure-drop checks on both sides.', fr: "Dimensionnement d'un échangeur tubulaire de 5,11 MW, avec vérification des pertes de charge des deux côtés.", it: 'Dimensionato uno scambiatore a fascio tubiero da 5,11 MW, con verifica delle perdite di carico sui due lati.' }, fit: 'done' },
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
