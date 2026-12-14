import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import { NEWS, CATEGORIES } from '../data/news.js'

const PAGE_SIZE = 6

export default function NewsIndex() {
  const [category, setCategory] = useState('Semua')
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => {
    let list = NEWS
    if (category !== 'Semua') list = list.filter(n => n.category === category)
    if (query.trim()) {
      const q = query.toLowerCase()
      list = list.filter(n => n.title.toLowerCase().includes(q) || n.excerpt.toLowerCase().includes(q))
    }
    return list
  }, [category, query])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const start = (currentPage - 1) * PAGE_SIZE
  const pageItems = filtered.slice(start, start + PAGE_SIZE)

  const featured = NEWS[0]

  return (
    <div className="bg-white">
      <PageHero badge="PUSAT INFORMASI" title="Berita & Warta Yayasan" subtitle="Kumpulan kabar terbaru, liputan kegiatan santri, dan pengumuman resmi Yayasan Pendidikan Islam Miftahul Hidayah." />

      <section className="py-12 bg-bg-soft">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 space-y-8">
          {/* Featured */}
          {featured && (
          <Link to={`/berita/${featured.slug}`} className="grid lg:grid-cols-[708px_1fr] gap-0 bg-white rounded-3xl border border-border overflow-hidden shadow-sm hover:shadow-md transition block">
            <div className="relative bg-bg-card">
              <img src={featured.image} alt={featured.title} className="w-full h-full object-cover min-h-[320px]" />
              <span className="absolute top-4 left-4 btn-grad-accent text-accent-dark text-[11px] font-bold px-3 py-1 rounded-full">Warta Utama</span>
            </div>
            <div className="p-8 flex flex-col gap-4">
              <div className="flex items-center gap-3 text-xs text-muted">
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
                {featured.dateLabel}
                <span>•</span>
                <span className="text-primary font-bold">{featured.category}</span>
              </div>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-dark leading-tight">{featured.title}</h2>
              <p className="text-muted text-[15px] leading-relaxed">{featured.excerpt}</p>
              <span className="self-start inline-flex items-center gap-2 btn-grad-green text-white text-xs font-display font-bold px-5 py-2.5 rounded-2xl hover:bg-grad-green transition">
                Baca Selengkapnya
              </span>
            </div>
          </Link>
          )}

          {/* Search & Filter */}
          <div className="bg-white rounded-2xl border border-border p-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 bg-bg-soft/40 rounded-2xl px-4 py-2.5 w-full max-w-sm">
              <svg className="w-4 h-4 text-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              <input
                value={query}
                onChange={e => { setQuery(e.target.value); setPage(1) }}
                placeholder="Cari judul berita atau kata kunci..."
                className="bg-transparent outline-none text-sm flex-1 placeholder:text-gray-400"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map(c => (
                <button
                  key={c}
                  onClick={() => { setCategory(c); setPage(1) }}
                  className={`px-3.5 py-1.5 rounded-2xl text-xs font-semibold transition ${category === c ? 'btn-grad-green text-white' : 'bg-bg-soft text-dark hover:bg-border'}`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Grid */}
          {pageItems.length === 0 ? (
            <div className="text-center py-12 text-muted">Tidak ada berita yang cocok.</div>
          ) : (
            <div className="grid md:grid-cols-3 gap-8">
              {pageItems.map(n => (
                <Link key={n.id} to={`/berita/${n.slug}`} className="bg-white rounded-2xl border border-border overflow-hidden shadow-sm flex flex-col hover:shadow-md transition">
                  <div className="relative h-48 bg-bg-card">
                    <img src={n.image} alt={n.title} className="w-full h-full object-cover" />
                    <span className={`absolute top-3 left-3 ${n.tagColor} text-white text-[11px] font-bold px-3 py-1 rounded-full ${n.tagText || ''}`}>{n.category}</span>
                  </div>
                  <div className="p-6 flex flex-col gap-2 flex-1">
                    <div className="text-xs text-muted">{n.dateLabel}</div>
                    <h3 className="font-display font-bold text-lg text-dark leading-snug">{n.title}</h3>
                    <p className="text-sm text-muted leading-relaxed flex-1">{n.excerpt}</p>
                    <div className="pt-4 mt-2 border-t border-border flex items-center justify-between">
                      <span className="text-primary font-bold text-xs">Baca Selengkapnya →</span>
                      <span className="text-xs text-muted">{n.author}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* Pagination */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
            <div className="text-xs text-muted">Menampilkan {filtered.length === 0 ? 0 : start + 1}–{Math.min(start + PAGE_SIZE, filtered.length)} dari {filtered.length} warta</div>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="px-3 py-1.5 rounded-2xl text-xs text-muted disabled:opacity-40 hover:bg-bg-soft"
              >
                Sebelumnya
              </button>
              {Array.from({ length: totalPages }).map((_, i) => {
                const p = i + 1
                return (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    className={`w-8 h-8 rounded-2xl text-xs font-bold ${p === currentPage ? 'btn-grad-green text-white' : 'text-dark hover:bg-bg-soft'}`}
                  >
                    {p}
                  </button>
                )
              })}
              <button
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="px-3 py-1.5 rounded-2xl text-xs text-dark font-semibold disabled:opacity-40 hover:bg-bg-soft"
              >
                Berikutnya
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}