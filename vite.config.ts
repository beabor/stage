import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
// base './' = percorsi relativi: funziona su GitHub Pages, Netlify e Vercel senza modifiche
export default defineConfig({ base: './', plugins: [react()] })
