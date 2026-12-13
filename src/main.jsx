import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { hydrateContent } from './lib/content.js'
import { LoadingScreen } from './components/LoadingOverlay.jsx'
import { withLoading } from './lib/loading.js'

const root = createRoot(document.getElementById('root'))

// Tampilkan loading dulu, lalu muat konten Supabase.
root.render(
  <StrictMode>
    <LoadingScreen text="Memuat website..." />
  </StrictMode>,
)

// Muat konten Supabase agar halaman menampilkan data terbaru.
withLoading('Memuat konten...', hydrateContent).catch(() => {}).finally(() => {
  root.render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
})
