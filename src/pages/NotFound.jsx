import PageHero from '../components/PageHero.jsx'

export default function NotFound() {
  return (
    <div className="bg-white">
      <PageHero title="Halaman Tidak Ditemukan" subtitle="Maaf, halaman yang Anda cari tidak tersedia atau telah dipindahkan." />
      <section className="py-16 bg-bg-soft">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 text-center">
          <div className="font-display font-extrabold text-8xl text-primary mb-4">404</div>
          <h1 className="font-display font-bold text-2xl text-dark mb-3">Halaman Tidak Ditemukan</h1>
          <p className="text-muted text-[15px] mb-8 max-w-md mx-auto">Maaf, halaman yang Anda cari tidak tersedia atau telah dipindahkan.</p>
          <a href="/" className="inline-block btn-grad-green text-white font-display font-bold text-sm px-6 py-3 rounded-2xl hover:bg-grad-green transition">Kembali ke Beranda</a>
        </div>
      </section>
    </div>
  )
}