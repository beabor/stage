/**
 * Metodo passo per passo di ogni progetto, con equazioni.
 *  - Le equazioni sono in LaTeX dentro R`...`  (una stringa = una riga)
 *  - Dentro i testi, le formule vanno tra $...$   es. "la velocità $v_i$"
 *  - La chiave ('gas-diffusion') è l'id del progetto in profile.ts
 */
import type { T } from './profile'
const R = String.raw
type Cell = string | T
export interface Step {
  title: T
  body: T
  eq?: string[]
  /** Tabella: `mark` è l'indice della riga scelta, evidenziata */
  table?: { head: T[]; rows: Cell[][]; mark?: number }
  /** Barre orizzontali, valori in % */
  bars?: { label: T; value: number }[]
  after?: T
}

export const methods: Record<string, Step[]> = {
  /* ============================= DIFFUSIONE ============================= */
  'gas-diffusion': [
    {
      title: { en: 'The starting state', fr: "L'état initial", it: 'Lo stato iniziale' },
      body: {
        en: R`The wall sits at $z=0$. On one side there is pure hydrocarbon, on the other pure nitrogen, both at 25 °C and 1 atm. For ideal gases the total concentration depends only on pressure and temperature, so it is the same everywhere and stays constant.`,
        fr: R`La paroi se trouve en $z=0$. D'un côté l'hydrocarbure pur, de l'autre l'azote pur, tous deux à 25 °C et 1 atm. Pour des gaz parfaits, la concentration totale ne dépend que de la pression et de la température : elle est uniforme et constante.`,
        it: R`Il setto si trova in $z=0$. Da un lato c'è idrocarburo puro, dall'altro azoto puro, entrambi a 25 °C e 1 atm. Per gas ideali la concentrazione totale dipende solo da pressione e temperatura, quindi è uguale ovunque e resta costante.`,
      },
      eq: [R`c_0=\frac{P}{RT}=40.87\ \mathrm{mol/m^3}`],
    },
    {
      title: { en: 'From the species balance to one equation', fr: "Du bilan d'espèce à une seule équation", it: 'Dal bilancio di specie a una sola equazione' },
      body: {
        en: R`The general balance contains convection, diffusion and reaction. Nothing reacts, so $R_A=0$. Every mole of hydrocarbon that leaves is replaced by a mole of nitrogen, $N_A=-N_B$, so the molar average velocity $v^*$ is zero and convection disappears too. Concentration varies only along $z$. With Fick's law the balance becomes:`,
        fr: R`Le bilan général contient convection, diffusion et réaction. Rien ne réagit, donc $R_A=0$. Chaque mole d'hydrocarbure qui part est remplacée par une mole d'azote, $N_A=-N_B$ : la vitesse molaire moyenne $v^*$ est nulle et la convection disparaît aussi. La concentration ne varie que selon $z$. Avec la loi de Fick, le bilan devient :`,
        it: R`Il bilancio generale contiene convezione, diffusione e reazione. Nulla reagisce, quindi $R_A=0$. Ogni mole di idrocarburo che esce è sostituita da una mole di azoto, $N_A=-N_B$: la velocità molare media $v^*$ è nulla e sparisce anche la convezione. La concentrazione varia solo lungo $z$. Con la legge di Fick il bilancio diventa:`,
      },
      eq: [
        R`\frac{\partial c_A}{\partial t}=-\nabla\!\cdot(c_A v^*)-\nabla\!\cdot J_A+R_A`,
        R`J_A=-D_{AB}\frac{\partial c_A}{\partial z}\quad\Rightarrow\quad\frac{\partial c_A}{\partial t}=D_{AB}\frac{\partial^2 c_A}{\partial z^2}`,
      ],
    },
    {
      title: { en: 'Solving it', fr: 'La résolution', it: 'La soluzione' },
      body: {
        en: R`The duct is long enough to be treated as infinite, so there is no length to compare $z$ with. Time and position can then be combined into one variable, $\eta$, and the partial differential equation becomes an ordinary one. Integrating twice, with $c_A=c_0$ far to the left and $c_A=0$ far to the right, gives the error function.`,
        fr: R`La conduite est assez longue pour être considérée comme infinie : aucune longueur ne sert de référence pour $z$. Temps et position se combinent alors en une seule variable, $\eta$, et l'équation aux dérivées partielles devient ordinaire. Deux intégrations, avec $c_A=c_0$ loin à gauche et $c_A=0$ loin à droite, donnent la fonction d'erreur.`,
        it: R`Il condotto è abbastanza lungo da considerarlo infinito, quindi non c'è una lunghezza con cui confrontare $z$. Tempo e posizione si combinano in una sola variabile, $\eta$, e l'equazione alle derivate parziali diventa ordinaria. Integrando due volte, con $c_A=c_0$ lontano a sinistra e $c_A=0$ lontano a destra, si ottiene la funzione errore.`,
      },
      eq: [
        R`\eta=\frac{z}{2\sqrt{D_{AB}\,t}}\quad\Rightarrow\quad\frac{d^2c_A}{d\eta^2}+2\eta\,\frac{dc_A}{d\eta}=0`,
        R`c_A(z,t)=\frac{c_0}{2}\left[1-\operatorname{erf}\!\left(\frac{z}{2\sqrt{D_{AB}\,t}}\right)\right]`,
      ],
      after: {
        en: R`At $z=0$ the result is always $c_0/2$, whatever the time or the gas. All the curves cross at that point.`,
        fr: R`En $z=0$, le résultat vaut toujours $c_0/2$, quels que soient le temps et le gaz. Toutes les courbes se croisent en ce point.`,
        it: R`In $z=0$ il risultato è sempre $c_0/2$, qualunque sia il tempo o il gas. Tutte le curve si incrociano in quel punto.`,
      },
    },
    {
      title: { en: 'Reading the coefficient backwards', fr: 'Remonter au coefficient', it: 'Ricavare il coefficiente al contrario' },
      body: {
        en: R`The sensor at $z=15$ cm gives 5.321 mol/m³ of ethane and 3.316 mol/m³ of butane after 600 s. The solution is inverted: the reading gives the error function, tables give its argument $x$, and $x$ gives the coefficient.`,
        fr: R`Le capteur à $z=15$ cm donne 5,321 mol/m³ d'éthane et 3,316 mol/m³ de butane après 600 s. On inverse la solution : la mesure donne la fonction d'erreur, les tables donnent son argument $x$, et $x$ donne le coefficient.`,
        it: R`Il sensore a $z=15$ cm dà 5,321 mol/m³ di etano e 3,316 mol/m³ di butano dopo 600 s. Si inverte la soluzione: la lettura dà la funzione errore, le tabelle danno il suo argomento $x$, e $x$ dà il coefficiente.`,
      },
      eq: [
        R`\operatorname{erf}(x)=1-\frac{2c_A}{c_0}\,,\qquad D_{AB}=\frac{z^2}{4\,t\,x^2}`,
        R`\mathrm{C_2H_6}:\ \operatorname{erf}(x)=0.740,\ x=0.796\ \Rightarrow\ D=0.148\ \mathrm{cm^2/s}`,
        R`n\text{-}\mathrm{C_4H_{10}}:\ \operatorname{erf}(x)=0.838,\ x=0.989\ \Rightarrow\ D=0.096\ \mathrm{cm^2/s}`,
      ],
    },
    {
      title: { en: 'Checking against kinetic theory', fr: 'Comparaison avec la théorie cinétique', it: 'Confronto con la teoria cinetica' },
      body: {
        en: R`Chapman–Enskog theory predicts the coefficient from the molecules alone: molar masses $M$, mean collision diameter $\sigma_{AB}$ in ångström, and the collision integral $\Omega_D$, read at the reduced temperature $T^*=k_BT/\varepsilon_{AB}$. Mixed parameters come from the arithmetic mean of the diameters and the geometric mean of the energies.`,
        fr: R`La théorie de Chapman–Enskog prédit le coefficient à partir des seules molécules : masses molaires $M$, diamètre moyen de collision $\sigma_{AB}$ en ångström, et intégrale de collision $\Omega_D$, lue à la température réduite $T^*=k_BT/\varepsilon_{AB}$. Les paramètres mixtes sont la moyenne arithmétique des diamètres et la moyenne géométrique des énergies.`,
        it: R`La teoria di Chapman–Enskog prevede il coefficiente a partire dalle sole molecole: masse molari $M$, diametro medio di collisione $\sigma_{AB}$ in ångström e integrale di collisione $\Omega_D$, letto alla temperatura ridotta $T^*=k_BT/\varepsilon_{AB}$. I parametri misti sono la media aritmetica dei diametri e la media geometrica delle energie.`,
      },
      eq: [
        R`D_{AB}=1.858\cdot10^{-3}\,\frac{T^{3/2}\sqrt{1/M_A+1/M_B}}{P\,\sigma_{AB}^2\,\Omega_D}`,
        R`\mathrm{C_2H_6}:\ \sigma_{AB}=4.03,\ \Omega_D=1.085\ \Rightarrow\ D=0.143\ \mathrm{cm^2/s}\quad(3.5\,\%)`,
        R`n\text{-}\mathrm{C_4H_{10}}:\ \sigma_{AB}=4.64,\ \Omega_D=1.141\ \Rightarrow\ D=0.090\ \mathrm{cm^2/s}\quad(6.5\,\%)`,
      ],
    },
    {
      title: { en: 'Limits of the model', fr: 'Limites du modèle', it: 'Limiti del modello' },
      body: {
        en: R`We assumed the gases do not separate by weight. That holds for ethane, whose molar mass (30 g/mol) is close to nitrogen (28 g/mol). It is weaker for butane (58 g/mol), so its result deserves less confidence.`,
        fr: R`Nous avons supposé que les gaz ne se séparent pas sous l'effet du poids. C'est valable pour l'éthane, dont la masse molaire (30 g/mol) est proche de celle de l'azote (28 g/mol). C'est plus fragile pour le butane (58 g/mol), dont le résultat mérite moins de confiance.`,
        it: R`Abbiamo assunto che i gas non si separino per effetto del peso. Vale per l'etano, la cui massa molare (30 g/mol) è vicina a quella dell'azoto (28 g/mol). È più debole per il butano (58 g/mol), quindi il suo risultato merita meno fiducia.`,
      },
    },
  ],

  /* ============================= LETTO POROSO ============================= */
  'porous-bed': [
    {
      title: { en: 'Data and velocity in the pores', fr: 'Données et vitesse dans les pores', it: 'Dati e velocità nei pori' },
      body: {
        en: R`Liquid cyclohexane at 25 °C has density $\rho=779$ kg/m³ and viscosity $\mu=0.894$ mPa·s. The bed has porosity $\varepsilon=0.40$ and particles of $d_p=5$ mm. The fluid can only use the free volume, so between the particles it moves faster than the superficial velocity $v_s=5$ mm/s.`,
        fr: R`Le cyclohexane liquide à 25 °C a une masse volumique $\rho=779$ kg/m³ et une viscosité $\mu=0{,}894$ mPa·s. Le lit a une porosité $\varepsilon=0{,}40$ et des particules de $d_p=5$ mm. Le fluide n'utilise que le volume libre : entre les particules, il va plus vite que la vitesse superficielle $v_s=5$ mm/s.`,
        it: R`Il cicloesano liquido a 25 °C ha densità $\rho=779$ kg/m³ e viscosità $\mu=0{,}894$ mPa·s. Il letto ha porosità $\varepsilon=0{,}40$ e particelle di $d_p=5$ mm. Il fluido può usare solo il volume libero, quindi tra le particelle va più veloce della velocità superficiale $v_s=5$ mm/s.`,
      },
      eq: [R`v_i=\frac{v_s}{\varepsilon}=\frac{0.005}{0.40}=0.0125\ \mathrm{m/s}`],
    },
    {
      title: { en: 'Flow regime', fr: "Régime d'écoulement", it: 'Regime di moto' },
      body: {
        en: R`In a packed bed the Reynolds number is built on the particle, not on the pipe. At 36 the flow is between the purely viscous regime (below about 10) and the inertial one (above about 1000), so neither effect can be dropped.`,
        fr: R`Dans un lit garni, le nombre de Reynolds se construit sur la particule, pas sur le tube. À 36, l'écoulement se situe entre le régime purement visqueux (en dessous d'environ 10) et le régime inertiel (au-dessus d'environ 1000) : aucun des deux effets n'est négligeable.`,
        it: R`In un letto a riempimento il numero di Reynolds si costruisce sulla particella, non sul tubo. A 36 il moto sta tra il regime puramente viscoso (sotto circa 10) e quello inerziale (sopra circa 1000), quindi nessuno dei due effetti si può trascurare.`,
      },
      eq: [R`Re_p=\frac{\rho\,v_s\,d_p}{(1-\varepsilon)\,\mu}\approx 36`],
    },
    {
      title: { en: 'Pressure drop in the bed', fr: 'Perte de charge dans le lit', it: 'Perdita di carico nel letto' },
      body: {
        en: R`The bed is pictured as a bundle of winding channels with hydraulic radius $r_h$. Laminar friction in those channels gives a term proportional to $v_s$ (Kozeny–Carman), inertial losses give one proportional to $v_s^2$ (Burke–Plummer). Ergun adds the two, with constants fitted to experiments.`,
        fr: R`Le lit est assimilé à un faisceau de canaux sinueux de rayon hydraulique $r_h$. Le frottement laminaire dans ces canaux donne un terme proportionnel à $v_s$ (Kozeny–Carman), les pertes inertielles un terme proportionnel à $v_s^2$ (Burke–Plummer). Ergun les additionne, avec des constantes ajustées sur l'expérience.`,
        it: R`Il letto si immagina come un fascio di canali tortuosi con raggio idraulico $r_h$. L'attrito laminare in quei canali dà un termine proporzionale a $v_s$ (Kozeny–Carman), le perdite inerziali uno proporzionale a $v_s^2$ (Burke–Plummer). Ergun li somma, con costanti ricavate dagli esperimenti.`,
      },
      eq: [
        R`r_h=\frac{\varepsilon\,d_p}{6(1-\varepsilon)}`,
        R`\frac{\Delta P}{L}=150\,\frac{(1-\varepsilon)^2}{\varepsilon^3}\frac{\mu v_s}{d_p^2}+1.75\,\frac{1-\varepsilon}{\varepsilon^3}\frac{\rho v_s^2}{d_p}`,
        R`\frac{\Delta P}{L}=151+64\approx 215\ \mathrm{Pa/m}`,
      ],
      after: {
        en: R`The gradient is constant, so pressure falls in a straight line: $P(z)=P_{in}-(\Delta P/L)\,z$.`,
        fr: R`Le gradient est constant, la pression baisse donc en ligne droite : $P(z)=P_{in}-(\Delta P/L)\,z$.`,
        it: R`Il gradiente è costante, quindi la pressione scende in linea retta: $P(z)=P_{in}-(\Delta P/L)\,z$.`,
      },
    },
    {
      title: { en: 'Comparison with an empty pipe', fr: 'Comparaison avec un tube vide', it: 'Confronto con un tubo vuoto' },
      body: {
        en: R`To see how much the particles matter, the same flow is imagined in an empty pipe with the Darcy–Weisbach equation. At this speed the flow is laminar, so the friction factor is $64/Re$. The loss at the wall turns out more than a thousand times smaller than in the bed.`,
        fr: R`Pour voir l'effet des particules, on imagine le même débit dans un tube vide avec l'équation de Darcy–Weisbach. À cette vitesse l'écoulement est laminaire, le coefficient de frottement vaut donc $64/Re$. La perte à la paroi est plus de mille fois inférieure à celle du lit.`,
        it: R`Per capire quanto contano le particelle, si immagina lo stesso flusso in un tubo vuoto con l'equazione di Darcy–Weisbach. A questa velocità il moto è laminare, quindi il fattore d'attrito è $64/Re$. La perdita sulla parete risulta più di mille volte inferiore a quella del letto.`,
      },
      eq: [R`\frac{\Delta P_w}{L}=\frac{f}{D}\,\frac{\rho v_s^2}{2}\,,\qquad f=\frac{64}{Re_D}`],
    },
    {
      title: { en: 'How a concentration front travels', fr: "Comment avance un front de concentration", it: 'Come avanza un fronte di concentrazione' },
      body: {
        en: R`At time zero the inlet concentration jumps to $C_0$. The fluid carries the front forward while dispersion smears it. Molecular diffusion is slowed by the winding path (tortuosity $\tau=2$) and is tiny; almost all the spreading comes from fluid splitting and rejoining around the particles.`,
        fr: R`Au temps zéro, la concentration d'entrée passe à $C_0$. Le fluide emporte le front, tandis que la dispersion l'étale. La diffusion moléculaire est ralentie par le chemin sinueux (tortuosité $\tau=2$) et reste minuscule ; l'étalement vient presque entièrement du fluide qui se divise et se rejoint autour des particules.`,
        it: R`Al tempo zero la concentrazione in ingresso salta a $C_0$. Il fluido porta avanti il fronte, mentre la dispersione lo allarga. La diffusione molecolare è rallentata dal percorso tortuoso (tortuosità $\tau=2$) ed è minima; quasi tutto l'allargamento viene dal fluido che si divide e si ricongiunge attorno alle particelle.`,
      },
      eq: [
        R`\frac{\partial C}{\partial t}+v_i\frac{\partial C}{\partial z}=D_L\frac{\partial^2 C}{\partial z^2}`,
        R`D_{\mathit{eff}}=\frac{\varepsilon}{\tau}D_m\approx 3\cdot10^{-10}\,,\qquad D_L\approx 0.5\,v_i d_p+D_{\mathit{eff}}\approx 3.1\cdot10^{-5}\ \mathrm{m^2/s}`,
        R`\frac{C}{C_0}=\frac12\left[\operatorname{erfc}\!\left(\frac{z-v_it}{2\sqrt{D_Lt}}\right)+e^{\,v_iz/D_L}\operatorname{erfc}\!\left(\frac{z+v_it}{2\sqrt{D_Lt}}\right)\right]`,
      ],
      after: {
        en: R`This is the Ogata–Banks solution. The front sits at $z=v_i t$ and its width grows with $\sqrt{t}$. If the solid adsorbs the solute, $v_i$ is divided by the retardation factor $R_d\ge 1$ and the front lags behind the liquid.`,
        fr: R`C'est la solution d'Ogata–Banks. Le front se trouve en $z=v_i t$ et sa largeur croît comme $\sqrt{t}$. Si le solide adsorbe le soluté, $v_i$ est divisée par le facteur de retard $R_d\ge 1$ et le front prend du retard sur le liquide.`,
        it: R`È la soluzione di Ogata–Banks. Il fronte si trova in $z=v_i t$ e la sua larghezza cresce con $\sqrt{t}$. Se il solido adsorbe il soluto, $v_i$ va divisa per il fattore di ritardo $R_d\ge 1$ e il fronte resta indietro rispetto al liquido.`,
      },
    },
  ],

  /* ============================= SCAMBIATORE ============================= */
  'heat-exchanger': [
    {
      title: { en: 'The task', fr: 'Le cahier des charges', it: 'La consegna' },
      body: {
        en: R`Cool 160 t/h of oil from 116 to 66 °C with water that may warm from 30 to 50 °C. The tubes are carbon steel, 4.88 m long, 19.05 mm inside and 23.25 mm outside, on a square grid with pitch $p=1.25\,d_e$. Fouling adds a resistance $R_s=3.3\cdot10^{-4}$ m²K/W. The properties below are taken at the average temperature of each fluid.`,
        fr: R`Refroidir 160 t/h d'huile de 116 à 66 °C avec de l'eau qui peut passer de 30 à 50 °C. Les tubes sont en acier au carbone, longs de 4,88 m, de diamètre 19,05 mm intérieur et 23,25 mm extérieur, en maille carrée au pas $p=1{,}25\,d_e$. L'encrassement ajoute une résistance $R_s=3{,}3\cdot10^{-4}$ m²K/W. Les propriétés ci-dessous sont prises à la température moyenne de chaque fluide.`,
        it: R`Raffreddare 160 t/h di olio da 116 a 66 °C con acqua che può scaldarsi da 30 a 50 °C. I tubi sono in acciaio al carbonio, lunghi 4,88 m, con diametro interno 19,05 mm ed esterno 23,25 mm, su maglia quadrata con passo $p=1{,}25\,d_e$. Lo sporcamento aggiunge una resistenza $R_s=3{,}3\cdot10^{-4}$ m²K/W. Le proprietà qui sotto sono prese alla temperatura media di ciascun fluido.`,
      },
      table: {
        head: [{ en: 'Property', fr: 'Propriété', it: 'Proprietà' }, { en: 'Oil, 91 °C', fr: 'Huile, 91 °C', it: 'Olio, 91 °C' }, { en: 'Water, 40 °C', fr: 'Eau, 40 °C', it: 'Acqua, 40 °C' }],
        rows: [
          [{ en: 'Specific heat, kJ/kgK', fr: 'Chaleur massique, kJ/kgK', it: 'Calore specifico, kJ/kgK' }, '2.30', '4.19'],
          [{ en: 'Conductivity, W/mK', fr: 'Conductivité, W/mK', it: 'Conduttività, W/mK' }, '0.138', '0.64'],
          [{ en: 'Viscosity, cP', fr: 'Viscosité, cP', it: 'Viscosità, cP' }, '0.68', '0.72'],
          [{ en: 'Density, kg/m³', fr: 'Masse volumique, kg/m³', it: 'Densità, kg/m³' }, '800', '990'],
          [{ en: 'Pressure drop allowed, atm', fr: 'Perte de charge admise, atm', it: 'Perdita di carico ammessa, atm' }, '0.5', '0.7'],
        ],
      },
    },
    {
      title: { en: 'Why this type, and which fluid goes where', fr: 'Pourquoi ce type, et quel fluide où', it: 'Perché questo tipo, e dove va ciascun fluido' },
      body: {
        en: R`A flow this large calls for a shell-and-tube unit. In type AES, A is a front channel with a removable cover, E a shell crossed once, S a floating rear head that lets the bundle expand and be extracted. Water runs inside the tubes because it is the more corrosive fluid, and tubes are easy to clean and replace. The oil flows in the shell, where baffles keep it moving. Neither fluid changes phase.`,
        fr: R`Un tel débit appelle un échangeur à faisceau tubulaire. Dans le type AES, A est une boîte avant à couvercle démontable, E une calandre à une passe, S une tête arrière flottante qui laisse le faisceau se dilater et s'extraire. L'eau circule dans les tubes car elle est la plus corrosive, et les tubes se nettoient et se remplacent facilement. L'huile passe côté calandre, où les chicanes la maintiennent en mouvement. Aucun fluide ne change de phase.`,
        it: R`Una portata così grande richiede uno scambiatore a fascio tubiero. Nel tipo AES, A è un canale anteriore con copertura rimovibile, E un fasciame attraversato una sola volta, S una testa posteriore flottante che lascia dilatare ed estrarre il fascio. L'acqua scorre nei tubi perché è il fluido più corrosivo, e i tubi si puliscono e si sostituiscono facilmente. L'olio passa nel fasciame, dove i diaframmi lo tengono in movimento. Nessuno dei due cambia fase.`,
      },
    },
    {
      title: { en: 'Heat balance', fr: 'Bilan thermique', it: 'Bilancio termico' },
      body: {
        en: R`The oil side is fully specified, so it fixes the duty. The same heat goes into the water, and that gives the unknown water flow, about 220 t/h.`,
        fr: R`Le côté huile est entièrement défini : il fixe la charge thermique. La même chaleur passe dans l'eau, ce qui donne le débit d'eau inconnu, environ 220 t/h.`,
        it: R`Il lato olio è completamente definito, quindi fissa il carico termico. Lo stesso calore passa nell'acqua, e da qui si ricava la portata d'acqua incognita, circa 220 t/h.`,
      },
      eq: [
        R`q=W_e\,c_{p,e}\,(T_1-T_2)=44.4\cdot2300\cdot50=5.11\ \mathrm{MW}`,
        R`W_i=\frac{q}{c_{p,i}\,(t_2-t_1)}=\frac{5.11\cdot10^6}{4190\cdot20}=61\ \mathrm{kg/s}`,
      ],
    },
    {
      title: { en: 'Driving force', fr: 'Force motrice', it: 'Forza motrice' },
      body: {
        en: R`The temperature gap changes along the exchanger. In a slice of area $dS$ the heat is $dq=U\,\Delta T\,dS$. Since both temperatures vary linearly with the heat exchanged, $\Delta T$ does too, so $d(\Delta T)/dq$ is constant. Separating the variables and integrating between the two ends gives the logarithmic mean.`,
        fr: R`L'écart de température change le long de l'échangeur. Dans une tranche d'aire $dS$, la chaleur vaut $dq=U\,\Delta T\,dS$. Les deux températures variant linéairement avec la chaleur échangée, $\Delta T$ aussi : $d(\Delta T)/dq$ est constant. En séparant les variables et en intégrant entre les extrémités, on obtient la moyenne logarithmique.`,
        it: R`La differenza di temperatura cambia lungo lo scambiatore. In una fetta di area $dS$ il calore è $dq=U\,\Delta T\,dS$. Poiché entrambe le temperature variano linearmente con il calore scambiato, anche $\Delta T$ lo fa, quindi $d(\Delta T)/dq$ è costante. Separando le variabili e integrando tra le due estremità si ottiene la media logaritmica.`,
      },
      eq: [
        R`\frac{d(\Delta T)}{dq}=\frac{\Delta T_a-\Delta T_b}{q}\ \Rightarrow\ \int_{b}^{a}\frac{d(\Delta T)}{\Delta T}=\frac{U\,(\Delta T_a-\Delta T_b)}{q}\int_0^S dS`,
        R`\Delta T_{ml}=\frac{\Delta T_a-\Delta T_b}{\ln(\Delta T_a/\Delta T_b)}=\frac{66-36}{\ln(66/36)}=49.5\ \mathrm{K}`,
      ],
      after: {
        en: R`Here $\Delta T_a=T_1-t_2=66$ K and $\Delta T_b=T_2-t_1=36$ K, for ideal countercurrent flow.`,
        fr: R`Ici $\Delta T_a=T_1-t_2=66$ K et $\Delta T_b=T_2-t_1=36$ K, pour un contre-courant idéal.`,
        it: R`Qui $\Delta T_a=T_1-t_2=66$ K e $\Delta T_b=T_2-t_1=36$ K, per una controcorrente ideale.`,
      },
    },
    {
      title: { en: 'Correction for several passes', fr: 'Correction pour plusieurs passes', it: 'Correzione per più passaggi' },
      body: {
        en: R`When water goes back and forth, part of it runs in the same direction as the oil and the driving force drops. The factor $F_T$ measures how much, from the ratio of the two temperature changes $R$ and the effectiveness $S$. Below 0.8 the layout would waste area. Here it is comfortable.`,
        fr: R`Quand l'eau fait des allers-retours, une partie circule dans le même sens que l'huile et la force motrice baisse. Le facteur $F_T$ mesure cette baisse, à partir du rapport des variations de température $R$ et de l'efficacité $S$. En dessous de 0,8, la configuration gaspillerait de la surface. Ici, la marge est confortable.`,
        it: R`Quando l'acqua va avanti e indietro, una parte scorre nello stesso verso dell'olio e la forza motrice cala. Il fattore $F_T$ misura di quanto, a partire dal rapporto tra le variazioni di temperatura $R$ e dall'efficacia $S$. Sotto 0,8 la configurazione sprecherebbe superficie. Qui il valore è buono.`,
      },
      eq: [
        R`R=\frac{T_1-T_2}{t_2-t_1}=2.5\,,\qquad S=\frac{t_2-t_1}{T_1-t_1}=0.23`,
        R`F_T=\frac{\sqrt{R^2+1}\,\ln\dfrac{1-S}{1-RS}}{(R-1)\ln\dfrac{2-S\left(R+1-\sqrt{R^2+1}\right)}{2-S\left(R+1+\sqrt{R^2+1}\right)}}\approx 0.93`,
      ],
    },
    {
      title: { en: 'Area, tubes and passes', fr: 'Surface, tubes et passes', it: 'Superficie, tubi e passaggi' },
      body: {
        en: R`For water and a medium organic liquid, typical design coefficients lie between 420 and 700 W/m²K. I started from $U_D=600$. The area gives the number of tubes, and their number sets the water speed. It should be between 1.5 and 2 m/s: too slow and it fouls, too fast and it wastes pumping. One pass was far too slow, so I doubled the passes until the speed was right.`,
        fr: R`Pour de l'eau et un liquide organique moyen, les coefficients usuels se situent entre 420 et 700 W/m²K. Je suis partie de $U_D=600$. La surface donne le nombre de tubes, et ce nombre fixe la vitesse de l'eau. Elle doit être entre 1,5 et 2 m/s : trop lente, elle encrasse ; trop rapide, elle gaspille du pompage. Une passe était bien trop lente : j'ai doublé les passes jusqu'à la bonne vitesse.`,
        it: R`Per acqua e un liquido organico medio, i coefficienti di progetto tipici stanno tra 420 e 700 W/m²K. Sono partita da $U_D=600$. La superficie dà il numero di tubi, e questo fissa la velocità dell'acqua. Dovrebbe stare tra 1,5 e 2 m/s: troppo lenta sporca, troppo veloce spreca pompaggio. Con un passaggio era troppo lenta, quindi ho raddoppiato i passaggi fino alla velocità giusta.`,
      },
      eq: [
        R`S=\frac{q}{U_D\,F_T\,\Delta T_{ml}}\,,\qquad N_t=\frac{S}{\pi d_e l}\,,\qquad u_i=\frac{W_i}{\rho_i\,\frac{\pi}{4}d_i^2\,N_t/n_p}`,
      ],
      table: {
        head: [{ en: 'Shell / tube passes', fr: 'Passes calandre / tubes', it: 'Passaggi fasciame / tubi' }, { en: 'Tubes', fr: 'Tubes', it: 'Tubi' }, { en: 'Water speed, m/s', fr: "Vitesse de l'eau, m/s", it: "Velocità dell'acqua, m/s" }],
        rows: [['1 / 1', '483', '0.45'], ['1 / 2', '530', '0.82'], ['1 / 4', '530', '1.62']],
        mark: 2,
      },
      after: {
        en: R`The design keeps four passes and 530 tubes, an outer area of 189 m².`,
        fr: R`Le dimensionnement retient quatre passes et 530 tubes, soit une surface extérieure de 189 m².`,
        it: R`Il progetto adotta quattro passaggi e 530 tubi, cioè una superficie esterna di 189 m².`,
      },
    },
    {
      title: { en: 'Water side: heat and pressure', fr: 'Côté eau : chaleur et pression', it: 'Lato acqua: calore e pressione' },
      body: {
        en: R`The flow is turbulent, so the Dittus–Boelter type correlation applies. The result is referred to the outer surface with the ratio of the diameters. It is far above $U_D$, so water is not the bottleneck. The pressure drop adds friction along the four passes and about three velocity heads per pass for the turns and entrances.`,
        fr: R`L'écoulement est turbulent : la corrélation de type Dittus–Boelter s'applique. Le résultat est ramené à la surface extérieure par le rapport des diamètres. Il est très supérieur à $U_D$, l'eau n'est donc pas le facteur limitant. La perte de charge additionne le frottement sur les quatre passes et environ trois hauteurs cinétiques par passe pour les entrées et les retournements.`,
        it: R`Il moto è turbolento, quindi vale la correlazione di tipo Dittus–Boelter. Il risultato si riporta alla superficie esterna con il rapporto tra i diametri. È molto superiore a $U_D$, quindi l'acqua non è il collo di bottiglia. La perdita di carico somma l'attrito lungo i quattro passaggi e circa tre altezze cinetiche per passaggio, per ingressi e inversioni.`,
      },
      eq: [
        R`Re_i=\frac{\rho_iu_id_i}{\mu_i}=4.2\cdot10^4\,,\qquad Pr_i=\frac{c_{p,i}\mu_i}{k_i}=4.7`,
        R`Nu_i=0.023\,Re_i^{0.8}Pr_i^{1/3}\approx194\ \Rightarrow\ h_i=\frac{k_iNu_i}{d_i}\approx6500\,,\qquad h_{ie}=h_i\frac{d_i}{d_e}\approx5300\ \mathrm{W/m^2K}`,
        R`f=0.10\,Re_i^{-0.24}=0.0078`,
        R`\Delta P_i=4f\,\frac{n_p\,l}{d_i}\frac{\rho_iu_i^2}{2}+3\,n_p\frac{\rho_iu_i^2}{2}\approx0.41+0.16=0.57\ \mathrm{atm}<0.7`,
      ],
    },
    {
      title: { en: 'Shell diameter and baffles', fr: 'Diamètre de calandre et chicanes', it: 'Diametro del fasciame e diaframmi' },
      body: {
        en: R`The bundle diameter follows from an empirical law for a square grid with four passes. A floating head needs 69 mm of clearance, so the shell is 0.91 m wide. Baffles, cut at 25%, set the oil speed: the closer they are, the narrower the passage. For a target of 0.7 m/s the spacing $B$ comes from the free area between the tubes.`,
        fr: R`Le diamètre du faisceau suit une loi empirique pour une maille carrée à quatre passes. Une tête flottante demande 69 mm de jeu, la calandre mesure donc 0,91 m. Les chicanes, coupées à 25 %, fixent la vitesse de l'huile : plus elles sont proches, plus le passage est étroit. Pour viser 0,7 m/s, l'écartement $B$ découle de l'aire libre entre les tubes.`,
        it: R`Il diametro del fascio segue una legge empirica per maglia quadrata e quattro passaggi. Una testa flottante richiede 69 mm di gioco, quindi il fasciame è largo 0,91 m. I diaframmi, tagliati al 25%, fissano la velocità dell'olio: più sono vicini, più il passaggio è stretto. Per puntare a 0,7 m/s la distanza $B$ si ricava dall'area libera tra i tubi.`,
      },
      eq: [
        R`D_b=d_e\left(\frac{N_t}{0.158}\right)^{1/2.265}=0.84\ \mathrm{m}\,,\qquad D_f=D_b+0.069=0.91\ \mathrm{m}`,
        R`A_e=\frac{W_e}{\rho_e u_e}=0.079\ \mathrm{m^2}\,,\qquad B=\frac{p\,A_e}{(p-d_e)\,D_f}=0.44\ \mathrm{m}\,,\qquad N_b=\frac{l}{B}-1\approx10`,
      ],
      table: {
        head: [{ en: 'Baffles', fr: 'Chicanes', it: 'Diaframmi' }, { en: 'Oil speed, m/s', fr: "Vitesse de l'huile, m/s", it: "Velocità dell'olio, m/s" }, { en: 'Margin on U', fr: 'Marge sur U', it: 'Margine su U' }, { en: 'Oil pressure drop, atm', fr: "Perte de charge de l'huile, atm", it: "Perdita di carico dell'olio, atm" }],
        rows: [['8', '0.56', '0.3%', '0.13'], ['10', '0.69', '8%', '0.22']],
        mark: 1,
      },
      after: {
        en: R`This step was recalculated after the course report, which used a smaller shell diameter here and stopped at eight baffles. With the final diameter, eight would leave no margin.`,
        fr: R`Cette étape a été recalculée après le rapport de cours, qui utilisait ici un diamètre de calandre plus petit et s'arrêtait à huit chicanes. Avec le diamètre final, huit ne laisseraient aucune marge.`,
        it: R`Questo passaggio è stato ricalcolato dopo la relazione del corso, che qui usava un diametro del fasciame più piccolo e si fermava a otto diaframmi. Con il diametro finale, otto non lascerebbero margine.`,
      },
    },
    {
      title: { en: 'Oil side and wall temperature', fr: 'Côté huile et température de paroi', it: 'Lato olio e temperatura di parete' },
      body: {
        en: R`Outside the tubes there is no pipe diameter, so an equivalent one is built from the free area and the wetted perimeter. Near the cold wall the oil thickens, and this lowers the heat transfer. The correction needs the wall temperature $T_p$, which depends on the coefficient being calculated. The way out is to iterate. The wall temperature comes from equating the heat that reaches it from the oil with the heat that leaves it to the water.`,
        fr: R`À l'extérieur des tubes, il n'y a pas de diamètre de conduite : on construit un diamètre équivalent à partir de l'aire libre et du périmètre mouillé. Près de la paroi froide, l'huile s'épaissit et l'échange diminue. La correction exige la température de paroi $T_p$, qui dépend du coefficient cherché. La solution est d'itérer. La température de paroi s'obtient en égalant la chaleur reçue de l'huile et la chaleur cédée à l'eau.`,
        it: R`Fuori dai tubi non c'è un diametro di condotto, quindi se ne costruisce uno equivalente dall'area libera e dal perimetro bagnato. Vicino alla parete fredda l'olio diventa più viscoso e lo scambio peggiora. La correzione richiede la temperatura di parete $T_p$, che dipende dal coefficiente che si sta cercando. La via d'uscita è iterare. La temperatura di parete si ottiene uguagliando il calore che le arriva dall'olio e quello che cede all'acqua.`,
      },
      eq: [
        R`d_{eq}=d_e\left[1.273\left(\frac{p}{d_e}\right)^2-1\right]=23\ \mathrm{mm}\,,\qquad Re_e\approx1.9\cdot10^4\,,\qquad Pr_e=11.3`,
        R`Nu_e=0.36\,Re_e^{0.55}Pr_e^{1/3}\left(\frac{\mu}{\mu_p}\right)^{0.14}\,,\qquad \mu_p=0.03388\,e^{\,1092/T_p}\ \mathrm{cP}`,
        R`h_e\,(T_e-T_p)=h_{ie}\,(T_p-T_i)\ \Rightarrow\ T_p=\frac{h_eT_e+h_{ie}T_i}{h_e+h_{ie}}`,
      ],
      table: {
        head: [{ en: 'Round', fr: 'Tour', it: 'Giro' }, { en: 'h oil, W/m²K', fr: 'h huile, W/m²K', it: 'h olio, W/m²K' }, { en: 'Wall, °C', fr: 'Paroi, °C', it: 'Parete, °C' }, { en: 'Viscosity at wall, cP', fr: 'Viscosité à la paroi, cP', it: 'Viscosità alla parete, cP' }],
        rows: [['1', '1083', '48.59', '1.009'], ['2', '1025', '48.21', '1.013'], ['3', '1024', '48.20', '1.013']],
        mark: 2,
      },
    },
    {
      title: { en: 'Where the resistance is', fr: 'Où se trouve la résistance', it: "Dov'è la resistenza" },
      body: {
        en: R`Heat crosses four resistances in series. Their sum gives the real coefficient, about 8% above the assumed 600. That is a healthy margin: below zero the design would have to restart with a lower $U_D$, and above about 30% the unit would cool too much and miss the outlet temperatures.`,
        fr: R`La chaleur traverse quatre résistances en série. Leur somme donne le coefficient réel, environ 8 % au-dessus des 600 supposés. C'est une bonne marge : en dessous de zéro, il faudrait recommencer avec un $U_D$ plus faible ; au-delà d'environ 30 %, l'appareil refroidirait trop et manquerait les températures de sortie.`,
        it: R`Il calore attraversa quattro resistenze in serie. La loro somma dà il coefficiente reale, circa l'8% sopra i 600 ipotizzati. È un buon margine: sotto zero bisognerebbe ricominciare con un $U_D$ più basso, sopra circa il 30% l'apparecchio raffredderebbe troppo e mancherebbe le temperature di uscita.`,
      },
      eq: [R`\frac1U=\frac1{h_{ie}}+\frac{d_e}{2k_m}\ln\frac{d_e}{d_i}+\frac1{h_e}+R_s\ \Rightarrow\ U\approx650\ \mathrm{W/m^2K}`],
      bars: [
        { label: { en: 'Oil film', fr: "Film d'huile", it: "Film d'olio" }, value: 63 },
        { label: { en: 'Fouling', fr: 'Encrassement', it: 'Sporcamento' }, value: 21 },
        { label: { en: 'Water film', fr: "Film d'eau", it: "Film d'acqua" }, value: 12 },
        { label: { en: 'Tube wall', fr: 'Paroi du tube', it: 'Parete del tubo' }, value: 3 },
      ],
      after: {
        en: R`Almost two thirds of the resistance is in the oil. A faster water flow or a better steel would change little. Only the oil side is worth improving.`,
        fr: R`Près des deux tiers de la résistance se trouvent dans l'huile. Une eau plus rapide ou un meilleur acier changeraient peu. Seul le côté huile mérite d'être amélioré.`,
        it: R`Quasi due terzi della resistenza stanno nell'olio. Acqua più veloce o un acciaio migliore cambierebbero poco. Conviene migliorare solo il lato olio.`,
      },
    },
    {
      title: { en: 'Oil pressure drop and the trade-off', fr: "Perte de charge de l'huile et compromis", it: "Perdita di carico dell'olio e compromesso" },
      body: {
        en: R`The oil crosses the bundle once for each space between baffles, so its path grows with their number. The result is less than half of the 0.5 atm allowed. If it were too high, the answer would be fewer baffles: slower oil, a lower coefficient and, in the end, a lower design value to start again from.`,
        fr: R`L'huile traverse le faisceau une fois par espace entre chicanes : son parcours croît avec leur nombre. Le résultat est inférieur à la moitié des 0,5 atm admises. S'il était trop élevé, il faudrait moins de chicanes : huile plus lente, coefficient plus faible et, au final, une valeur de calcul plus basse pour recommencer.`,
        it: R`L'olio attraversa il fascio una volta per ogni spazio tra i diaframmi, quindi il suo percorso cresce con il loro numero. Il risultato è meno della metà dei 0,5 atm ammessi. Se fosse troppo alto servirebbero meno diaframmi: olio più lento, coefficiente più basso e, alla fine, un valore di progetto minore da cui ripartire.`,
      },
      eq: [
        R`f=0.44\,Re_e^{-0.19}\approx0.068`,
        R`\Delta P_e=4f\,\frac{(N_b+1)\,D_f}{d_{eq}}\,\frac{\rho_eu_e^2}{2}\approx0.22\ \mathrm{atm}<0.5`,
      ],
    },
  ],

  /* ============================= GIUNTI CFRP ============================= */
  'cfrp-joints': [
    {
      title: { en: 'The idea to test', fr: "L'idée à tester", it: "L'idea da verificare" },
      body: {
        en: R`An adhesive holds partly because it locks into the roughness of the surface. A diluted acid removes a few micrometres of resin and exposes the carbon fibres, so the adhesive should find more to grip. Sanding does something similar mechanically, and was used as the reference.`,
        fr: R`Un adhésif tient en partie parce qu'il s'ancre dans la rugosité de la surface. Un acide dilué enlève quelques micromètres de résine et met à nu les fibres de carbone : l'adhésif devrait mieux accrocher. Le ponçage produit un effet similaire par voie mécanique et a servi de référence.`,
        it: R`Un adesivo tiene anche perché si aggancia alla rugosità della superficie. Un acido diluito toglie qualche micrometro di resina ed espone le fibre di carbonio, quindi l'adesivo dovrebbe trovare più presa. La carta vetrata fa qualcosa di simile per via meccanica ed è stata usata come riferimento.`,
      },
    },
    {
      title: { en: 'Preparing the surface', fr: 'Préparation de la surface', it: 'Preparazione della superficie' },
      body: {
        en: R`The plates are woven carbon fibre in epoxy resin. They were cleaned with acetone, washed for 10 minutes in an ultrasonic bath at 40 °C and dried for an hour at 80 °C. Teflon tape marked the area to treat, and the acid was brushed on for five minutes before a second wash and drying. Concentrations from 20% to 97% and temperatures from 20 to 80 °C were tried on a first plate. The final comparison used 60% acid at 60 °C.`,
        fr: R`Les plaques sont en fibre de carbone tissée dans une résine époxy. Elles ont été nettoyées à l'acétone, lavées 10 minutes dans un bain à ultrasons à 40 °C et séchées une heure à 80 °C. Un ruban de téflon délimitait la zone à traiter, et l'acide a été appliqué au pinceau pendant cinq minutes, avant un second lavage et séchage. Des concentrations de 20 % à 97 % et des températures de 20 à 80 °C ont été essayées sur une première plaque. La comparaison finale a utilisé de l'acide à 60 % et 60 °C.`,
        it: R`Le lastre sono in fibra di carbonio intrecciata in resina epossidica. Sono state pulite con acetone, lavate per 10 minuti in bagno a ultrasuoni a 40 °C e asciugate per un'ora a 80 °C. Un nastro di teflon delimitava la zona da trattare, e l'acido è stato steso a pennello per cinque minuti, prima di un secondo lavaggio e asciugatura. Su una prima lastra sono state provate concentrazioni dal 20% al 97% e temperature da 20 a 80 °C. Il confronto finale ha usato acido al 60% a 60 °C.`,
      },
    },
    {
      title: { en: 'Controlling the thickness', fr: "Maîtrise de l'épaisseur", it: 'Controllo dello spessore' },
      body: {
        en: R`Adhesive thickness changes the strength on its own, so it had to stay constant or it would hide the effect of the acid. Calibrated spheres in the adhesive and clamping between flat beams kept it even. I measured every plate: one batch varied by ±0.18 mm, almost as much as the 0.25 mm target thickness, and was discarded. The other varied by only ±0.02 mm. Six micrographs per specimen at 100× confirmed bond lines between 0.13 and 0.17 mm.`,
        fr: R`L'épaisseur d'adhésif modifie à elle seule la résistance : elle devait rester constante, sinon elle aurait masqué l'effet de l'acide. Des billes calibrées dans l'adhésif et un serrage entre poutres planes l'ont régularisée. J'ai mesuré chaque plaque : un lot variait de ±0,18 mm, presque autant que l'épaisseur visée de 0,25 mm, et a été écarté. L'autre ne variait que de ±0,02 mm. Six micrographies par éprouvette à 100× ont confirmé des joints entre 0,13 et 0,17 mm.`,
        it: R`Lo spessore dell'adesivo cambia da solo la resistenza, quindi doveva restare costante, altrimenti avrebbe nascosto l'effetto dell'acido. Sferette calibrate nell'adesivo e il serraggio tra travi piane lo hanno reso uniforme. Ho misurato ogni lastra: un lotto variava di ±0,18 mm, quasi quanto lo spessore voluto di 0,25 mm, ed è stato scartato. L'altro variava solo di ±0,02 mm. Sei micrografie per provino a 100× hanno confermato spessori tra 0,13 e 0,17 mm.`,
      },
    },
    {
      title: { en: 'What the tests measure', fr: 'Ce que mesurent les essais', it: 'Cosa misurano le prove' },
      body: {
        en: R`The specimens were 20 mm wide with a 25 mm overlap. The machine records force and elongation. Shear stress is the force divided by the bonded area $A$, strain is the elongation divided by the initial length. The tensile test pulls until failure, the fatigue test repeats a load and counts the cycles $N$.`,
        fr: R`Les éprouvettes faisaient 20 mm de large avec un recouvrement de 25 mm. La machine enregistre la force et l'allongement. La contrainte de cisaillement est la force divisée par l'aire collée $A$, la déformation est l'allongement divisé par la longueur initiale. L'essai de traction tire jusqu'à la rupture, l'essai de fatigue répète une charge et compte les cycles $N$.`,
        it: R`I provini erano larghi 20 mm, con una sovrapposizione di 25 mm. La macchina registra forza e allungamento. La tensione di taglio è la forza divisa per l'area incollata $A$, la deformazione è l'allungamento diviso per la lunghezza iniziale. La prova a trazione tira fino a rottura, quella a fatica ripete un carico e conta i cicli $N$.`,
      },
      eq: [R`\tau=\frac{F}{A}\,,\qquad A=20\cdot25=500\ \mathrm{mm^2}\,,\qquad \varepsilon=\frac{\Delta l}{l_0}`],
    },
    {
      title: { en: 'Why the ends of the joint matter', fr: 'Pourquoi les extrémités comptent', it: 'Perché contano le estremità del giunto' },
      body: {
        en: R`$F/A$ is only an average. The laminates stretch under load, so the adhesive is sheared more at the ends of the overlap. The classic Volkersen model, used in the interactive chart below, shows it: equilibrium of one laminate and elastic shear of the adhesive combine into one equation, whose solution peaks at both ends. This is a textbook addition, not part of the tests.`,
        fr: R`$F/A$ n'est qu'une moyenne. Les stratifiés s'allongent sous la charge, et l'adhésif est plus cisaillé aux extrémités du recouvrement. Le modèle classique de Volkersen, utilisé dans le graphique interactif ci-dessous, le montre : l'équilibre d'un stratifié et le cisaillement élastique de l'adhésif se combinent en une équation dont la solution culmine aux deux bouts. C'est un complément de cours, pas une partie des essais.`,
        it: R`$F/A$ è solo una media. I laminati si allungano sotto carico, quindi l'adesivo lavora di più alle estremità della sovrapposizione. Lo mostra il modello classico di Volkersen, usato nel grafico interattivo qui sotto: l'equilibrio di un laminato e il taglio elastico dell'adesivo si combinano in un'equazione la cui soluzione ha i picchi alle due estremità. È un'aggiunta da manuale, non fa parte delle prove.`,
      },
      eq: [
        R`\frac{d\sigma_1}{dx}=-\frac{\tau}{t}\,,\quad \tau=\frac{G}{t_a}(u_2-u_1)\ \Rightarrow\ \frac{d^2\tau}{dx^2}=\omega^2\tau\,,\quad \omega^2=\frac{2G}{E\,t\,t_a}`,
        R`\frac{\tau(x)}{\tau_{av}}=\frac{\omega L}{2}\,\frac{\cosh(\omega x)}{\sinh(\omega L/2)}`,
      ],
    },
    {
      title: { en: 'Reading the fractures', fr: 'Lecture des ruptures', it: 'Leggere le fratture' },
      body: {
        en: R`The broken surfaces explain the numbers. In the tensile test adhesive remained on both sides: a cohesive failure, inside the glue. The interface never reached its limit, so improving the surface could not help. In fatigue the failure was partly at the interface, and there the acid made a small difference: about 17% more cycles, on few specimens, below the 20% needed to justify the process.`,
        fr: R`Les surfaces rompues expliquent les chiffres. En traction, l'adhésif est resté des deux côtés : une rupture cohésive, dans la colle. L'interface n'a jamais atteint sa limite, améliorer la surface ne pouvait donc pas aider. En fatigue, la rupture était en partie à l'interface, et l'acide y a fait une petite différence : environ 17 % de cycles en plus, sur peu d'éprouvettes, sous les 20 % nécessaires pour justifier le procédé.`,
        it: R`Le superfici rotte spiegano i numeri. Nella prova a trazione l'adesivo è rimasto su entrambi i lati: una frattura coesiva, dentro la colla. L'interfaccia non ha mai raggiunto il suo limite, quindi migliorare la superficie non poteva aiutare. A fatica la rottura era in parte all'interfaccia, e lì l'acido ha fatto una piccola differenza: circa il 17% di cicli in più, su pochi provini, sotto il 20% necessario per giustificare il processo.`,
      },
      eq: [R`\frac{N_{acid}-N_{sand}}{N_{sand}}=\frac{3.5\cdot10^4-3.0\cdot10^4}{3.0\cdot10^4}\approx17\,\%`],
    },
  ],

  /* ============================= MATERIALI, ACQUA DI MARE ============================= */
  'seawater-materials': [
    {
      title: { en: 'Turning the problem into requirements', fr: 'Traduire le problème en exigences', it: 'Tradurre il problema in requisiti' },
      body: {
        en: R`The reference case is an underwater data centre at about 30 m depth. Seawater reaches one side of the plates at about 3 bar, the water–glycol mixture on the other side is close to atmospheric pressure. The plates must hold that difference, resist salt and pass as much heat as possible.`,
        fr: R`Le cas de référence est un centre de données sous-marin à environ 30 m de profondeur. L'eau de mer arrive d'un côté des plaques à environ 3 bar, le mélange eau–glycol de l'autre côté est proche de la pression atmosphérique. Les plaques doivent tenir cet écart, résister au sel et laisser passer le plus de chaleur possible.`,
        it: R`Il caso di riferimento è un data center subacqueo a circa 30 m di profondità. L'acqua di mare arriva da un lato delle piastre a circa 3 bar, la miscela acqua–glicole sull'altro lato è vicina alla pressione atmosferica. Le piastre devono reggere quella differenza, resistere al sale e far passare più calore possibile.`,
      },
      table: {
        head: [{ en: 'Role', fr: 'Rôle', it: 'Ruolo' }, { en: 'In this project', fr: 'Dans ce projet', it: 'In questo progetto' }],
        rows: [
          [{ en: 'Function', fr: 'Fonction', it: 'Funzione' }, { en: 'Cool underwater servers', fr: 'Refroidir des serveurs sous-marins', it: 'Raffreddare server subacquei' }],
          [{ en: 'Constraints', fr: 'Contraintes', it: 'Vincoli' }, { en: '3 bar, corrosion, cost, stamping', fr: '3 bar, corrosion, coût, emboutissage', it: '3 bar, corrosione, costo, stampaggio' }],
          [{ en: 'Objective', fr: 'Objectif', it: 'Obiettivo' }, { en: 'Most heat per area and per mass', fr: 'Le plus de chaleur par surface et par masse', it: 'Più calore per area e per massa' }],
          [{ en: 'Free variables', fr: 'Variables libres', it: 'Variabili libere' }, { en: 'Plate thickness, material', fr: 'Épaisseur de la plaque, matériau', it: 'Spessore della piastra, materiale' }],
        ],
      },
    },
    {
      title: { en: 'How thin can the plate be?', fr: 'Quelle épaisseur minimale ?', it: 'Quanto può essere sottile la piastra?' },
      body: {
        en: R`Fourier's law asks for a thin plate. Pressure sets the limit: it bends the plate between its supports, a distance $b$ apart, and the stress grows as the plate gets thinner. The coefficient $\beta$ depends on the shape and on how the edges are held. The thinnest safe plate is the one whose stress just reaches the yield strength $\sigma_y$.`,
        fr: R`La loi de Fourier demande une plaque mince. La pression fixe la limite : elle fléchit la plaque entre ses appuis, distants de $b$, et la contrainte augmente quand l'épaisseur diminue. Le coefficient $\beta$ dépend de la forme et de la fixation des bords. La plaque sûre la plus mince est celle dont la contrainte atteint tout juste la limite élastique $\sigma_y$.`,
        it: R`La legge di Fourier vuole una piastra sottile. A fissare il limite è la pressione: flette la piastra tra i supporti, distanti $b$, e lo sforzo cresce quando lo spessore cala. Il coefficiente $\beta$ dipende dalla forma e da come sono vincolati i bordi. La piastra sicura più sottile è quella in cui lo sforzo raggiunge appena il limite elastico $\sigma_y$.`,
      },
      eq: [
        R`Q=\lambda A\,\frac{\Delta T}{t}\,,\qquad \sigma_{max}=\beta\,\Delta p\,\frac{b^2}{t^2}\le\sigma_y\ \Rightarrow\ t=b\sqrt{\frac{\beta\,\Delta p}{\sigma_y}}`,
      ],
    },
    {
      title: { en: 'Index for a compact exchanger', fr: 'Indice pour un échangeur compact', it: 'Indice per uno scambiatore compatto' },
      body: {
        en: R`Putting that thickness into Fourier's law eliminates the free variable. What remains splits into two groups: the first contains only design data, the second only material properties. To maximise heat per unit area it is enough to maximise the second.`,
        fr: R`En introduisant cette épaisseur dans la loi de Fourier, on élimine la variable libre. Ce qui reste se sépare en deux groupes : le premier ne contient que des données de conception, le second que des propriétés du matériau. Pour maximiser la chaleur par unité de surface, il suffit de maximiser le second.`,
        it: R`Mettendo quello spessore nella legge di Fourier si elimina la variabile libera. Ciò che resta si divide in due gruppi: il primo contiene solo dati di progetto, il secondo solo proprietà del materiale. Per massimizzare il calore per unità di area basta massimizzare il secondo.`,
      },
      eq: [R`\frac{Q}{A}=\left[\frac{\Delta T}{b\sqrt{\beta\,\Delta p}}\right]\cdot\lambda\sqrt{\sigma_y}\ \Rightarrow\ M_1=\lambda\sqrt{\sigma_y}`],
    },
    {
      title: { en: 'Index for a light exchanger', fr: 'Indice pour un échangeur léger', it: 'Indice per uno scambiatore leggero' },
      body: {
        en: R`The mass is $m=A\,t\,\rho$. Dividing the heat by the mass brings in a second factor $t$, so strength now counts in full instead of under a square root, and density appears at the bottom.`,
        fr: R`La masse vaut $m=A\,t\,\rho$. Diviser la chaleur par la masse introduit un second facteur $t$ : la résistance compte alors entièrement, et non plus sous une racine carrée, et la densité apparaît au dénominateur.`,
        it: R`La massa è $m=A\,t\,\rho$. Dividere il calore per la massa introduce un secondo fattore $t$, quindi la resistenza conta per intero e non più sotto radice, e la densità compare al denominatore.`,
      },
      eq: [R`\frac{Q}{m}=\frac{\lambda\,\Delta T}{\rho\,t^2}=\left[\frac{\Delta T}{\beta\,\Delta p\,b^2}\right]\cdot\frac{\lambda\,\sigma_y}{\rho}\ \Rightarrow\ M_2=\frac{\lambda\,\sigma_y}{\rho}`],
    },
    {
      title: { en: 'Reading the charts', fr: 'Lire les diagrammes', it: 'Leggere le mappe' },
      body: {
        en: R`On logarithmic axes, materials with the same index lie on a straight line. Taking the logarithm gives its slope: $-1/2$ for $M_1$ and $+1$ for $M_2$. Moving the line up keeps only the better materials, the coloured ones in the charts.`,
        fr: R`Sur des axes logarithmiques, les matériaux de même indice se trouvent sur une droite. Le logarithme donne sa pente : $-1/2$ pour $M_1$ et $+1$ pour $M_2$. En déplaçant la droite vers le haut, on ne garde que les meilleurs matériaux, en couleur sur les diagrammes.`,
        it: R`Su assi logaritmici, i materiali con lo stesso indice stanno su una retta. Il logaritmo ne dà la pendenza: $-1/2$ per $M_1$ e $+1$ per $M_2$. Spostando la retta verso l'alto restano solo i materiali migliori, quelli colorati nelle mappe.`,
      },
      eq: [
        R`\log\lambda=-\tfrac12\log\sigma_y+\log M_1\,,\qquad \log(\lambda\sigma_y)=\log\rho+\log M_2`,
      ],
    },
    {
      title: { en: 'Filtering by reality', fr: 'Filtrer par la réalité', it: 'Filtrare con la realtà' },
      body: {
        en: R`The indices say nothing about salt, presses or budgets, so four filters follow. Durability in seawater had to be excellent. Zinc was limited to 3%, because in chlorides it dissolves out of the alloy, and carbon to 0.1%, because it ties up the chromium that protects stainless steel. The plates are stamped from thin sheet, so the metal must deform cold without cracking. The target cost was at most 15 €/kg.`,
        fr: R`Les indices ne disent rien du sel, des presses ni des budgets : quatre filtres suivent. La tenue à l'eau de mer devait être excellente. Le zinc a été limité à 3 %, car dans les chlorures il se dissout hors de l'alliage, et le carbone à 0,1 %, car il fixe le chrome qui protège l'acier inoxydable. Les plaques sont embouties dans une tôle mince : le métal doit se déformer à froid sans se fissurer. Le coût visé était d'au plus 15 €/kg.`,
        it: R`Gli indici non dicono nulla di sale, presse o budget, quindi seguono quattro filtri. La durabilità in acqua di mare doveva essere eccellente. Lo zinco è stato limitato al 3%, perché nei cloruri si dissolve dalla lega, e il carbonio allo 0,1%, perché lega il cromo che protegge l'acciaio inossidabile. Le piastre si stampano da lamiera sottile, quindi il metallo deve deformarsi a freddo senza rompersi. Il costo obiettivo era al massimo 15 €/kg.`,
      },
    },
    {
      title: { en: 'The candidates compared', fr: 'Comparaison des candidats', it: 'I candidati a confronto' },
      body: {
        en: R`Calculating the indices for the shortlist shows the real trade-off. The copper alloy conducts best, but its resistance to seawater is limited. Duplex steel is the cheapest and can still pit. Inconel resists everything and costs more than twice the target. Titanium does not win on compactness: it wins because its natural oxide layer makes it practically immune to chlorides.`,
        fr: R`Le calcul des indices pour la présélection montre le vrai compromis. L'alliage de cuivre conduit le mieux, mais sa tenue à l'eau de mer est limitée. L'acier duplex est le moins cher et peut encore se piquer. L'Inconel résiste à tout et coûte plus du double de l'objectif. Le titane ne gagne pas sur la compacité : il gagne parce que sa couche d'oxyde naturelle le rend pratiquement immunisé contre les chlorures.`,
        it: R`Calcolare gli indici per i finalisti mostra il vero compromesso. La lega di rame conduce meglio, ma la sua resistenza all'acqua di mare è limitata. L'acciaio duplex è il più economico e può ancora vaiolarsi. L'Inconel resiste a tutto e costa più del doppio dell'obiettivo. Il titanio non vince per compattezza: vince perché il suo strato di ossido naturale lo rende praticamente immune ai cloruri.`,
      },
      table: {
        head: [{ en: 'Material', fr: 'Matériau', it: 'Materiale' }, { en: 'λ, W/mK' }, { en: 'σy, MPa' }, { en: '€/kg' }, { en: 'M₁, 10⁵' }, { en: 'M₂, 10⁶' }],
        rows: [
          ['Cu-Ni-Si C64700', '83.5', '120', '8.3', '9.2', '1.1'],
          ['Duplex AISI 329', '15.2', '450', '4.7', '3.2', '0.9'],
          ['Inconel 706', '12.5', '780', '34.1', '3.5', '1.2'],
          [{ en: 'Titanium Grade 2', fr: 'Titane Grade 2', it: 'Titanio Grado 2' }, '19.1', '345', '13.5', '3.6', '1.5'],
        ],
        mark: 3,
      },
    },
    {
      title: { en: 'Relaxing one requirement', fr: 'Assouplir une exigence', it: 'Allentare un requisito' },
      body: {
        en: R`Lowering the corrosion filter from excellent to acceptable lets aluminium in. Pure aluminium is too soft, copper alloys (2000 series) corrode, the 3000 series is too weak, the 6000 series is sensitive to chlorides. The magnesium alloy 5083, used in shipbuilding, is the one left. Both indices jump and the price drops, but it needs sacrificial anodes or hard anodising.`,
        fr: R`Passer le filtre corrosion d'excellent à acceptable fait entrer l'aluminium. L'aluminium pur est trop mou, les alliages au cuivre (série 2000) se corrodent, la série 3000 est trop faible, la série 6000 est sensible aux chlorures. Il reste l'alliage au magnésium 5083, utilisé en construction navale. Les deux indices bondissent et le prix baisse, mais il exige des anodes sacrificielles ou une anodisation dure.`,
        it: R`Abbassando il filtro sulla corrosione da eccellente ad accettabile entra in gioco l'alluminio. Quello puro è troppo tenero, le leghe con rame (serie 2000) si corrodono, la serie 3000 è troppo debole, la serie 6000 è sensibile ai cloruri. Resta la lega al magnesio 5083, usata nella cantieristica navale. Entrambi gli indici salgono molto e il prezzo scende, ma servono anodi sacrificali o anodizzazione dura.`,
      },
      table: {
        head: [{ en: 'Property', fr: 'Propriété', it: 'Proprietà' }, { en: 'Titanium Grade 2', fr: 'Titane Grade 2', it: 'Titanio Grado 2' }, { en: 'Aluminium 5083', it: 'Alluminio 5083' }],
        rows: [
          [{ en: 'Density, kg/m³', fr: 'Masse volumique, kg/m³', it: 'Densità, kg/m³' }, '4510', '2660'],
          [{ en: 'Yield strength, MPa', fr: 'Limite élastique, MPa', it: 'Limite elastico, MPa' }, '345', '215'],
          [{ en: 'Conductivity, W/mK', fr: 'Conductivité, W/mK', it: 'Conducibilità, W/mK' }, '19.1', '120'],
          ['M₁, 10⁵', '3.55', '17.6'],
          ['M₂, 10⁶', '1.46', '9.70'],
        ],
      },
    },
  ],

  /* ============================= AMMONIACA ============================= */
  ammonia: [
    {
      title: { en: 'The whole route', fr: 'Le parcours complet', it: 'Il percorso completo' },
      body: {
        en: R`Every block prepares the gas for the next one. The temperatures are typical values for a plant fed with natural gas, those of the methanator come from my study.`,
        fr: R`Chaque bloc prépare le gaz pour le suivant. Les températures sont des valeurs typiques d'une usine alimentée au gaz naturel, celles du méthaneur viennent de mon étude.`,
        it: R`Ogni blocco prepara il gas per quello successivo. Le temperature sono valori tipici di un impianto alimentato a gas naturale, quelle del metanatore vengono dal mio studio.`,
      },
      table: {
        head: [{ en: 'Step', fr: 'Étape', it: 'Passaggio' }, { en: 'Temperature', fr: 'Température', it: 'Temperatura' }, { en: 'Catalyst or solvent', fr: 'Catalyseur ou solvant', it: 'Catalizzatore o solvente' }],
        rows: [
          [{ en: 'Desulphurisation', fr: 'Désulfuration', it: 'Desolforazione' }, '350–400 °C', 'Co-Mo, ZnO'],
          [{ en: 'Primary reforming', fr: 'Reformage primaire', it: 'Reforming primario' }, '780–830 °C', 'Ni'],
          [{ en: 'Secondary reforming', fr: 'Reformage secondaire', it: 'Reforming secondario' }, '≈ 1000 °C', 'Ni'],
          [{ en: 'High-temperature shift', fr: 'Conversion haute température', it: 'Shift ad alta temperatura' }, '≈ 400 °C', 'Fe-Cr'],
          [{ en: 'Low-temperature shift', fr: 'Conversion basse température', it: 'Shift a bassa temperatura' }, '200–220 °C', 'Cu-Zn'],
          [{ en: 'CO₂ removal', fr: 'Élimination du CO₂', it: 'Rimozione della CO₂' }, { en: 'low', fr: 'basse', it: 'bassa' }, { en: 'amines', fr: 'amines', it: 'ammine' }],
          [{ en: 'Methanation', fr: 'Méthanation', it: 'Metanazione' }, '300–330 °C', 'Ni'],
          [{ en: 'Synthesis', fr: 'Synthèse', it: 'Sintesi' }, '350–550 °C', 'Fe'],
        ],
        mark: 6,
      },
    },
    {
      title: { en: 'Removing sulphur', fr: 'Éliminer le soufre', it: 'Togliere lo zolfo' },
      body: {
        en: R`Sulphur poisons the nickel of the reformer, so it goes first. A little hydrogen converts the organic sulphur compounds into $\mathrm{H_2S}$, which zinc oxide then captures. Less than 0.1 ppm is left.`,
        fr: R`Le soufre empoisonne le nickel du reformeur : il est donc éliminé en premier. Un peu d'hydrogène transforme les composés soufrés organiques en $\mathrm{H_2S}$, que l'oxyde de zinc capte ensuite. Il en reste moins de 0,1 ppm.`,
        it: R`Lo zolfo avvelena il nichel del reformer, quindi si toglie per primo. Un po' di idrogeno trasforma i composti organici dello zolfo in $\mathrm{H_2S}$, che poi viene catturato dall'ossido di zinco. Ne restano meno di 0,1 ppm.`,
      },
      eq: [R`\mathrm{R{-}SH+H_2\rightarrow RH+H_2S}\,,\qquad \mathrm{H_2S+ZnO\rightarrow ZnS+H_2O}`],
    },
    {
      title: { en: 'Making hydrogen, then adding nitrogen', fr: "Produire l'hydrogène, puis ajouter l'azote", it: "Produrre l'idrogeno, poi aggiungere l'azoto" },
      body: {
        en: R`In the primary reformer methane reacts with steam inside tubes heated from outside. The reaction absorbs heat and makes more molecules, so it wants high temperature and would prefer low pressure. In the secondary reformer air is blown in: its oxygen burns part of the gas and brings it to about 1000 °C, and its nitrogen is exactly what the synthesis needs. Only 0.2–0.3% of methane is left.`,
        fr: R`Dans le reformeur primaire, le méthane réagit avec la vapeur dans des tubes chauffés de l'extérieur. La réaction absorbe de la chaleur et crée plus de molécules : elle demande une température élevée et préférerait une basse pression. Dans le reformeur secondaire, on injecte de l'air : son oxygène brûle une partie du gaz et le porte à environ 1000 °C, et son azote est exactement ce qu'il faut à la synthèse. Il ne reste que 0,2–0,3 % de méthane.`,
        it: R`Nel reformer primario il metano reagisce con il vapore dentro tubi scaldati dall'esterno. La reazione assorbe calore e crea più molecole, quindi vuole alta temperatura e preferirebbe bassa pressione. Nel reformer secondario si soffia aria: il suo ossigeno brucia parte del gas e lo porta a circa 1000 °C, e il suo azoto è proprio quello che serve alla sintesi. Resta solo lo 0,2–0,3% di metano.`,
      },
      eq: [R`\mathrm{CH_4+H_2O\rightleftharpoons CO+3H_2}\qquad \Delta H^\circ=+206\ \mathrm{kJ/mol}`],
    },
    {
      title: { en: 'Shift: carbon monoxide becomes hydrogen', fr: "Conversion : le CO devient de l'hydrogène", it: 'Shift: il monossido diventa idrogeno' },
      body: {
        en: R`The gas holds 12–15% of CO. With steam it gives more hydrogen. The reaction releases heat, so equilibrium favours low temperature while speed favours high temperature. The answer is two reactors: a hot one that does most of the work quickly, down to about 3%, and a colder one that finishes, down to 0.2–0.4%.`,
        fr: R`Le gaz contient 12–15 % de CO. Avec la vapeur, il donne encore de l'hydrogène. La réaction dégage de la chaleur : l'équilibre préfère le froid, la vitesse préfère le chaud. La réponse tient en deux réacteurs : un chaud qui fait vite l'essentiel, jusqu'à environ 3 %, et un plus froid qui termine, jusqu'à 0,2–0,4 %.`,
        it: R`Il gas contiene il 12–15% di CO. Con il vapore dà altro idrogeno. La reazione libera calore, quindi l'equilibrio preferisce il freddo e la velocità preferisce il caldo. La risposta sono due reattori: uno caldo che fa in fretta gran parte del lavoro, fino a circa il 3%, e uno più freddo che completa, fino allo 0,2–0,4%.`,
      },
      eq: [R`\mathrm{CO+H_2O\rightleftharpoons CO_2+H_2}\qquad \Delta H^\circ=-41\ \mathrm{kJ/mol}`],
    },
    {
      title: { en: 'Washing out carbon dioxide', fr: 'Laver le dioxyde de carbone', it: "Lavare via l'anidride carbonica" },
      body: {
        en: R`The gas rises through a column and meets a solvent, usually an amine solution, which absorbs the $\mathrm{CO_2}$. The solvent is then heated, releases it and goes back to work. Between 100 and 1000 ppm remain in the gas. That is little, but still too much for the iron catalyst of the synthesis, which oxygen compounds poison.`,
        fr: R`Le gaz monte dans une colonne et rencontre un solvant, en général une solution d'amines, qui absorbe le $\mathrm{CO_2}$. Le solvant est ensuite chauffé, le libère et retourne au travail. Il reste entre 100 et 1000 ppm dans le gaz. C'est peu, mais encore trop pour le catalyseur au fer de la synthèse, que les composés oxygénés empoisonnent.`,
        it: R`Il gas sale in una colonna e incontra un solvente, di solito una soluzione di ammine, che assorbe la $\mathrm{CO_2}$. Il solvente viene poi scaldato, la rilascia e torna al lavoro. Nel gas restano tra 100 e 1000 ppm. È poco, ma ancora troppo per il catalizzatore di ferro della sintesi, che viene avvelenato dai composti ossigenati.`,
      },
    },
    {
      title: { en: 'The methanator', fr: 'Le méthaneur', it: 'Il metanatore' },
      body: {
        en: R`The gas from the $\mathrm{CO_2}$ removal is cold and under pressure. It is warmed by the gas leaving the reactor, checked by the analyser, then heated to 300 °C and sent through a nickel bed at 30 bar. On the way out it gives back its heat and is cooled further, the water condenses in a separator, and a compressor sends the gas to the synthesis loop. The last carbon oxides become methane, which does not harm the iron catalyst. The price is some hydrogen: three molecules for each $\mathrm{CO}$, four for each $\mathrm{CO_2}$.`,
        fr: R`Le gaz issu de l'élimination du $\mathrm{CO_2}$ est froid et sous pression. Il est réchauffé par le gaz qui sort du réacteur, contrôlé par l'analyseur, puis porté à 300 °C et envoyé dans un lit de nickel à 30 bar. À la sortie, il cède sa chaleur et est encore refroidi, l'eau se condense dans un séparateur, et un compresseur envoie le gaz vers la boucle de synthèse. Les derniers oxydes de carbone deviennent du méthane, sans danger pour le catalyseur au fer. Le prix à payer est un peu d'hydrogène : trois molécules par $\mathrm{CO}$, quatre par $\mathrm{CO_2}$.`,
        it: R`Il gas che esce dalla rimozione della $\mathrm{CO_2}$ è freddo e in pressione. Viene riscaldato dal gas che esce dal reattore, controllato dall'analizzatore, poi portato a 300 °C e fatto passare in un letto di nichel a 30 bar. All'uscita cede il suo calore e viene raffreddato ancora, l'acqua condensa in un separatore e un compressore manda il gas al loop di sintesi. Gli ultimi ossidi di carbonio diventano metano, che non danneggia il catalizzatore di ferro. Il prezzo è un po' di idrogeno: tre molecole per ogni $\mathrm{CO}$, quattro per ogni $\mathrm{CO_2}$.`,
      },
      eq: [
        R`\mathrm{CO+3H_2\rightarrow CH_4+H_2O}\qquad \Delta H^\circ=-206\ \mathrm{kJ/mol}`,
        R`\mathrm{CO_2+4H_2\rightarrow CH_4+2H_2O}\qquad \Delta H^\circ=-165\ \mathrm{kJ/mol}`,
      ],
    },
    {
      title: { en: 'Kinetics: why nickel, and why 300 °C', fr: 'Cinétique : pourquoi le nickel et pourquoi 300 °C', it: 'Cinetica: perché il nichel e perché 300 °C' },
      body: {
        en: R`A nickel catalyst lets the reaction run at moderate temperature, and the temperature is chosen to suit the catalyst, which must be active and stable. Too hot, and the nickel particles sinter: they merge, and the contact surface shrinks. Too cold, and the catalyst is not active enough. To keep high conversion at low temperature, supports such as ceria ($\mathrm{CeO_2}$) are being developed. Ma et al. shaped it into nanorods and reached 60% conversion of $\mathrm{CO_2}$ at 300 °C. Gonçalves et al. reached 87% at 370 °C.`,
        fr: R`Un catalyseur au nickel permet à la réaction d'avancer à température modérée, et la température est choisie selon le catalyseur, qui doit être actif et stable. Trop chaud, les particules de nickel frittent : elles fusionnent et la surface de contact diminue. Trop froid, le catalyseur n'est pas assez actif. Pour garder une conversion élevée à basse température, on développe des supports comme la cérine ($\mathrm{CeO_2}$). Ma et al. l'ont préparée en nanobâtonnets et ont atteint 60 % de conversion du $\mathrm{CO_2}$ à 300 °C. Gonçalves et al. ont atteint 87 % à 370 °C.`,
        it: R`Un catalizzatore a base di nichel permette alla reazione di procedere a temperature moderate, e la temperatura si sceglie anche in funzione del catalizzatore, che deve essere attivo e stabile. Se è troppo alta, le particelle di nichel sinterizzano: si uniscono e la superficie di contatto si riduce. Se è troppo bassa, il catalizzatore non è abbastanza attivo. Per avere conversioni elevate a bassa temperatura si stanno sviluppando supporti come la ceria ($\mathrm{CeO_2}$). Ma et al. l'hanno preparata in nanobastoncini e hanno ottenuto il 60% di conversione della $\mathrm{CO_2}$ a 300 °C. Gonçalves et al. hanno raggiunto l'87% a 370 °C.`,
      },
    },
    {
      title: { en: 'Kinetics: the rate of methanation', fr: 'Cinétique : la vitesse de méthanation', it: 'Cinetica: la velocità di metanazione' },
      body: {
        en: R`Hydrogen splits on nickel, while $\mathrm{CO_2}$ sticks to the surface and turns step by step into carboxylate or formate, then formyl, then methane. Quindimil et al. measured the rate on Ni/Al₂O₃: it grows only weakly with the reactants, and water slows it down because it occupies the same sites. Temperature matters far more. With their activation energy of 80 kJ/mol, going from 300 to 350 °C makes the reaction almost four times faster. On Ni/CeO₂ the measured value is 104 kJ/mol.`,
        fr: R`L'hydrogène se dissocie sur le nickel, tandis que le $\mathrm{CO_2}$ s'adsorbe et devient peu à peu carboxylate ou formiate, puis formyle, puis méthane. Quindimil et al. ont mesuré la vitesse sur Ni/Al₂O₃ : elle augmente peu avec les réactifs, et l'eau la ralentit car elle occupe les mêmes sites. La température compte bien plus. Avec leur énergie d'activation de 80 kJ/mol, passer de 300 à 350 °C rend la réaction presque quatre fois plus rapide. Sur Ni/CeO₂, la valeur mesurée est de 104 kJ/mol.`,
        it: R`L'idrogeno si dissocia sul nichel, mentre la $\mathrm{CO_2}$ si adsorbe e diventa passo dopo passo carbossilato o formiato, poi formile, poi metano. Quindimil et al. hanno misurato la velocità su Ni/Al₂O₃: cresce poco con i reagenti, e l'acqua la rallenta perché occupa gli stessi siti. La temperatura conta molto di più. Con la loro energia di attivazione di 80 kJ/mol, passare da 300 a 350 °C rende la reazione quasi quattro volte più veloce. Su Ni/CeO₂ il valore misurato è 104 kJ/mol.`,
      },
      eq: [
        R`r=\frac{k(T)\,p_{\mathrm{H_2}}^{0.24}\,p_{\mathrm{CO_2}}^{0.27}}{1+K_{\mathrm{H_2O}}\,p_{\mathrm{H_2O}}}\,,\qquad k(T)=k_0\,e^{-E_a/RT}`,
        R`\frac{k(350\,^\circ\mathrm{C})}{k(300\,^\circ\mathrm{C})}=\exp\!\left[\frac{80\,100}{8.314}\left(\frac{1}{573}-\frac{1}{623}\right)\right]\approx 3.9`,
      ],
    },
    {
      title: { en: 'When the reaction runs away', fr: "Quand la réaction s'emballe", it: 'Quando la reazione scappa di mano' },
      body: {
        en: R`The bed is not cooled, so all the heat stays in the gas. An energy balance gives about 74 °C for each 1% of $\mathrm{CO}$ and 60 °C for each 1% of $\mathrm{CO_2}$. With 0.3% of $\mathrm{CO}$ and 0.1% of $\mathrm{CO_2}$ the rise is 28 °C, in line with the 30 °C of the design. With 3% of $\mathrm{CO_2}$ it would be over 200 °C. Hotter gas also reacts faster, so the bed heats up abruptly: this is why the reactor is isolated as soon as the limit is passed.`,
        fr: R`Le lit n'est pas refroidi : toute la chaleur reste dans le gaz. Un bilan d'énergie donne environ 74 °C pour 1 % de $\mathrm{CO}$ et 60 °C pour 1 % de $\mathrm{CO_2}$. Avec 0,3 % de $\mathrm{CO}$ et 0,1 % de $\mathrm{CO_2}$, la hausse est de 28 °C, en accord avec les 30 °C prévus. Avec 3 % de $\mathrm{CO_2}$, elle dépasserait 200 °C. Un gaz plus chaud réagit aussi plus vite, donc le lit chauffe brusquement : c'est pourquoi le réacteur est isolé dès que la limite est dépassée.`,
        it: R`Il letto non è raffreddato, quindi tutto il calore resta nel gas. Un bilancio di energia dà circa 74 °C per ogni 1% di $\mathrm{CO}$ e 60 °C per ogni 1% di $\mathrm{CO_2}$. Con lo 0,3% di $\mathrm{CO}$ e lo 0,1% di $\mathrm{CO_2}$ l'aumento è di 28 °C, in linea con i 30 °C previsti. Con il 3% di $\mathrm{CO_2}$ supererebbe i 200 °C. Il gas più caldo reagisce anche più in fretta, quindi il letto si scalda bruscamente: per questo il reattore viene isolato appena si supera il limite.`,
      },
      eq: [R`\Delta T_{ad}=\frac{y_{\mathrm{CO}}\,|\Delta H_{\mathrm{CO}}|+y_{\mathrm{CO_2}}\,|\Delta H_{\mathrm{CO_2}}|}{\bar c_p}\,,\qquad |\Delta H|_{300\,^\circ\mathrm{C}}\approx 217,\ 177\ \mathrm{kJ/mol}\,,\quad \bar c_p\approx 29.5\ \mathrm{J/mol\,K}`],
    },
    {
      title: { en: 'Synthesis: how far can it go?', fr: "Synthèse : jusqu'où peut-elle aller ?", it: 'Sintesi: fin dove può arrivare?' },
      body: {
        en: R`Four molecules become two and heat is released, so equilibrium wants high pressure and low temperature. The table gives the highest possible share of ammonia in the gas, calculated from the Gillespie–Beattie equilibrium constant with ideal gases. Real gases at these pressures do slightly better.`,
        fr: R`Quatre molécules en deviennent deux et de la chaleur est dégagée : l'équilibre veut une pression élevée et une basse température. Le tableau donne la part maximale d'ammoniac dans le gaz, calculée avec la constante d'équilibre de Gillespie–Beattie et des gaz parfaits. Les gaz réels font un peu mieux à ces pressions.`,
        it: R`Quattro molecole diventano due e si libera calore, quindi l'equilibrio vuole alta pressione e bassa temperatura. La tabella dà la massima quota di ammoniaca possibile nel gas, calcolata con la costante di equilibrio di Gillespie–Beattie e gas ideali. A queste pressioni i gas reali fanno un po' meglio.`,
      },
      eq: [R`\mathrm{N_2+3H_2\rightleftharpoons 2NH_3}\qquad \Delta H^\circ=-92\ \mathrm{kJ/mol}`],
      table: {
        head: [{ en: 'Temperature', fr: 'Température', it: 'Temperatura' }, { en: 'NH₃ at 100 bar', fr: 'NH₃ à 100 bar', it: 'NH₃ a 100 bar' }, { en: 'NH₃ at 200 bar', fr: 'NH₃ à 200 bar', it: 'NH₃ a 200 bar' }],
        rows: [['350 °C', '35%', '47%'], ['400 °C', '24%', '35%'], ['450 °C', '15%', '24%'], ['500 °C', '10%', '17%']],
      },
    },
    {
      title: { en: 'Synthesis: how fast does it get there?', fr: 'Synthèse : à quelle vitesse ?', it: 'Sintesi: quanto in fretta ci arriva?' },
      body: {
        en: R`On iron, the slow step is the breaking of the very strong bond of $\mathrm{N_2}$ on the surface. Temkin and Pyzhev built the classic rate equation on this idea: the first term makes ammonia, the second takes it apart, and at equilibrium they cancel out. The exponent $\alpha$ lies between 0.5 and 0.75. Ammonia itself slows the reaction, and heat speeds up both terms. So for each composition there is one best temperature, and the reactor is split into beds with cooling in between to stay near it.`,
        fr: R`Sur le fer, l'étape lente est la rupture de la liaison très forte de $\mathrm{N_2}$ à la surface. Temkin et Pyzhev ont bâti l'équation de vitesse classique sur cette idée : le premier terme forme l'ammoniac, le second le décompose, et ils s'annulent à l'équilibre. L'exposant $\alpha$ est compris entre 0,5 et 0,75. L'ammoniac freine lui-même la réaction, et la chaleur accélère les deux termes. Pour chaque composition, il existe donc une température optimale, et le réacteur est divisé en lits avec refroidissement intermédiaire pour en rester proche.`,
        it: R`Sul ferro, il passaggio lento è la rottura del legame fortissimo di $\mathrm{N_2}$ sulla superficie. Temkin e Pyzhev hanno costruito su questa idea l'equazione di velocità classica: il primo termine forma ammoniaca, il secondo la decompone, e all'equilibrio si annullano. L'esponente $\alpha$ sta tra 0,5 e 0,75. L'ammoniaca stessa rallenta la reazione, e il calore accelera entrambi i termini. Per ogni composizione esiste quindi una temperatura migliore, e il reattore è diviso in letti con raffreddamento intermedio per restarle vicino.`,
      },
      eq: [R`r=k_1\,p_{\mathrm{N_2}}\left(\frac{p_{\mathrm{H_2}}^{3}}{p_{\mathrm{NH_3}}^{2}}\right)^{\alpha}-k_2\left(\frac{p_{\mathrm{NH_3}}^{2}}{p_{\mathrm{H_2}}^{3}}\right)^{1-\alpha}`],
    },
    {
      title: { en: 'Closing the loop', fr: 'Fermer la boucle', it: 'Chiudere il loop' },
      body: {
        en: R`Only 20–30% of the gas reacts in one pass. The mixture is cooled, ammonia condenses and leaves as a liquid, and the rest goes back to the reactor. Methane and argon do not react and would build up, so a small stream is purged. The methane made in the methanator ends up here too: the cleaner the gas before it, the less hydrogen is lost.`,
        fr: R`Seuls 20–30 % du gaz réagissent en un passage. Le mélange est refroidi, l'ammoniac se condense et sort liquide, et le reste retourne au réacteur. Le méthane et l'argon ne réagissent pas et s'accumuleraient : on purge donc un petit débit. Le méthane formé dans le méthaneur finit aussi ici : plus le gaz est propre avant, moins on perd d'hydrogène.`,
        it: R`In un passaggio reagisce solo il 20–30% del gas. La miscela viene raffreddata, l'ammoniaca condensa ed esce liquida, e il resto torna al reattore. Metano e argon non reagiscono e si accumulerebbero, quindi si spurga una piccola portata. Anche il metano formato nel metanatore finisce qui: più il gas è pulito prima, meno idrogeno si perde.`,
      },
    },
    {
      title: { en: 'Sources', fr: 'Sources', it: 'Fonti' },
      body: {
        en: R`Process conditions: EFMA, Production of Ammonia, Booklet 1 (2000). Methanation: Gonçalves et al., Appl. Catal. B 312 (2022) 121376. Ma et al., Catal. Lett. 152 (2022) 872–882. Quindimil et al., J. CO₂ Util. (2022). Onrubia-Calvo et al., study of Ni/CeO₂ kinetics. Synthesis: Temkin and Pyzhev (1940), Dyson and Simon (1968) for the equilibrium constant.`,
        fr: R`Conditions du procédé : EFMA, Production of Ammonia, Booklet 1 (2000). Méthanation : Gonçalves et al., Appl. Catal. B 312 (2022) 121376. Ma et al., Catal. Lett. 152 (2022) 872–882. Quindimil et al., J. CO₂ Util. (2022). Onrubia-Calvo et al., étude cinétique de Ni/CeO₂. Synthèse : Temkin et Pyzhev (1940), Dyson et Simon (1968) pour la constante d'équilibre.`,
        it: R`Condizioni del processo: EFMA, Production of Ammonia, Booklet 1 (2000). Metanazione: Gonçalves et al., Appl. Catal. B 312 (2022) 121376. Ma et al., Catal. Lett. 152 (2022) 872–882. Quindimil et al., J. CO₂ Util. (2022). Onrubia-Calvo et al., studio cinetico di Ni/CeO₂. Sintesi: Temkin e Pyzhev (1940), Dyson e Simon (1968) per la costante di equilibrio.`,
      },
    },
  ],

  /* ============================= FOTOVOLTAICO ============================= */
  photovoltaic: [
    {
      title: { en: 'The plant and the data', fr: "L'installation et les données", it: "L'impianto e i dati" },
      body: {
        en: R`The Energy Center has four photovoltaic sections. Ours is the one above staircase B, tilted by 10°. The records run from January 2018 to March 2025, one every 15 minutes, with the building's consumption, the output of each section and the solar radiation. We worked on 3 September 2024 and on the week around it.`,
        fr: R`L'Energy Center compte quatre sections photovoltaïques. La nôtre est au-dessus de l'escalier B, inclinée de 10°. Les relevés vont de janvier 2018 à mars 2025, un toutes les 15 minutes, avec la consommation du bâtiment, la production de chaque section et le rayonnement solaire. Nous avons travaillé sur le 3 septembre 2024 et la semaine autour.`,
        it: R`L'Energy Center ha quattro sezioni fotovoltaiche. La nostra è quella sopra la scala B, inclinata di 10°. I dati vanno da gennaio 2018 a marzo 2025, uno ogni 15 minuti, con i consumi dell'edificio, la produzione di ogni sezione e la radiazione solare. Abbiamo lavorato sul 3 settembre 2024 e sulla sua settimana.`,
      },
      table: {
        head: [{ en: 'Quantity', fr: 'Grandeur', it: 'Grandezza' }, { en: 'Value', fr: 'Valeur', it: 'Valore' }],
        rows: [
          [{ en: 'Module area', fr: 'Surface des modules', it: 'Superficie dei moduli' }, '63.6 m²'],
          [{ en: 'Inverter size', fr: "Taille de l'onduleur", it: "Taglia dell'inverter" }, '12.5 kW'],
          [{ en: 'Rated efficiency', fr: 'Rendement nominal', it: 'Rendimento nominale' }, '20.4%'],
          [{ en: 'Latitude, longitude', fr: 'Latitude, longitude', it: 'Latitudine, longitudine' }, '45.07° N, 7.66° E'],
        ],
      },
    },
    {
      title: { en: 'From the clock to the sun', fr: "De l'horloge au soleil", it: "Dall'orologio al sole" },
      body: {
        en: R`The sun does not follow the clock. First we correct the time for the distance of Turin from its time-zone meridian (4 minutes for each degree) and for the shape of the Earth's orbit, through the equation of time $EoT$. On 3 September ($d=247$) the correction is about 31 minutes, plus one hour of summer time: the sun is highest at about 13:30.`,
        fr: R`Le soleil ne suit pas l'horloge. On corrige d'abord l'heure selon la distance de Turin au méridien de son fuseau (4 minutes par degré) et selon la forme de l'orbite terrestre, par l'équation du temps $EoT$. Le 3 septembre ($d=247$), la correction est d'environ 31 minutes, plus une heure d'été : le soleil culmine vers 13 h 30.`,
        it: R`Il sole non segue l'orologio. Prima si corregge l'ora per la distanza di Torino dal meridiano del suo fuso (4 minuti per grado) e per la forma dell'orbita terrestre, con l'equazione del tempo $EoT$. Il 3 settembre ($d=247$) la correzione è di circa 31 minuti, più un'ora di ora legale: il sole è più alto verso le 13:30.`,
      },
      eq: [
        R`B=\tfrac{360}{365}(d-81)\,,\qquad EoT=9.87\sin 2B-7.53\cos B-1.5\sin B`,
        R`TC=4\,(15^\circ-7.656^\circ)+EoT\,,\qquad LST=t-1-\frac{TC}{60}`,
      ],
    },
    {
      title: { en: 'How high is the sun?', fr: 'À quelle hauteur est le soleil ?', it: 'Quanto è alto il sole?' },
      body: {
        en: R`The declination $\delta$ is the angle between the sun's rays and the equator, and it changes through the year. With the latitude $\Phi$ and the hour it gives the height $\alpha$ of the sun. The maximum is 51.4° on 3 September, against 68.4° at the summer solstice.`,
        fr: R`La déclinaison $\delta$ est l'angle entre les rayons du soleil et l'équateur, et varie au cours de l'année. Avec la latitude $\Phi$ et l'heure, elle donne la hauteur $\alpha$ du soleil. Le maximum est de 51,4° le 3 septembre, contre 68,4° au solstice d'été.`,
        it: R`La declinazione $\delta$ è l'angolo tra i raggi del sole e l'equatore, e cambia durante l'anno. Con la latitudine $\Phi$ e l'ora dà l'altezza $\alpha$ del sole. Il massimo è 51,4° il 3 settembre, contro 68,4° al solstizio d'estate.`,
      },
      eq: [R`\delta=23.45^\circ\cos\!\left[\tfrac{360}{365}(d-172)\right]\,,\qquad \sin\alpha=\sin\delta\sin\Phi+\cos\delta\cos\Phi\cos\!\left[15^\circ(LST-12)\right]`],
    },
    {
      title: { en: 'The best possible output', fr: 'La meilleure production possible', it: 'La produzione massima possibile' },
      body: {
        en: R`The lower the sun, the more air its light has to cross. An empirical formula accounts for this loss, and $\sin\alpha$ projects the light onto the modules, treated as horizontal. Multiplying by the inverter size gives the theoretical maximum: 9.54 kW at the peak of 3 September.`,
        fr: R`Plus le soleil est bas, plus sa lumière traverse d'air. Une formule empirique tient compte de cette perte, et $\sin\alpha$ projette la lumière sur les modules, considérés comme horizontaux. Multiplié par la taille de l'onduleur, on obtient le maximum théorique : 9,54 kW au pic du 3 septembre.`,
        it: R`Più il sole è basso, più aria deve attraversare la luce. Una formula empirica tiene conto di questa perdita, e $\sin\alpha$ proietta la luce sui moduli, considerati orizzontali. Moltiplicando per la taglia dell'inverter si ottiene il massimo teorico: 9,54 kW al picco del 3 settembre.`,
      },
      eq: [R`S_{inc}=1.4883\cdot 0.7^{(\sin\alpha)^{-0.678}}\,,\qquad P_{th}=P_{inv}\,S_{inc}\,\sin\alpha`],
    },
    {
      title: { en: 'What the plant really does', fr: "Ce que fait vraiment l'installation", it: "Che cosa fa davvero l'impianto" },
      body: {
        en: R`Efficiency compares the power produced with the radiation received. The performance ratio also divides by the rated power, so it removes the effect of the weather and can be compared between plants. In the central hours efficiency was about 6–9%, against a rated 20.4%, and the ratio stayed between 0.35 and 0.45. Values near sunset were discarded, because dividing by almost no radiation gives meaningless results.`,
        fr: R`Le rendement compare la puissance produite au rayonnement reçu. Le ratio de performance divise aussi par la puissance nominale : il élimine l'effet de la météo et permet de comparer des installations. Aux heures centrales, le rendement était d'environ 6–9 %, contre 20,4 % nominal, et le ratio est resté entre 0,35 et 0,45. Les valeurs proches du coucher du soleil ont été écartées, car diviser par un rayonnement presque nul n'a pas de sens.`,
        it: R`Il rendimento confronta la potenza prodotta con la radiazione ricevuta. Il performance ratio divide anche per la potenza nominale, quindi toglie l'effetto del meteo e permette di confrontare impianti diversi. Nelle ore centrali il rendimento era circa il 6–9%, contro il 20,4% nominale, e il ratio è rimasto tra 0,35 e 0,45. I valori vicini al tramonto sono stati scartati, perché dividere per una radiazione quasi nulla dà risultati senza senso.`,
      },
      eq: [R`\eta=\frac{P_{real}}{G\,A}\,,\qquad PR=\frac{P_{real}}{P_{nom}\cdot G/1000}`],
    },
    {
      title: { en: 'Spotting the clouds with statistics', fr: 'Repérer les nuages par la statistique', it: 'Riconoscere le nuvole con la statistica' },
      body: {
        en: R`A standard deviation over the whole day would mostly measure the sun rising and setting. Calculated over a moving window of four readings, one hour, it shows only sudden changes. It stays below 0.5 kW until 14:00, then jumps above 1 kW between 15:00 and 16:30, when clouds pass. The inverter also needs time to find the best working point again, so part of the loss lasts longer than the shadow.`,
        fr: R`Un écart type sur toute la journée mesurerait surtout le lever et le coucher du soleil. Calculé sur une fenêtre glissante de quatre mesures, soit une heure, il ne montre que les variations brusques. Il reste sous 0,5 kW jusqu'à 14 h, puis dépasse 1 kW entre 15 h et 16 h 30, au passage de nuages. L'onduleur met aussi du temps à retrouver le meilleur point de fonctionnement : une partie de la perte dure donc plus que l'ombre.`,
        it: R`Una deviazione standard su tutta la giornata misurerebbe soprattutto il sorgere e il calare del sole. Calcolata su una finestra mobile di quattro letture, cioè un'ora, mostra solo i cambiamenti improvvisi. Resta sotto 0,5 kW fino alle 14, poi supera 1 kW tra le 15 e le 16:30, quando passano le nuvole. Anche l'inverter ha bisogno di tempo per ritrovare il punto di lavoro migliore, quindi parte della perdita dura più dell'ombra.`,
      },
      eq: [R`\sigma=\sqrt{\frac{1}{N}\sum_{i=1}^{N}\left(P_i-\mu\right)^2}\,,\qquad N=4`],
    },
    {
      title: { en: 'Does cleaning help?', fr: 'Le nettoyage est-il utile ?', it: 'La pulizia serve?' },
      body: {
        en: R`The modules were cleaned on 8 April 2021. For a fair comparison we needed two days with the same sunshine, one before and one after. We averaged the radiation of each day, counting only values above 100 W/m², and picked 6 and 13 April. After the cleaning efficiency was higher through most of the day, by several points in the early afternoon, and the peak power rose from about 7.6 to 8.6 kW.`,
        fr: R`Les modules ont été nettoyés le 8 avril 2021. Pour une comparaison équitable, il fallait deux jours au même ensoleillement, un avant et un après. Nous avons fait la moyenne du rayonnement de chaque jour, en ne comptant que les valeurs supérieures à 100 W/m², et choisi les 6 et 13 avril. Après le nettoyage, le rendement est plus élevé presque toute la journée, de plusieurs points en début d'après-midi, et la puissance de pic passe d'environ 7,6 à 8,6 kW.`,
        it: R`I moduli sono stati puliti l'8 aprile 2021. Per un confronto corretto servivano due giorni con lo stesso sole, uno prima e uno dopo. Abbiamo fatto la media della radiazione di ogni giorno, contando solo i valori sopra 100 W/m², e scelto il 6 e il 13 aprile. Dopo la pulizia il rendimento è più alto per quasi tutta la giornata, di alcuni punti nel primo pomeriggio, e la potenza di picco sale da circa 7,6 a 8,6 kW.`,
      },
      table: {
        head: [{ en: 'Day', fr: 'Jour', it: 'Giorno' }, { en: 'Average radiation, W/m²', fr: 'Rayonnement moyen, W/m²', it: 'Radiazione media, W/m²' }],
        rows: [
          [{ en: '6 April, before', fr: '6 avril, avant', it: '6 aprile, prima' }, '533.7'],
          [{ en: '13 April, after', fr: '13 avril, après', it: '13 aprile, dopo' }, '541.2'],
        ],
      },
    },
    {
      title: { en: 'Looking for hot spots', fr: 'Chercher les points chauds', it: 'Cercare i punti caldi' },
      body: {
        en: R`A thermal camera measures infrared light, not temperature, so it needs the emissivity $\varepsilon$ of the surface. We found it with the tape method: a strip of tape with known emissivity (0.97) is stuck on the module, both reach the same temperature, and the setting is adjusted until the glass reads like the tape. On 15 April 2026 most of the surface was at about 34 °C, with one spot at 58 °C. The cause could be a damaged cell, dirt or shade, or a bubble between the layers. A single picture cannot tell, so the spot needs a second check.`,
        fr: R`Une caméra thermique mesure la lumière infrarouge, pas la température : il lui faut donc l'émissivité $\varepsilon$ de la surface. Nous l'avons trouvée par la méthode du ruban : une bande d'émissivité connue (0,97) est collée sur le module, les deux atteignent la même température, et on ajuste le réglage jusqu'à lire la même valeur sur le verre et sur le ruban. Le 15 avril 2026, la plus grande partie de la surface était à environ 34 °C, avec un point à 58 °C. La cause peut être une cellule abîmée, de la saleté ou une ombre, ou une bulle entre les couches. Une seule image ne suffit pas : ce point demande un second contrôle.`,
        it: R`Una termocamera misura la luce infrarossa, non la temperatura, quindi ha bisogno dell'emissività $\varepsilon$ della superficie. L'abbiamo trovata con il metodo del nastro: si attacca al modulo una striscia di emissività nota (0,97), i due raggiungono la stessa temperatura e si regola lo strumento finché il vetro dà la stessa lettura del nastro. Il 15 aprile 2026 gran parte della superficie era a circa 34 °C, con un punto a 58 °C. La causa può essere una cella danneggiata, sporco o ombra, oppure una bolla tra gli strati. Una sola immagine non basta: quel punto richiede un secondo controllo.`,
      },
      eq: [R`E=\varepsilon\,\sigma_{SB}\,T^4`],
    },
    {
      title: { en: 'Testing one module', fr: 'Tester un module', it: 'Provare un modulo' },
      body: {
        en: R`With a multimeter we measured the voltage with nothing connected and the current with the terminals joined. Voltage falls as the cells warm up. Current follows the light: it dropped from 2.6 to 2.4 A when the module was stood upright. The rated values refer to 1000 W/m² and 25 °C, so without the radiation at that moment they are a reference, not a pass mark.`,
        fr: R`Avec un multimètre, nous avons mesuré la tension sans rien brancher et le courant avec les bornes reliées. La tension baisse quand les cellules chauffent. Le courant suit la lumière : il est passé de 2,6 à 2,4 A quand le module a été mis à la verticale. Les valeurs nominales valent pour 1000 W/m² et 25 °C : sans le rayonnement à cet instant, elles servent de repère, pas de seuil.`,
        it: R`Con un multimetro abbiamo misurato la tensione senza nulla collegato e la corrente con i terminali uniti. La tensione cala quando le celle si scaldano. La corrente segue la luce: è scesa da 2,6 a 2,4 A mettendo il modulo in verticale. I valori nominali valgono a 1000 W/m² e 25 °C, quindi senza la radiazione in quel momento sono un riferimento, non una soglia.`,
      },
      table: {
        head: [{ en: 'Quantity', fr: 'Grandeur', it: 'Grandezza' }, { en: 'Measured', fr: 'Mesuré', it: 'Misurato' }, { en: 'Rated', fr: 'Nominal', it: 'Nominale' }],
        rows: [
          [{ en: 'Open-circuit voltage', fr: 'Tension à vide', it: 'Tensione a vuoto' }, '55.6–60 V', '64.9 V'],
          [{ en: 'Short-circuit current', fr: 'Courant de court-circuit', it: 'Corrente di corto circuito' }, '2.4–2.6 A', '6.46 A'],
        ],
      },
    },
    {
      title: { en: 'What is still open', fr: 'Ce qui reste ouvert', it: 'Che cosa resta aperto' },
      body: {
        en: R`Our report points to dirt as the main cause of the low output. Looking at the charts again, dirt alone probably does not explain it. In April 2021 the section reached about 16% efficiency even before the cleaning, and only about 9% in September 2024. The performance ratio is also lower in the morning than after noon, which dirt would not cause. Shading, a disconnected string or a radiation sensor that sees more sun than the modules are worth checking next.`,
        fr: R`Notre rapport désigne la saleté comme cause principale de la faible production. En regardant à nouveau les graphiques, elle ne suffit probablement pas. En avril 2021, la section atteignait environ 16 % de rendement même avant le nettoyage, et seulement 9 % environ en septembre 2024. Le ratio de performance est aussi plus bas le matin qu'après midi, ce que la saleté ne causerait pas. Une ombre, une chaîne déconnectée ou un capteur de rayonnement qui voit plus de soleil que les modules sont les prochaines pistes à vérifier.`,
        it: R`La nostra relazione indica lo sporco come causa principale della bassa produzione. Riguardando i grafici, probabilmente non basta. Ad aprile 2021 la sezione arrivava a circa il 16% di rendimento anche prima della pulizia, e solo a circa il 9% a settembre 2024. Inoltre il performance ratio è più basso al mattino che dopo mezzogiorno, cosa che lo sporco non causerebbe. Ombre, una stringa scollegata o un sensore di radiazione che vede più sole dei moduli sono le prossime cose da verificare.`,
      },
    },
  ],

  /* ============================= MICRO-EOLICO ============================= */
  'micro-wind': [
    {
      title: { en: 'Start from the wind', fr: 'Partir du vent', it: 'Si parte dal vento' },
      body: {
        en: R`Thirteen years of readings are too many numbers to use one by one, so we summarised them with a Weibull distribution: how likely each wind speed is. The scale $A$ is close to the mean speed, the shape $k$ says how spread out the values are. For the Energy Center in Turin we found $A=1.60$ m/s and $k=1.69$: the most frequent speed is about 1 m/s, typical of a dense city.`,
        fr: R`Treize ans de mesures font trop de nombres pour les utiliser un par un : nous les avons résumés par une distribution de Weibull, qui donne la probabilité de chaque vitesse. L'échelle $A$ est proche de la vitesse moyenne, la forme $k$ décrit la dispersion. Pour l'Energy Center de Turin, nous avons trouvé $A=1{,}60$ m/s et $k=1{,}69$ : la vitesse la plus fréquente est d'environ 1 m/s, typique d'une ville dense.`,
        it: R`Tredici anni di misure sono troppi numeri da usare uno per uno, quindi li abbiamo riassunti con una distribuzione di Weibull, che dice quanto è probabile ogni velocità. La scala $A$ è vicina alla velocità media, la forma $k$ dice quanto i valori sono sparsi. Per l'Energy Center di Torino abbiamo trovato $A=1{,}60$ m/s e $k=1{,}69$: la velocità più frequente è circa 1 m/s, tipica di una città densa.`,
      },
      eq: [R`f(v)=\frac{k}{A}\left(\frac{v}{A}\right)^{k-1}e^{-(v/A)^k}`],
    },
    {
      title: { en: 'How much can a turbine take?', fr: 'Quelle part une éolienne peut-elle capter ?', it: 'Quanto può prendere una turbina?' },
      body: {
        en: R`The power of the wind grows with the cube of its speed: double the speed, eight times the power. A turbine cannot take it all, because the air must keep moving to leave room for more. If $a$ is the fraction by which the rotor slows the wind, the share captured is $4a(1-a)^2$. Setting the derivative to zero gives $a=1/3$ and the Betz limit, 59.3%. Small turbines reach 25–40%.`,
        fr: R`La puissance du vent augmente avec le cube de sa vitesse : vitesse double, puissance multipliée par huit. Une éolienne ne peut pas tout capter, car l'air doit continuer à avancer pour laisser la place au suivant. Si $a$ est la fraction dont le rotor ralentit le vent, la part captée est $4a(1-a)^2$. En annulant la dérivée, on obtient $a=1/3$ et la limite de Betz, 59,3 %. Les petites éoliennes atteignent 25–40 %.`,
        it: R`La potenza del vento cresce con il cubo della velocità: velocità doppia, potenza otto volte più grande. Una turbina non può prenderla tutta, perché l'aria deve continuare a muoversi per lasciare posto a quella che arriva. Se $a$ è la frazione di cui il rotore rallenta il vento, la quota catturata è $4a(1-a)^2$. Annullando la derivata si trova $a=1/3$ e il limite di Betz, 59,3%. Le turbine piccole arrivano al 25–40%.`,
      },
      eq: [
        R`P_{wind}=\tfrac12\,\rho\,\pi R^2 v^3\,,\qquad C_p=4a(1-a)^2`,
        R`\frac{dC_p}{da}=4(1-a)(1-3a)=0\ \Rightarrow\ a=\tfrac13\,,\qquad C_{p,max}=\tfrac{16}{27}\approx 0.593`,
      ],
    },
    {
      title: { en: 'From the power curve to the yearly energy', fr: "De la courbe de puissance à l'énergie annuelle", it: "Dalla curva di potenza all'energia annua" },
      body: {
        en: R`The manufacturer gives the power at each wind speed. We divided the wind into classes of 1 m/s, turned each probability into hours of the year, multiplied by the power and added everything up. The capacity factor compares the result with a turbine always at full power. In Turin the most powerful turbine wins on energy, but the DS700, which starts in weaker wind, makes better use of its size.`,
        fr: R`Le fabricant donne la puissance à chaque vitesse de vent. Nous avons divisé le vent en classes de 1 m/s, transformé chaque probabilité en heures de l'année, multiplié par la puissance et tout additionné. Le facteur de charge compare le résultat à une éolienne toujours à pleine puissance. À Turin, l'éolienne la plus puissante produit le plus, mais la DS700, qui démarre par vent plus faible, exploite mieux sa taille.`,
        it: R`Il costruttore dà la potenza a ogni velocità del vento. Abbiamo diviso il vento in classi da 1 m/s, trasformato ogni probabilità in ore dell'anno, moltiplicato per la potenza e sommato tutto. Il capacity factor confronta il risultato con una turbina sempre a piena potenza. A Torino la turbina più potente vince per energia, ma la DS700, che parte con vento più debole, sfrutta meglio la sua taglia.`,
      },
      eq: [R`E=8760\sum_i f_i\,P(v_i)\,,\qquad CF=\frac{E}{8760\,P_{nom}}`],
      table: {
        head: [{ en: 'Turin', fr: 'Turin', it: 'Torino' }, { en: 'Rated power, kW', fr: 'Puissance nominale, kW', it: 'Potenza nominale, kW' }, { en: 'Energy, kWh/year', fr: 'Énergie, kWh/an', it: 'Energia, kWh/anno' }, { en: 'Capacity factor', fr: 'Facteur de charge', it: 'Capacity factor' }],
        rows: [['DS700', '0.7', '114', '1.9%'], ['HAWT1500', '1.5', '135', '1.0%'], ['H3.1', '1.0', '32', '0.4%']],
      },
    },
    {
      title: { en: 'The same exercise in Monopoli', fr: 'Le même exercice à Monopoli', it: 'Lo stesso esercizio a Monopoli' },
      body: {
        en: R`For comparison we chose a windy site on the coast of Apulia, with data from a wind atlas: here the speed is between 6 and 7 m/s. We kept the HAWT1500 and added two 3 kW machines. The same turbine goes from 135 to 3635 kWh a year. The house needs about 2700 kWh, and here every turbine covers it.`,
        fr: R`Pour comparer, nous avons choisi un site venteux sur la côte des Pouilles, avec les données d'un atlas du vent : ici, la vitesse est comprise entre 6 et 7 m/s. Nous avons gardé la HAWT1500 et ajouté deux machines de 3 kW. La même éolienne passe de 135 à 3635 kWh par an. Le logement a besoin d'environ 2700 kWh, et ici chaque éolienne les couvre.`,
        it: R`Come confronto abbiamo scelto un sito ventoso sulla costa pugliese, con i dati di un atlante eolico: qui la velocità è tra 6 e 7 m/s. Abbiamo tenuto la HAWT1500 e aggiunto due macchine da 3 kW. La stessa turbina passa da 135 a 3635 kWh all'anno. Alla casa servono circa 2700 kWh, e qui ogni turbina li copre.`,
      },
      table: {
        head: [{ en: 'Monopoli' }, { en: 'Rated power, kW', fr: 'Puissance nominale, kW', it: 'Potenza nominale, kW' }, { en: 'Energy, kWh/year', fr: 'Énergie, kWh/an', it: 'Energia, kWh/anno' }, { en: 'Capacity factor', fr: 'Facteur de charge', it: 'Capacity factor' }],
        rows: [['HAWT1500', '1.5', '3635', '28%'], ['DS3000', '3.0', '4073', '16%'], ['Hummer', '3.0', '8410', '32%']],
        mark: 2,
      },
    },
    {
      title: { en: 'Sizing the batteries', fr: 'Dimensionner les batteries', it: 'Dimensionare le batterie' },
      body: {
        en: R`The batteries must cover a day of consumption for the share of time in which the turbine does not deliver. To make them last, only 60% of their charge is used (depth of discharge, $DOD$). With modules of 12 V and 120 Ah, Turin needs 8 of them and Monopoli about 6, because the wind blows more often. They are replaced once, in year 13.`,
        fr: R`Les batteries doivent couvrir une journée de consommation pour la part du temps où l'éolienne ne fournit pas. Pour les faire durer, on n'utilise que 60 % de leur charge (profondeur de décharge, $DOD$). Avec des modules de 12 V et 120 Ah, il en faut 8 à Turin et environ 6 à Monopoli, car le vent souffle plus souvent. On les remplace une fois, la 13e année.`,
        it: R`Le batterie devono coprire un giorno di consumi per la quota di tempo in cui la turbina non fornisce energia. Per farle durare si usa solo il 60% della loro carica (profondità di scarica, $DOD$). Con moduli da 12 V e 120 Ah, a Torino ne servono 8 e a Monopoli circa 6, perché il vento soffia più spesso. Si sostituiscono una volta, al 13° anno.`,
      },
      eq: [R`N=\frac{E_{day}\left(1-\dfrac{H_{eq}}{8760}\right)}{DOD\cdot V\cdot C}\,,\qquad H_{eq}=\frac{E}{P_{nom}}`],
    },
    {
      title: { en: 'Is it worth the money?', fr: 'Est-ce rentable ?', it: 'Conviene?' },
      body: {
        en: R`The net present value adds up 25 years of cash flows $CF_t$, reduced by the discount rate $i$ because money later is worth less, and subtracts the investment $I_0$. The levelised cost of energy divides all the costs by all the energy. Output falls by 0.3% a year and maintenance costs 1% of the investment. In Turin energy would cost from 5 to 15 €/kWh against about 0.18 from the grid. In Monopoli the ranking is clear.`,
        fr: R`La valeur actuelle nette additionne 25 ans de flux de trésorerie $CF_t$, réduits par le taux d'actualisation $i$ car l'argent futur vaut moins, et soustrait l'investissement $I_0$. Le coût actualisé de l'énergie divise tous les coûts par toute l'énergie. La production baisse de 0,3 % par an et la maintenance coûte 1 % de l'investissement. À Turin, l'énergie coûterait de 5 à 15 €/kWh, contre environ 0,18 sur le réseau. À Monopoli, le classement est net.`,
        it: R`Il valore attuale netto somma 25 anni di flussi di cassa $CF_t$, ridotti dal tasso di sconto $i$ perché il denaro futuro vale meno, e sottrae l'investimento $I_0$. Il costo livellato dell'energia divide tutti i costi per tutta l'energia. La produzione cala dello 0,3% all'anno e la manutenzione costa l'1% dell'investimento. A Torino l'energia costerebbe da 5 a 15 €/kWh, contro circa 0,18 della rete. A Monopoli la classifica è netta.`,
      },
      eq: [R`NPV=\sum_{t=1}^{25}\frac{CF_t}{(1+i)^t}-I_0\,,\qquad LCOE=\frac{I_0+\sum_t OM_t(1+i)^{-t}}{\sum_t E_t(1+i)^{-t}}`],
      table: {
        head: [{ en: 'Monopoli' }, { en: 'Investment, €', fr: 'Investissement, €', it: 'Investimento, €' }, { en: 'Net present value, €', fr: 'Valeur actuelle nette, €', it: 'Valore attuale netto, €' }, { en: 'Energy cost, €/kWh', fr: "Coût de l'énergie, €/kWh", it: "Costo dell'energia, €/kWh" }],
        rows: [['DS3000', '9247', '4142', '0.21'], ['HAWT1500', '6814', '5371', '0.17'], ['Hummer 3 kW', '4314', '26528', '0.05']],
        mark: 2,
      },
    },
    {
      title: { en: 'How solid is the result?', fr: 'Le résultat est-il solide ?', it: 'Quanto è solido il risultato?' },
      body: {
        en: R`Two inputs deserve a check. The atlas gave only two wind classes for Monopoli, half the year at 6 and half at 7 m/s, while real wind varies much more: a mast on site would tell. And the price found for the Hummer, 950 €, is very low for 3 kW. Repeating the calculation with the 5600 € of the DS3000 and an inverter of 3000 €, the net present value stays positive, around 19,000 €. The conclusion holds, the size of the profit does not.`,
        fr: R`Deux données méritent une vérification. L'atlas ne donnait que deux classes de vent pour Monopoli, une moitié de l'année à 6 m/s et l'autre à 7, alors que le vent réel varie bien plus : un mât de mesure sur place le dirait. Et le prix trouvé pour la Hummer, 950 €, est très bas pour 3 kW. En refaisant le calcul avec les 5600 € de la DS3000 et un onduleur à 3000 €, la valeur actuelle nette reste positive, autour de 19 000 €. La conclusion tient, le montant du gain non.`,
        it: R`Due dati meritano una verifica. L'atlante dava solo due classi di vento per Monopoli, metà anno a 6 e metà a 7 m/s, mentre il vento reale varia molto di più: lo direbbe un anemometro sul posto. E il prezzo trovato per la Hummer, 950 €, è molto basso per 3 kW. Rifacendo il conto con i 5600 € della DS3000 e un inverter da 3000 €, il valore attuale netto resta positivo, intorno ai 19.000 €. La conclusione regge, la cifra del guadagno no.`,
      },
    },
  ],

  /* ============================= BIOMETANO ============================= */
  biomethane: [
    {
      title: { en: 'The task', fr: 'Le cahier des charges', it: 'La consegna' },
      body: {
        en: R`The plant must turn 27.4 tonnes a day of biomethane into liquid (bio-LNG), so that it can travel and be stored without a pipeline. The gas is compressed from 1 to 2 bar, cooled back to 40 °C and liquefied in a cryogenic exchanger, leaving at −152.6 °C fully liquid. The cold comes from a separate cycle that uses nitrogen, always as a gas. In Aspen Plus the gases are treated as ideal.`,
        fr: R`L'unité doit transformer 27,4 tonnes de biométhane par jour en liquide (bio-GNL), pour le transporter et le stocker sans gazoduc. Le gaz est comprimé de 1 à 2 bar, refroidi à 40 °C et liquéfié dans un échangeur cryogénique, d'où il sort à −152,6 °C entièrement liquide. Le froid vient d'un cycle séparé à l'azote, toujours gazeux. Dans Aspen Plus, les gaz sont considérés comme parfaits.`,
        it: R`L'impianto deve trasformare 27,4 tonnellate al giorno di biometano in liquido (bio-GNL), per trasportarlo e conservarlo senza gasdotto. Il gas viene compresso da 1 a 2 bar, raffreddato a 40 °C e liquefatto in uno scambiatore criogenico, da cui esce a −152,6 °C completamente liquido. Il freddo arriva da un ciclo separato ad azoto, sempre allo stato gassoso. In Aspen Plus i gas sono considerati ideali.`,
      },
      table: {
        head: [{ en: 'Quantity', fr: 'Grandeur', it: 'Grandezza' }, { en: 'Value', fr: 'Valeur', it: 'Valore' }],
        rows: [
          [{ en: 'Biomethane', fr: 'Biométhane', it: 'Biometano' }, '0.317 kg/s'],
          [{ en: 'Nitrogen in the cycle', fr: 'Azote dans le cycle', it: 'Azoto nel ciclo' }, '7.5 kg/s'],
          [{ en: 'Nitrogen pressures', fr: "Pressions de l'azote", it: "Pressioni dell'azoto" }, '5 / 12.1 / 55 bar'],
          [{ en: 'Compressors, isentropic efficiency', fr: 'Compresseurs, rendement isentropique', it: 'Compressori, rendimento isentropico' }, '80%'],
          [{ en: 'Expander, isentropic efficiency', fr: 'Détendeur, rendement isentropique', it: 'Espansore, rendimento isentropico' }, '85%'],
        ],
      },
    },
    {
      title: { en: 'The refrigeration cycle', fr: 'Le cycle frigorifique', it: 'Il ciclo frigorifero' },
      body: {
        en: R`It is a reverse Brayton (Joule) cycle. Nitrogen is compressed in two stages, with cooling to 40 °C after each one. A recovery exchanger, HX-1, brings it down to −103 °C using the cold nitrogen on its way back. The expander then drops it to 5 bar and −174.8 °C, cold enough to liquefy the biomethane in HX-2. The expander also gives back 559 kW, which help to drive the second compressor.`,
        fr: R`C'est un cycle de Brayton (Joule) inverse. L'azote est comprimé en deux étages, avec refroidissement à 40 °C après chacun. Un échangeur récupérateur, HX-1, l'amène à −103 °C grâce à l'azote froid de retour. Le détendeur l'abaisse ensuite à 5 bar et −174,8 °C, assez froid pour liquéfier le biométhane dans HX-2. Le détendeur restitue aussi 559 kW, qui aident à entraîner le second compresseur.`,
        it: R`È un ciclo Brayton (Joule) inverso. L'azoto viene compresso in due stadi, con raffreddamento a 40 °C dopo ciascuno. Uno scambiatore di recupero, HX-1, lo porta a −103 °C grazie all'azoto freddo di ritorno. L'espansore lo abbassa poi a 5 bar e −174,8 °C, abbastanza freddo da liquefare il biometano in HX-2. L'espansore restituisce anche 559 kW, che aiutano a muovere il secondo compressore.`,
      },
      eq: [
        R`T_{2s}=T_1\left(\frac{p_2}{p_1}\right)^{R/c_p}\,,\qquad h_2=h_1+\frac{h_{2s}-h_1}{\eta_{is}}`,
        R`W_{net}=W_{C1}+W_{C2}+W_{C3}-W_{exp}=776+1652+46-559=1915\ \mathrm{kW}`,
      ],
    },
    {
      title: { en: 'Can the cold exchanger really work?', fr: "L'échangeur froid peut-il vraiment fonctionner ?", it: 'Lo scambiatore freddo può funzionare davvero?' },
      body: {
        en: R`An energy balance can close even when an exchanger is impossible, because heat cannot flow from cold to hot at any point inside it. The critical point is where the biomethane starts to condense. It stays at −152.6 °C while it releases 55% of the heat, and the nitrogen warms up all along. With the starting data of the assignment, 5.17 kg/s of nitrogen at 60 bar, the two curves cross: the nitrogen would already be 24 °C hotter than the biomethane. With 7.5 kg/s at 55 bar they no longer cross, but the smallest gap is only about 2 °C, which means a large exchanger.`,
        fr: R`Un bilan d'énergie peut se fermer même quand un échangeur est impossible, car la chaleur ne peut aller du froid vers le chaud en aucun point. Le point critique est celui où le biométhane commence à se condenser. Il reste à −152,6 °C pendant qu'il cède 55 % de la chaleur, alors que l'azote se réchauffe tout du long. Avec les données de départ de l'énoncé, 5,17 kg/s d'azote à 60 bar, les deux courbes se croisent : l'azote serait déjà 24 °C plus chaud que le biométhane. Avec 7,5 kg/s à 55 bar, elles ne se croisent plus, mais l'écart minimal n'est que d'environ 2 °C, ce qui impose un grand échangeur.`,
        it: R`Un bilancio di energia può tornare anche quando uno scambiatore è impossibile, perché il calore non può passare dal freddo al caldo in nessun punto. Il punto critico è dove il biometano comincia a condensare. Resta a −152,6 °C mentre cede il 55% del calore, e intanto l'azoto si scalda. Con i dati iniziali della consegna, 5,17 kg/s di azoto a 60 bar, le due curve si incrociano: l'azoto sarebbe già 24 °C più caldo del biometano. Con 7,5 kg/s a 55 bar non si incrociano più, ma la distanza minima è di soli 2 °C circa, e quindi serve uno scambiatore grande.`,
      },
      eq: [R`\Delta T_{pinch}=T_{cond}-\left(T_7+\frac{\dot Q_{cond}}{\dot m_{\mathrm{N_2}}\,c_p}\right)=-152.6-(-154.8)\approx 2\ ^\circ\mathrm{C}`],
    },
    {
      title: { en: 'From energy to exergy', fr: "De l'énergie à l'exergie", it: "Dall'energia all'exergia" },
      body: {
        en: R`Exergy is the most work a stream could deliver while coming into balance with the surroundings, here at $T_0=25$ °C and 1 bar. It follows from combining the first and second laws: the heat exchanged with the surroundings is eliminated between the two balances, and what remains depends only on the state of the stream. Very cold streams have a high exergy: one kilogram of bio-LNG carries about 1 MJ, and that is the minimum work needed to make it.`,
        fr: R`L'exergie est le travail maximal qu'un courant pourrait fournir en se mettant à l'équilibre avec l'environnement, ici à $T_0=25$ °C et 1 bar. Elle découle de la combinaison du premier et du second principe : on élimine entre les deux bilans la chaleur échangée avec l'environnement, et ce qui reste ne dépend que de l'état du courant. Les courants très froids ont une exergie élevée : un kilogramme de bio-GNL contient environ 1 MJ, et c'est le travail minimal pour le produire.`,
        it: R`L'exergia è il massimo lavoro che una corrente potrebbe fornire portandosi in equilibrio con l'ambiente, qui a $T_0=25$ °C e 1 bar. Si ottiene combinando il primo e il secondo principio: tra i due bilanci si elimina il calore scambiato con l'ambiente, e ciò che resta dipende solo dallo stato della corrente. Le correnti molto fredde hanno un'exergia alta: un chilogrammo di bio-GNL ne contiene circa 1 MJ, ed è il lavoro minimo per produrlo.`,
      },
      eq: [
        R`e=(h-h_0)-T_0\,(s-s_0)\,,\qquad W_{min}=\dot m\,(e_{12}-e_9)=324\ \mathrm{kW}`,
      ],
    },
    {
      title: { en: 'Balances for the whole plant', fr: "Les bilans de toute l'unité", it: "I bilanci di tutto l'impianto" },
      body: {
        en: R`With 9 units and 19 streams it helps to write the balances as matrices. Each row of the incidence matrix $A$ is a unit, each column a stream: +1 if the stream enters, −1 if it leaves, 0 otherwise. Multiplied by the energies it must give zero. Multiplied by the exergies it gives the exergy destroyed in each unit, which is never negative.`,
        fr: R`Avec 9 unités et 19 courants, il est utile d'écrire les bilans sous forme de matrices. Chaque ligne de la matrice d'incidence $A$ est une unité, chaque colonne un courant : +1 si le courant entre, −1 s'il sort, 0 sinon. Multipliée par les énergies, elle doit donner zéro. Multipliée par les exergies, elle donne l'exergie détruite dans chaque unité, qui n'est jamais négative.`,
        it: R`Con 9 unità e 19 correnti conviene scrivere i bilanci come matrici. Ogni riga della matrice di incidenza $A$ è un'unità, ogni colonna una corrente: +1 se la corrente entra, −1 se esce, 0 altrimenti. Moltiplicata per le energie deve dare zero. Moltiplicata per le exergie dà l'exergia distrutta in ogni unità, che non è mai negativa.`,
      },
      eq: [R`A\cdot\mathbf{H}=\mathbf{0}\,,\qquad A\cdot\mathbf{E}=\boldsymbol{\Psi}\ge\mathbf{0}\,,\qquad \Psi=T_0\,\dot S_{gen}`],
    },
    {
      title: { en: 'Where useful work is lost', fr: 'Où se perd le travail utile', it: 'Dove si perde lavoro utile' },
      body: {
        en: R`Of the 1915 kW supplied, only 324 end up in the product: the exergy efficiency is 16.9%. The other 1591 kW are destroyed. The first culprit is not a machine but the cooler after the second compressor: it receives nitrogen at 250 °C and throws that heat away. Then come the expander, through friction, and the recovery exchanger, through the 35 °C between its two streams.`,
        fr: R`Sur les 1915 kW fournis, seuls 324 se retrouvent dans le produit : le rendement exergétique est de 16,9 %. Les 1591 kW restants sont détruits. Le premier responsable n'est pas une machine, mais le refroidisseur après le second compresseur : il reçoit de l'azote à 250 °C et rejette cette chaleur. Viennent ensuite le détendeur, par frottement, et l'échangeur récupérateur, à cause des 35 °C entre ses deux courants.`,
        it: R`Dei 1915 kW forniti solo 324 finiscono nel prodotto: l'efficienza exergetica è del 16,9%. Gli altri 1591 kW vengono distrutti. Il primo responsabile non è una macchina, ma il refrigeratore dopo il secondo compressore: riceve azoto a 250 °C e butta via quel calore. Seguono l'espansore, per attrito, e lo scambiatore di recupero, per i 35 °C tra le sue due correnti.`,
      },
      eq: [R`\eta_{ex}=\frac{W_{min}}{W_{net}}=\frac{324}{1915}=16.9\%\,,\qquad w=\frac{W_{net}}{\dot m_{\mathrm{LNG}}}=6.04\ \mathrm{MJ/kg}`],
      table: {
        head: [{ en: 'Unit', fr: 'Unité', it: 'Unità' }, { en: 'Power or heat, kW', fr: 'Puissance ou chaleur, kW', it: 'Potenza o calore, kW' }, { en: 'Exergy destroyed, kW', fr: 'Exergie détruite, kW', it: 'Exergia distrutta, kW' }],
        rows: [
          ['COMP-1', '776', '124'], ['COOL-1', '503', '68'], ['COMP-2', '1652', '198'], ['COOL-2', '1652', '450'], ['HX-1', '1115', '261'],
          ['EXP', '559', '319'], ['HX-2', '286', '160'], ['COMP-3', '46', '8'], ['COOL-3', '35', '4'],
        ],
        mark: 3,
      },
      bars: [
        { label: { en: 'Cooler after stage 2', fr: 'Refroidisseur, étage 2', it: 'Refrigeratore, stadio 2' }, value: 28 },
        { label: { en: 'Expander', fr: 'Détendeur', it: 'Espansore' }, value: 20 },
        { label: { en: 'Recovery exchanger', fr: 'Échangeur récupérateur', it: 'Scambiatore di recupero' }, value: 16 },
        { label: { en: 'Compressor 2', fr: 'Compresseur 2', it: 'Compressore 2' }, value: 12 },
        { label: { en: 'Cryogenic exchanger', fr: 'Échangeur cryogénique', it: 'Scambiatore criogenico' }, value: 10 },
        { label: { en: 'Compressor 1', fr: 'Compresseur 1', it: 'Compressore 1' }, value: 8 },
      ],
    },
    {
      title: { en: 'A first improvement', fr: 'Une première amélioration', it: 'Un primo miglioramento' },
      body: {
        en: R`The ranking points to an easy fix. The first stage multiplies the pressure by 2.4, the second by 4.5: the second does most of the work, and its gas comes out very hot. Moving the intermediate pressure from 12.1 to about 20 bar balances the two stages. Nothing changes in the cold part, the discharge temperature falls from 250 to about 171 °C and the net power drops by 90 kW, almost 5%. After that, the losses to attack are the ones in the expander and in HX-1.`,
        fr: R`Ce classement suggère une correction simple. Le premier étage multiplie la pression par 2,4, le second par 4,5 : le second fait l'essentiel du travail et son gaz sort très chaud. Porter la pression intermédiaire de 12,1 à environ 20 bar équilibre les deux étages. Rien ne change dans la partie froide, la température de refoulement passe de 250 à environ 171 °C et la puissance nette baisse de 90 kW, presque 5 %. Ensuite, il faut s'attaquer aux pertes du détendeur et de HX-1.`,
        it: R`Questa classifica suggerisce una correzione semplice. Il primo stadio moltiplica la pressione per 2,4, il secondo per 4,5: il secondo fa gran parte del lavoro e il suo gas esce molto caldo. Portare la pressione intermedia da 12,1 a circa 20 bar bilancia i due stadi. Nella parte fredda non cambia nulla, la temperatura di mandata scende da 250 a circa 171 °C e la potenza netta cala di 90 kW, quasi il 5%. Dopo, le perdite da affrontare sono quelle dell'espansore e di HX-1.`,
      },
      table: {
        head: [{ en: 'Intermediate pressure', fr: 'Pression intermédiaire', it: 'Pressione intermedia' }, { en: 'Net power, kW', fr: 'Puissance nette, kW', it: 'Potenza netta, kW' }, { en: 'Lost in COOL-2, kW', fr: 'Perte dans COOL-2, kW', it: 'Perdita in COOL-2, kW' }],
        rows: [['12.1 bar', '1915', '450'], ['16 bar', '1845', '303'], ['20 bar', '1825', '209'], ['25 bar', '1839', '133']],
        mark: 2,
      },
    },
    {
      title: { en: 'From exergy to money', fr: "De l'exergie à l'argent", it: "Dall'exergia ai soldi" },
      body: {
        en: R`Exergoeconomics gives a cost to every stream. For each unit, the cost of what leaves equals the cost of what enters plus the share of the investment, spread over the plant life with the capital recovery factor $CRF$. Two indicators then guide the design: $\dot C_D$, the cost of the exergy destroyed, and $f$, the weight of the investment. A low $f$ says that it pays to buy a better unit, a high one that a cheaper unit would do. As an order of magnitude, at 8000 hours a year and 127 €/MWh, electricity alone costs about 0.21 € for each kilogram of bio-LNG, before the investment.`,
        fr: R`L'exergoéconomie attribue un coût à chaque courant. Pour chaque unité, le coût de ce qui sort égale le coût de ce qui entre plus la part de l'investissement, répartie sur la vie de l'installation avec le facteur d'annuité $CRF$. Deux indicateurs guident ensuite la conception : $\dot C_D$, le coût de l'exergie détruite, et $f$, le poids de l'investissement. Un $f$ faible dit qu'il est rentable d'acheter un meilleur appareil, un $f$ élevé qu'un appareil moins cher suffirait. Comme ordre de grandeur, à 8000 heures par an et 127 €/MWh, l'électricité seule coûte environ 0,21 € par kilogramme de bio-GNL, avant l'investissement.`,
        it: R`L'exergoeconomia assegna un costo a ogni corrente. Per ogni unità, il costo di ciò che esce è uguale al costo di ciò che entra più la quota dell'investimento, distribuita sulla vita dell'impianto con il fattore di recupero del capitale $CRF$. Due indicatori guidano poi il progetto: $\dot C_D$, il costo dell'exergia distrutta, e $f$, il peso dell'investimento. Un $f$ basso dice che conviene comprare un'unità migliore, uno alto che ne basterebbe una più economica. Come ordine di grandezza, con 8000 ore all'anno e 127 €/MWh, la sola elettricità costa circa 0,21 € per ogni chilogrammo di bio-GNL, prima dell'investimento.`,
      },
      eq: [
        R`\sum\dot C_{out}=\sum\dot C_{in}+\dot Z\,,\qquad \dot Z=\frac{TCI\cdot CRF}{3600\,h_{eq}}\,,\qquad CRF=\frac{i(1+i)^n}{(1+i)^n-1}`,
        R`\dot C_D=c_F\,\Psi\,,\qquad f=\frac{\dot Z}{\dot Z+\dot C_D}`,
      ],
    },
    {
      title: { en: 'Limits of the model', fr: 'Limites du modèle', it: 'Limiti del modello' },
      body: {
        en: R`Treating nitrogen as an ideal gas is acceptable when it is warm, less so at 55 bar and −103 °C. With real properties the expander would end at about −179 °C with around 5% of liquid, which some expanders do not tolerate. Pressure drops and heat leaks are also left out. The next version should use a real-gas equation such as Peng–Robinson and a wider temperature gap in the cold exchanger.`,
        fr: R`Traiter l'azote comme un gaz parfait est acceptable quand il est tiède, moins à 55 bar et −103 °C. Avec les propriétés réelles, le détendeur finirait à environ −179 °C avec autour de 5 % de liquide, ce que certains détendeurs ne supportent pas. Les pertes de charge et les entrées de chaleur sont aussi négligées. La prochaine version devrait utiliser une équation de gaz réel comme Peng–Robinson et un écart de température plus grand dans l'échangeur froid.`,
        it: R`Trattare l'azoto come gas ideale è accettabile quando è tiepido, meno a 55 bar e −103 °C. Con le proprietà reali l'espansore finirebbe a circa −179 °C con intorno al 5% di liquido, che alcuni espansori non tollerano. Sono trascurate anche le perdite di carico e le entrate di calore. La prossima versione dovrebbe usare un'equazione per gas reali come Peng–Robinson e una distanza di temperatura maggiore nello scambiatore freddo.`,
      },
    },
  ],
}
