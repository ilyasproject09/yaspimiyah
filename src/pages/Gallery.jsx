import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import { GALLERY_DIVISIONS } from '../data/gallery.js'

export default function Gallery() {
  const [active, setActive] = useState('semua')
  const [preview, setPreview] = useState(null)

  const divisions = active === 'semua' ? GALLERY_DIVISIONS : GALLERY_DIVISIONS.filter((d) => d.id === active)

  return (
    <div className="bg-white">
      <PageHero badge="GALERI FOTO" title="Galeri Foto & Album" subtitle="Dokumentasi kegiatan dan momen berharga YASPIMIYAH dari setiap divisi pendidikan." image="/Assets/2.png" />

      <section className="py-12 bg-bg-soft">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 space-y-10">
          {/* Filter divisi */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setActive('semua')}
              className={`px-4 py-2 rounded-2xl text-xs font-semibold transition ${active === 'semua' ? 'btn-grad-green text-white' : 'bg-white text-dark border border-border hover:bg-bg-soft'}`}
            >
              Semua Divisi
            </button>
            {GALLERY_DIVISIONS.map((d) => (
              <button
                key={d.id}
                onClick={() => setActive(d.id)}
                className={`px-4 py-2 rounded-2xl text-xs font-semibold transition ${active === d.id ? 'btn-grad-green text-white' : 'bg-white text-dark border border-border hover:bg-bg-soft'}`}
              >
                {d.name}
              </button>
            ))}
          </div>

          {divisions.map((d) => (
            <div key={d.id}>
              <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
                <div>
                  <h2 className="font-display font-bold text-xl text-dark">{d.title}</h2>
                  <p className="text-xs text-muted mt-1 max-w-2xl">{d.description}</p>
                </div>
                <span className="text-xs text-muted">{d.photos.length} foto</span>
              </div>
              {d.photos.length === 0 ? (
                <p className="rounded-2xl border border-border bg-white px-4 py-8 text-center text-sm text-muted">Belum ada foto di divisi ini.</p>
              ) : (
                <>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {d.photos.map((photo) => (
                  <button
                    key={photo.src + photo.title}
                    onClick={() => setPreview({ ...photo, division: d.name })}
                    className="group relative aspect-square rounded-2xl overflow-hidden bg-bg-card border border-border text-left"
                  >
                    <img src={photo.src} alt={photo.title} className="w-full h-full object-cover group-hover:scale-105 transition" />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-3">
                      <div className="text-white text-xs font-semibold line-clamp-1">{photo.title}</div>
                    </div>
                  </button>
                ))}
              </div>
                </>
              )}
              {d.unitSlug && (
                <div className="mt-4">
                  <Link to={`/unit/${d.unitSlug}`} className="text-primary font-display font-bold text-xs hover:gap-3 inline-flex items-center gap-2">
                    Lihat profil unit {d.name}
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  </Link>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {preview && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4" onClick={() => setPreview(null)}>
          <div className="max-w-4xl w-full bg-white rounded-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <img src={preview.src} alt={preview.title} className="w-full max-h-[70vh] object-contain bg-black" />
            <div className="p-5 flex items-start justify-between gap-4">
              <div>
                <div className="text-[11px] text-primary font-bold tracking-widest uppercase">{preview.division}</div>
                <div className="font-display font-bold text-lg text-dark mt-1">{preview.title}</div>
                <p className="text-sm text-muted mt-1">{preview.description}</p>
              </div>
              <button onClick={() => setPreview(null)} aria-label="Tutup" className="w-9 h-9 rounded-full bg-bg-soft border border-border flex items-center justify-center shrink-0">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 18L18 6M6 6l12 12"/></svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
