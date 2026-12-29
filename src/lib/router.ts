import { useEffect, useState } from 'react'
/** Router minimo basato su #pagina: funziona su qualsiasi hosting senza configurazione. */
const read = () => window.location.hash.replace(/^#/, '') || 'home'
export function useRoute() {
  const [route, setRoute] = useState(read)
  useEffect(() => {
    const on = () => { setRoute(read()); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return route
}
/** Percorso di un file dentro public/ */
export const asset = (p: string) => import.meta.env.BASE_URL + p
