import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { site, type Lang, type StyleName, type T } from '../data/profile'

interface Ctx { lang: Lang; setLang: (l: Lang) => void; style: StyleName; setStyle: (s: StyleName) => void; t: (x: T) => string }
const Context = createContext<Ctx>(null!)
export const useApp = () => useContext(Context)

/** Gli stili 'verde' e 'galleria' hanno la stessa impaginazione e colori diversi */
export const isGallery = (s: StyleName) => s === 'verde' || s === 'galleria'

function applyStyle(s: StyleName) { document.documentElement.dataset.style = s; document.documentElement.dataset.layout = isGallery(s) ? 'galleria' : 'classico' }
applyStyle(site.style) // subito, per evitare un lampo con i colori di base

const LANGS: Lang[] = ['en', 'fr', 'it']
function stored(key: string) { try { return localStorage.getItem(key) } catch { return null } }
function store(key: string, v: string) { try { localStorage.setItem(key, v) } catch { /* storage non disponibile */ } }

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    const s = stored('lang') as Lang | null
    return s && LANGS.includes(s) ? s : site.defaultLang
  })
  const [style, setStyle] = useState<StyleName>(site.style)
  useEffect(() => { document.documentElement.lang = lang }, [lang])
  useEffect(() => { applyStyle(style) }, [style])
  const setLang = (l: Lang) => { setLangState(l); store('lang', l) }
  // Fallback: se manca la traduzione si usa l'inglese
  const t = (x: T) => x[lang] || x.en
  return <Context.Provider value={{ lang, setLang, style, setStyle, t }}>{children}</Context.Provider>
}
