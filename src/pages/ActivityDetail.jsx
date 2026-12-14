import { Link, Navigate, useParams } from 'react-router-dom'
import { getActivityBySlug } from '../data/activities.js'

export default function ActivityDetail() {
  const { slug } = useParams()
  const activity = getActivityBySlug(slug)
  if (!activity) return <Navigate to="/kegiatan" replace />

  return (
    <div className="bg-white">
      <section className="py-10 bg-bg-soft">
        <div className="max-w-[1024px] mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-2 text-xs text-muted mb-6">
            <Link to="/" className="hover:text-primary">Beranda</Link><span>/</span>
            <Link to="/kegiatan" className="hover:text-primary">Kegiatan</Link><span>/</span>
            <span className="text-dark font-medium truncate">{activity.title}</span>
          </div>

          <div className="bg-white rounded-2xl border border-border p-8 shadow-sm">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className={`${activity.badgeColor} text-white text-[11px] font-bold px-3 py-1 rounded-full`}>{activity.category}</span>
              <span className="text-muted text-xs">•</span>
              <span className="text-muted text-xs">{activity.division}</span>
              <span className="text-muted text-xs">•</span>
              <span className="text-muted text-xs">{activity.status === 'upcoming' ? 'Akan Datang' : 'Telah Terlaksana'}</span>
            </div>
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl md:text-4xl text-dark leading-tight mb-4">
              {activity.title}
            </h1>
            {activity.excerpt && (
              <p className="text-[17px] leading-relaxed text-muted mb-6">{activity.excerpt}</p>
            )}
            <div className="grid md:grid-cols-3 gap-4 mb-6 pb-6 border-b border-border">
              <div className="flex items-center gap-2 text-sm text-muted">
                <svg className="w-4 h-4 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
                {activity.dateLabel}
              </div>
              <div className="flex items-center gap-2 text-sm text-muted">
                <svg className="w-4 h-4 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
                {activity.time}
              </div>
              <div className="flex items-center gap-2 text-sm text-muted">
                <svg className="w-4 h-4 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
                {activity.location}
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden mb-8">
              <img src={activity.image} alt={activity.title} className="w-full h-[240px] sm:h-[320px] md:h-[420px] object-cover" />
            </div>

            <div className="max-w-3xl">
              {activity.content.map((p) => (
                <p key={p.slice(0, 40)} className="text-[17px] leading-relaxed mb-5 text-muted">{p}</p>
              ))}
              {activity.agenda.length > 0 && (
                <>
                  <h3 className="font-display font-bold text-xl text-dark mt-6 mb-3">Rangkaian Acara</h3>
                  <ul className="space-y-3 mb-6 text-muted text-[15px]">
                    {activity.agenda.map((item) => (
                      <li key={item.time}><strong className="text-dark">{item.time}</strong> — {item.text}</li>
                    ))}
                  </ul>
                </>
              )}
              <p className="text-sm text-muted">
                Informasi lebih lanjut dapat ditanyakan ke sekretariat yayasan melalui{' '}
                <Link to="/kontak" className="text-primary font-semibold">halaman kontak</Link>.
              </p>
            </div>
          </div>

          <div className="mt-6">
            <Link to="/kegiatan" className="text-primary font-display font-bold text-sm">← Kembali ke daftar kegiatan</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
