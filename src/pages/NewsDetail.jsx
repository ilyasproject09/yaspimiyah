import { useParams, Link, Navigate } from 'react-router-dom'
import { getNewsBySlug, getRelatedNews } from '../data/news.js'

export default function NewsDetail() {
  const { slug } = useParams()
  const news = getNewsBySlug(slug)
  if (!news) return <Navigate to="/berita" replace />

  const related = getRelatedNews(slug, 2)

  return (
    <div className="bg-white">
      <section className="py-10 bg-bg-soft">
        <div className="max-w-[1024px] mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-2 text-xs text-muted mb-6">
            <Link to="/" className="hover:text-primary">Beranda</Link><span>/</span>
            <Link to="/berita" className="hover:text-primary">Warta Berita</Link><span>/</span>
            <span className="text-dark font-medium truncate">{news.title}</span>
          </div>

          <div className="bg-white rounded-2xl border border-border p-8 shadow-sm">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className={`${news.tagColor} text-white text-[11px] font-bold px-3 py-1 rounded-full ${news.tagText || ''}`}>{news.category}</span>
              <span className="text-muted text-xs">•</span>
              <span className="text-muted text-xs">Waktu baca {news.readTime}</span>
            </div>
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl md:text-4xl text-dark leading-tight mb-6">{news.title}</h1>
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-border mb-6">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-primary/15 flex items-center justify-center text-primary font-bold text-sm">
                  {news.author.split(' ').map(w => w[0]).join('').slice(0,2).toUpperCase()}
                </div>
                <div>
                  <div className="font-display font-bold text-xs text-dark">{news.author}</div>
                  <div className="text-xs text-muted">{news.authorRole}</div>
                </div>
              </div>
              <div className="flex items-center gap-4 text-xs text-muted">
                <span className="flex items-center gap-1.5"><svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>{news.dateLabel}</span>
                <span className="flex items-center gap-1.5"><svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>{news.views.toLocaleString('id-ID')} Pembaca</span>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden mb-8">
              <img src={news.image} alt={news.title} className="w-full h-[240px] sm:h-[320px] md:h-[420px] object-cover" />
              <div className="bg-bg-soft px-4 py-3 text-xs text-muted">Dokumentasi: {news.title}.</div>
            </div>

            <div className="grid lg:grid-cols-[640px_290px] gap-8">
              <div>
                {news.content.map((p, i) => (
                  <p key={i} className={`${i === 0 ? 'font-bold text-lg' : 'text-[17px]'} leading-relaxed mb-5 ${i === 0 ? 'text-dark' : 'text-muted'}`}>
                    {p}
                  </p>
                ))}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-border">
                  <span className="font-display font-bold text-xs text-dark">Bagikan Berita Ini:</span>
                  <div className="flex gap-2">
                    <button className="px-3 py-1.5 rounded-2xl bg-gradient-to-br from-emerald-50 to-emerald-100 text-emerald-700 text-xs font-bold hover:bg-emerald-100 transition">WhatsApp</button>
                    <button className="px-3 py-1.5 rounded-2xl bg-blue-50 text-blue-700 text-xs font-bold hover:bg-blue-100 transition">Facebook</button>
                    <button className="px-3 py-1.5 rounded-2xl bg-slate-100 text-slate-700 text-xs font-bold hover:bg-slate-200 transition">Salin Tautan</button>
                  </div>
                </div>
              </div>

              <aside className="space-y-6">
                <div className="bg-white rounded-2xl border border-border p-6 shadow-sm">
                  <h3 className="font-display font-bold text-base text-dark mb-4">Warta Terkait</h3>
                  <div className="space-y-4">
                    {related.map(x => (
                      <Link key={x.slug} to={`/berita/${x.slug}`} className="flex gap-3 items-center hover:opacity-80 transition">
                        <img src={x.image} alt={x.title} className="w-16 h-16 rounded-2xl object-cover shrink-0" />
                        <div>
                          <div className="font-display font-bold text-xs text-dark leading-snug">{x.title}</div>
                          <div className="text-[11px] text-muted mt-1">{x.dateLabel}</div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
                <div className="rounded-2xl p-6 bg-gradient-to-br from-primary-dark via-primary to-primary-light text-white">
                  <h3 className="font-display font-bold text-base mb-2">Penerimaan Santri Baru</h3>
                  <p className="text-emerald-100 text-xs leading-relaxed mb-4">Pendaftaran tahun ajaran baru telah dibuka. Konsultasikan syarat dan beasiswa bersama admin kami.</p>
                  <a href="#" className="block text-center btn-grad-accent text-primary-dark text-xs font-bold px-4 py-2 rounded-2xl transition">Hubungi Panitia PSB</a>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}