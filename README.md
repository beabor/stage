# Portfolio di Beatrice Bortoli

Vite + React + TypeScript, nessun backend. EN / FR / IT.

## 1. Aprirlo in VS Code

1. Installa **Node.js LTS** (versione 22.12 o successiva) da https://nodejs.org
2. Estrai lo zip. In VS Code: *File → Apri cartella…* e scegli `portfolio`
3. *Terminale → Nuovo terminale*, poi:

```bash
npm install
npm run dev
```

Apri l'indirizzo che compare (di solito http://localhost:5173). Il sito si aggiorna a ogni salvataggio.

`npm run build` crea la versione da pubblicare in `dist/`. `npm run preview` la mostra in locale.
Non aprire `dist/index.html` con un doppio clic: il browser blocca gli script dei file locali.

## 2. Cosa modificare

| Cosa | Dove |
| --- | --- |
| Testi, progetti, lingue, link, competenze | `src/data/profile.ts` |
| Menu, pulsanti, didascalie | `src/data/ui.ts` |
| Simulazioni: cursori, valori iniziali | `src/lib/labs.ts` |
| Simulazioni: formule | `src/lib/models.ts` |
| Simulazione del serbatoio: solutore | `src/lib/tank.ts` (verifica: `npm run validate`, circa un minuto) |
| Colori e caratteri | `src/styles.css` (prime righe) |

Cerca `TODO` in `profile.ts`: segna ogni punto in cui mancano numeri o immagini.

### Impostazioni rapide (`site` in `profile.ts`)

- `style`: `'verde'` (predefinito), `'galleria'`, `'bordeaux'`, `'editoriale'` o `'notte'`. Con `npm run dev` puoi confrontarli dal selettore in basso a destra, che non compare nel sito pubblicato.
- `showCompanyPage: false` toglie la pagina "For Syntetica" e tutti i link che ci portano. Utile per altre candidature.

### Immagini e CV

- **Immagini dei progetti**: `public/projects/`. Poi nel progetto: `image: 'projects/biomethane.png'`. Altre immagini vanno in `gallery`. Senza immagine compare un'illustrazione.
- **Risultati**: `results: [{ value: '42 %', label: { en: '...', fr: '...', it: '...' } }]`. Se è vuoto, la sezione non compare.
- **CV**: sostituisci `public/cv.pdf` e l'anteprima `public/cv-preview.png` (uno screenshot della pagina).

### Aggiungere un progetto

Copia un blocco `{ id: ... }` in `projects`, cambia `id` (solo lettere minuscole, numeri e trattini) e i testi. Il campo `lab` sceglie la simulazione: `exchanger`, `liquefaction`, `wind`, `hvac`, `ergun`, `joint`, `transport`.

## 3. Pubblicarlo

### Netlify Drop (il più veloce, senza Git)

1. `npm run build` (nello zip `dist/` è già pronta)
2. Vai su https://app.netlify.com/drop e trascina la cartella `dist`
3. Accedi o registrati per tenere il sito, poi cambia il nome nelle impostazioni, es. `beatrice-bortoli.netlify.app`

Per aggiornarlo: nuovo `npm run build` e trascina di nuovo `dist` nella pagina *Deploys* del sito.

### GitHub Pages (gratis, si aggiorna da solo)

1. Crea su GitHub un repository pubblico chiamato `TUONOME.github.io`
2. Nel terminale:

```bash
git init -b main
git add .
git commit -m "Portfolio"
git remote add origin https://github.com/TUONOME/TUONOME.github.io.git
git push -u origin main
```

3. Su GitHub: *Settings → Pages → Source → GitHub Actions*
4. In *Actions* rilancia "Pubblica su GitHub Pages" se il primo avvio è fallito

Il sito è su `https://TUONOME.github.io`. Ogni `git push` lo aggiorna.

### Vercel

Carica il progetto su GitHub, poi importalo da https://vercel.com/new. Vite viene riconosciuto da solo.

## 4. Link utili da inviare

- Sito: `https://.../`
- Pagina per Syntetica: `https://.../#syntetica`
- Un progetto: `https://.../#project-biomethane`

## 5. Privacy

Il sito mostra email e telefono. Il PDF del CV contiene anche la data di nascita. Un sito pubblico può essere letto da chiunque: se preferisci, togli questi dati dal PDF.
