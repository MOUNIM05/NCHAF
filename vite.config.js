import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import contactHandler from './api/contact.js'

function contactApi() {
  const middleware = (req, res, next) => {
    if (req.url?.split('?')[0] !== '/api/contact') return next()
    let raw = ''
    let oversized = false
    req.setEncoding('utf8')
    req.on('data', chunk => { if (!oversized) raw += chunk; if (Buffer.byteLength(raw) > 12000) { oversized = true; raw = '' } })
    req.on('end', async () => {
      if (oversized) { res.statusCode = 413; res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify({ok: false, message: 'Le message est trop long.'})); return }
      req.body = raw
      res.status = status => { res.statusCode = status; return res }
      res.json = value => res.end(JSON.stringify(value))
      try { await contactHandler(req, res) }
      catch { if (!res.writableEnded) { res.status(500).json({ok: false, message: 'Une erreur est survenue. Votre message n’a pas été envoyé.'}) } }
    })
  }
  return {name: 'nchaf-contact-api', configureServer(server) { server.middlewares.use(middleware) }, configurePreviewServer(server) { server.middlewares.use(middleware) }}
}

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, process.cwd(), '')
  for (const key of ['RESEND_API_KEY', 'CONTACT_TO', 'CONTACT_FROM']) if (env[key]) process.env[key] = env[key]
  return {plugins: [react(), contactApi()], base: '/', build: {rollupOptions: {output: {
    manualChunks(id) {
      // Keep Vite's shared dynamic-import helper out of the lazy Three.js chunk.
      if (id.includes('vite/preload-helper')) return 'preload-runtime'
      if (/node_modules[\\/](react[\\/]|react-dom[\\/]|scheduler[\\/])/.test(id)) return 'react-vendor'
      if (/node_modules[\\/]three[\\/]/.test(id)) return 'three-core'
      if (/node_modules[\\/](three|three-stdlib|@react-three|@pmndrs|@monogrid|camera-controls|maath|meshline)/.test(id)) return 'three-vendor'
      if (/node_modules[\\/](recharts|d3-|victory-vendor)/.test(id)) return 'charts-vendor'
    },
  }}}}
})
