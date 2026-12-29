import '@fontsource-variable/mona-sans/wdth.css'
import '@fontsource-variable/newsreader'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { AppProvider } from './lib/i18n'
import './styles.css'
import './galleria.css'
import './verde.css'

createRoot(document.getElementById('root')!).render(<StrictMode><AppProvider><App /></AppProvider></StrictMode>)
