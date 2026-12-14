import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import { ACTIVITIES, ACTIVITY_CATEGORIES } from '../data/activities.js'

const FILTERS = [
  { id: 'semua', label: 'Semua Kegiatan' },
  { id: 'upcoming', label: 'Mendatang (Upcoming)' },
  { id: 'done', label: 'Telah Terlaksana' },
]

const TABS = ACTIVITY_CATEGORIES

export default function ActivityIndex() {
  const [filter, setFilter] = useState('semua')
  const [category, setCategory] = useState('Semua')

  let list = ACTIVITIES
  if (filter !== 'semua') list = list.filter((a) => a.status === filter)
  if (category !== 'Semua') list = list.filter((a) => a.category === category)

  return (
    <div className="bg-white">
      <PageHero badge="AGENDA LEMBAGA" title="Kegiatan & Program Yayasan" subtitle="Jadwal kegiatan akademik, kajian keislaman, program sosial, dan pembinaan santri di lingkungan YASPIMIYAH." image="/Assets/pesantren/1.jpg" />

      <section className="py-12 bg-bg-soft">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {FILTERS.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setFilter(f.id)}
                  className={`px-4 py-2 rounded-2xl text-xs font-semibold transition ${filter === f.id ? 'btn-grad-green text-white' : 'bg-white text-dark border border-border hover:bg-bg-soft'}`}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <div className="text-xs text-muted">Total {list.length} agenda</div>
          </div>

          <div className="flex flex-wrap gap-2">
            {TABS.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`px-3 py-1.5 rounded-full text-[11px] font-semibold transition ${category === c ? 'bg-primary/10 text-primary' : 'bg-white text-muted border border-border hover:text-primary'}`}
              >
                {c}
              </button>
            ))}
          </div>

          {list.length === 0 ? (
            <div className="text-center py-12 text-muted text-sm">Belum ada kegiatan pada filter ini.</div>
          ) : (
            <div className="grid md:grid-cols-2 gap-8">
              {list.map((e) => (
                <article key={e.id} className="bg-white rounded-3xl border border-border overflow-hidden shadow-sm flex flex-col">
                  <div className="relative h-56 bg-bg-card">
                    <img src={e.image} alt={e.title} className="w-full h-full object-cover" />
                    <span className={`absolute top-4 left-4 ${e.badgeColor} text-white text-[11px] font-bold px-3 py-1 rounded-full`}>{e.category}</span>
                    <span className="absolute top-4 right-4 bg-white/90 text-dark text-[10px] font-bold px-2.5 py-1 rounded-full">
                      {e.status === 'upcoming' ? 'Mendatang' : 'Terlaksana'}
                    </span>
                  </div>
                  <div className="p-6 flex flex-col gap-3 flex-1">
                    <div className="flex flex-wrap items-center gap-4 text-xs">
                      <span className="flex items-center gap-1.5 text-primary font-semibold">
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
                        {e.dateLabel}
                      </span>
                      <span className="flex items-center gap-1.5 text-muted">
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
                        {e.time}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-lg text-dark leading-snug">{e.title}</h3>
                    <p className="text-sm text-muted leading-relaxed">{e.excerpt}</p>
                    <div className="flex items-center gap-1.5 text-xs text-muted">
                      <svg className="w-3.5 h-3.5 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
                      {e.location}
                    </div>
                    <div className="pt-4 mt-auto border-t border-border flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold px-3 py-1 rounded-full bg-bg-warm text-accent-dark">{e.tag}</span>
                      <Link to={`/kegiatan/${e.slug}`} className="btn-grad-green text-white text-xs font-bold px-4 py-2 rounded-2xl hover:bg-grad-green transition">Detail Kegiatan →</Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
