import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Component } from 'react'
import MainLayout from './layouts/MainLayout.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'
import Home from './pages/Home.jsx'
import Profile from './pages/Profile.jsx'
import UnitDetail from './pages/UnitDetail.jsx'
import Structure from './pages/Structure.jsx'
import NewsIndex from './pages/NewsIndex.jsx'
import NewsDetail from './pages/NewsDetail.jsx'
import ActivityIndex from './pages/ActivityIndex.jsx'
import ActivityDetail from './pages/ActivityDetail.jsx'
import Video from './pages/Video.jsx'
import Gallery from './pages/Gallery.jsx'
import Contact from './pages/Contact.jsx'
import Search from './pages/Search.jsx'
import Donate from './pages/Donate.jsx'
import NotFound from './pages/NotFound.jsx'
import LoadingOverlay from './components/LoadingOverlay.jsx'

// Jika satu halaman gagal tampil, tampilkan pesan, bukan layar hitam/kosong.
// Error asli tetap tercatat di console browser untuk diperiksa.
class AppErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error) {
    console.error('Halaman website gagal tampil:', error)
  }

  render() {
    if (this.state.error) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-bg-soft px-6 text-center">
          <h1 className="mb-3 font-display text-xl font-bold text-dark">Halaman gagal dimuat</h1>
          <p className="mb-6 max-w-md text-sm text-muted">
            Ada data yang bentuknya tidak sesuai. Silakan muat ulang halaman. Jika masih gagal,
            kirim teks error dari console browser (F12).
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="rounded-2xl bg-grad-green px-5 py-3 text-sm font-bold text-white"
          >
            Muat Ulang
          </button>
        </div>
      )
    }
    return this.props.children
  }
}

export default function App() {
  return (
    <BrowserRouter>
      <AppErrorBoundary>
      <LoadingOverlay />
      <ScrollToTop />
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/profil" element={<Profile />} />
          <Route path="/unit/:slug" element={<UnitDetail />} />
          <Route path="/struktur" element={<Structure />} />
          <Route path="/berita" element={<NewsIndex />} />
          <Route path="/berita/:slug" element={<NewsDetail />} />
          <Route path="/kegiatan" element={<ActivityIndex />} />
          <Route path="/kegiatan/:slug" element={<ActivityDetail />} />
          <Route path="/video" element={<Video />} />
          <Route path="/galeri" element={<Gallery />} />
          <Route path="/kontak" element={<Contact />} />
          <Route path="/donasi" element={<Donate />} />
          <Route path="/cari" element={<Search />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
      </AppErrorBoundary>
    </BrowserRouter>
  )
}
