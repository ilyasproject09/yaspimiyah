import PageHero from '../components/PageHero.jsx'

export default function Search() {
  return (
    <div className="bg-white">
      <PageHero badge="PENCARIAN ARSIP" title="Pencarian Arsip Konten" subtitle="Temukan berita, kegiatan, dan artikel di arsip YASPIMIYAH." />
      <section className="py-12 bg-bg-soft">
        <div className="max-w-[1024px] mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-2xl border border-border p-4 flex items-center gap-3 mb-8">
            <svg className="w-5 h-5 text-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            <input className="flex-1 outline-none text-sm" placeholder="Ketik kata kunci..." />
            <button className="btn-grad-green text-white text-xs font-bold px-4 py-2 rounded-2xl hover:bg-grad-green transition">Cari</button>
          </div>
          <div className="text-sm text-muted">Hasil pencarian akan ditampilkan di sini.</div>
        </div>
      </section>
    </div>
  )
}