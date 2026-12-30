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
| Metodo ed equazioni dei progetti (LaTeX) | `src/data/method.ts` |
| Menu, pulsanti, didascalie | `src/data/ui.ts` |
| Simulazioni: cursori, valori iniziali | `src/lib/labs.ts` |
| Simulazioni: formule | `src/lib/models.ts` |
| Colori e caratteri | `src/styles.css` (prime righe) |

Cerca `TODO` in `profile.ts`: segna ogni punto in cui mancano numeri o immagini.

### Impostazioni rapide (`site` in `profile.ts`)

- `style`: `'verde'` (predefinito), `'galleria'`, `'bordeaux'`, `'editoriale'` o `'notte'`. Con `npm run dev` puoi confrontarli dal selettore in basso a destra, che non compare nel sito pubblicato.
- `showCompanyPage: false` toglie la pagina "For Syntetica" e tutti i link che ci portano. Utile per altre candidature.

- `companyLinks`: `false` toglie la pagina Syntetica da menu e home, ma chi ha il link `#syntetica` la apre comunque. `true` la rimette in vista.

### Immagini e CV

- **Immagini dei progetti**: `public/projects/`. Poi nel progetto: `image: 'projects/biomethane.png'`. Altre immagini vanno in `gallery`. Senza immagine compare un'illustrazione.
- **Principio fisico**: `principle: { name, text }`, il nome della legge e una spiegazione breve.
- **Molecole**: si trovano in `src/components/Molecule.tsx`. Quale appare in quale progetto si decide in cima a `src/pages/ProjectDetail.tsx`.
- **Grandezze**: `quantities: [{ name, why, value }]`, cioè nome della grandezza, significato fisico e valore, ognuno in tre lingue. Se è vuoto, la sezione non compare.
- **CV**: sostituisci `public/cv.pdf` e l'anteprima `public/cv-preview.png` (uno screenshot della pagina).

### Aggiungere un progetto

Copia un blocco `{ id: ... }` in `projects`, cambia `id` (solo lettere minuscole, numeri e trattini) e i testi. Il campo `lab` sceglie la simulazione: `exchanger`, `liquefaction`, `wind`, `hvac`, `ergun`, `joint`, `diffusion`, `plate`, `methanator`, `solar`.

## 3. Pubblicarlo

### GitHub + Netlify (consigliato: ogni modifica aggiorna il sito)

1. Su https://github.com/new crea un repository, es. `portfolio`
2. Scegli *uploading an existing file* e trascina **tutto il contenuto** di questa cartella (non `node_modules` né `dist`), poi *Commit changes*
3. Su https://app.netlify.com scegli *Add new project → Import an existing project → GitHub* e il repository. Le impostazioni arrivano da `netlify.toml`
4. Per modificare: apri il repository e premi il tasto **`.`** (punto). Si apre VS Code nel browser. Modifica, poi *Source Control → Commit & Push*

### Netlify Drop (senza GitHub)

`npm run build`, poi trascina la cartella `dist` su https://app.netlify.com/drop e registrati per tenere il sito.

### GitHub Pages

Copia `extra/github-pages-deploy.yml` in `.github/workflows/deploy.yml`, poi *Settings → Pages → Source → GitHub Actions*.

### Vercel

Importa il repository da https://vercel.com/new. Vite viene riconosciuto da solo.

## 4. Link utili da inviare

- Sito: `https://.../`
- Pagina per Syntetica: `https://.../#syntetica`
- Un progetto: `https://.../#project-biomethane`

## 5. Privacy

Il sito mostra email e telefono. Il PDF del CV contiene anche la data di nascita. Un sito pubblico può essere letto da chiunque: se preferisci, togli questi dati dal PDF.
