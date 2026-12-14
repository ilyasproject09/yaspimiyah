import { useState } from 'react'
import PageHero from '../components/PageHero.jsx'
import { VIDEOS } from '../data/videos.js'
import { youtubeEmbedUrl, youtubeThumbnailUrl } from '../lib/youtube.js'

export default function Video() {
  const [active, setActive] = useState('semua')
  const [playing, setPlaying] = useState(null)

  // Divisi diambil dari data video, urut sesuai kemunculan pertama.
  const divisions = Array.from(new Set(VIDEOS.map((video) => video.division || 'Yayasan')))
  const groups = divisions
    .filter((name) => active === 'semua' || active === name)
    .map((name) => ({ name, list: VIDEOS.filter((video) => (video.division || 'Yayasan') === name) }))
    .filter((group) => group.list.length > 0)

  const videoCard = (video) => {
    const thumbnail = video.thumbnail || youtubeThumbnailUrl(video.file)
    return (
    <div key={video.id} className="bg-white rounded-2xl border border-border overflow-hidden shadow-sm">
      <button onClick={() => setPlaying(video)} className="relative block w-full aspect-video bg-bg-card">
        {thumbnail ? (
          <img src={thumbnail} alt={video.title} className="w-full h-full object-cover" />
        ) : video.file ? (
          <video src={video.file} preload="metadata" muted playsInline className="w-full h-full object-cover" />
        ) : null}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center shadow hover:scale-105 transition">
            <svg className="w-5 h-5 text-primary ml-0.5" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
          </span>
        </div>
      </button>
      <div className="p-4">
        <div className="text-[10px] font-bold text-primary tracking-widest uppercase">{video.division}</div>
        <div className="font-display font-bold text-sm text-dark mt-1">{video.title}</div>
        <p className="text-xs text-muted mt-1 line-clamp-2">{video.description}</p>
      </div>
    </div>
    )
  }

  return (
    <div className="bg-white">
      <PageHero badge="DOKUMENTASI" title="Video Dokumentasi Yayasan" subtitle="Rekaman kegiatan, kajian, dan momen penting YASPIMIYAH." image="/Assets/2.png" />
      <section className="py-12 bg-bg-soft">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 space-y-10">
          {VIDEOS.length === 0 ? (
            <p className="text-center py-12 text-muted">Belum ada video.</p>
          ) : (
            <>
              {/* Filter divisi */}
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setActive('semua')}
                  className={`px-4 py-2 rounded-2xl text-xs font-semibold transition ${active === 'semua' ? 'btn-grad-green text-white' : 'bg-white text-dark border border-border hover:bg-bg-soft'}`}
                >
                  Semua Divisi
                </button>
                {divisions.map((name) => (
                  <button
                    key={name}
                    onClick={() => setActive(name)}
                    className={`px-4 py-2 rounded-2xl text-xs font-semibold transition ${active === name ? 'btn-grad-green text-white' : 'bg-white text-dark border border-border hover:bg-bg-soft'}`}
                  >
                    {name}
                  </button>
                ))}
              </div>

              {groups.map((group) => (
                <div key={group.name}>
                  <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
                    <h2 className="font-display font-bold text-xl text-dark">{group.name}</h2>
                    <span className="text-xs text-muted">{group.list.length} video</span>
                  </div>
                  <div className="grid md:grid-cols-3 gap-6">
                    {group.list.map(videoCard)}
                  </div>
                </div>
              ))}

              {groups.length === 0 && (
                <p className="rounded-2xl border border-border bg-white px-4 py-8 text-center text-sm text-muted">
                  Belum ada video di divisi ini.
                </p>
              )}
            </>
          )}
        </div>
      </section>

      {playing && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4" onClick={() => setPlaying(null)}>
          <div className="w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-3">
              <div className="text-white font-display font-bold">{playing.title}</div>
              <button onClick={() => setPlaying(null)} aria-label="Tutup" className="text-white/80 hover:text-white text-sm">Tutup ✕</button>
            </div>
            {youtubeEmbedUrl(playing.file) ? (
              <div className="aspect-video w-full overflow-hidden rounded-2xl bg-black">
                <iframe
                  src={youtubeEmbedUrl(playing.file)}
                  title={playing.title}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            ) : (
              <video src={playing.file} controls autoPlay playsInline className="w-full rounded-2xl bg-black max-h-[75vh]" />
            )}
          </div>
        </div>
      )}
    </div>
  )
}
