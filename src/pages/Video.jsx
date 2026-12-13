import { useState } from 'react'
import PageHero from '../components/PageHero.jsx'
import { VIDEOS } from '../data/videos.js'

export default function Video() {
  const [active, setActive] = useState(null)

  return (
    <div className="bg-white">
      <PageHero badge="DOKUMENTASI" title="Video Dokumentasi Yayasan" subtitle="Rekaman kegiatan, kajian, dan momen penting YASPIMIYAH." image="/Assets/2.png" />
      <section className="py-12 bg-bg-soft">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          {VIDEOS.length === 0 ? (
            <p className="text-center py-12 text-muted">Belum ada video.</p>
          ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {VIDEOS.map((v) => (
              <div key={v.id} className="bg-white rounded-2xl border border-border overflow-hidden shadow-sm">
                <button onClick={() => setActive(v)} className="relative block w-full aspect-video bg-bg-card">
                  {v.thumbnail ? (
                    <img src={v.thumbnail} alt={v.title} className="w-full h-full object-cover" />
                  ) : v.file ? (
                    <video src={v.file} preload="metadata" muted playsInline className="w-full h-full object-cover" />
                  ) : null}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center shadow hover:scale-105 transition">
                      <svg className="w-5 h-5 text-primary ml-0.5" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                    </span>
                  </div>
                </button>
                <div className="p-4">
                  <div className="text-[10px] font-bold text-primary tracking-widest uppercase">{v.division}</div>
                  <div className="font-display font-bold text-sm text-dark mt-1">{v.title}</div>
                  <p className="text-xs text-muted mt-1 line-clamp-2">{v.description}</p>
                </div>
              </div>
            ))}
          </div>
          )}
        </div>
      </section>

      {active && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4" onClick={() => setActive(null)}>
          <div className="w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-3">
              <div className="text-white font-display font-bold">{active.title}</div>
              <button onClick={() => setActive(null)} aria-label="Tutup" className="text-white/80 hover:text-white text-sm">Tutup ✕</button>
            </div>
            <video src={active.file} controls autoPlay className="w-full rounded-2xl bg-black max-h-[75vh]" />
          </div>
        </div>
      )}
    </div>
  )
}
