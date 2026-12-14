import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { getUnitBySlug, UNITS } from '../data/units.js'
import { getGalleryByDivision } from '../data/gallery.js'
import { CTA, EMIS } from '../data/site.js'

export default function UnitDetail() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const unit = getUnitBySlug(slug)
  if (!unit) return <Navigate to="/profil" replace />

  const gallery = getGalleryByDivision(unit.slug)
  const otherUnits = UNITS.filter((u) => u.slug !== unit.slug)
  // Data dari database bisa tidak lengkap. Pakai array kosong yang aman.
  const programs = Array.isArray(unit.programs) ? unit.programs : []
  const profile = unit.profile && typeof unit.profile === 'object' ? unit.profile : { title: '', subtitle: '', items: [] }
  const profileItems = Array.isArray(profile.items) ? profile.items : []
  const leader = unit.leader && typeof unit.leader === 'object' ? unit.leader : { name: '', role: '', photo: '' }
  const speech = unit.speech && typeof unit.speech === 'object' && Array.isArray(unit.speech.paragraphs)
    ? unit.speech
    : null
  const extra = unit.extra && typeof unit.extra === 'object' ? unit.extra : null
  const extraItems = extra && Array.isArray(extra.items) ? extra.items : []
  const extraTags = (item) => (Array.isArray(item?.tags) ? item.tags : [])
  const extracurricular = extra && Array.isArray(extra.extracurricular) ? extra.extracurricular : []
  const assessments = extra && Array.isArray(extra.assessments) ? extra.assessments : []
  const emisUnit = unit.emis && typeof unit.emis === 'object' ? unit.emis : null
  const emisStats = emisUnit && Array.isArray(emisUnit.stats) ? emisUnit.stats : []
  const curriculum = unit.curriculum && typeof unit.curriculum === 'object' ? unit.curriculum : null
  const galleryPhotos = gallery && Array.isArray(gallery.photos) ? gallery.photos : []

  return (
    <div className="bg-white">
      {/* Hero unit -- gaya sama dengan hero beranda */}
      <section className="relative overflow-hidden border-b border-border bg-dark text-white">
        <img src={unit.heroImage} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-primary-dark/95 via-primary-dark/80 to-primary-dark/30" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        <div aria-hidden="true" className="pointer-events-none absolute -top-32 -left-32 h-[420px] w-[420px] rounded-full bg-accent/20 blur-[120px]" />
        <div className="relative mx-auto flex max-w-[1280px] flex-col justify-center px-4 py-14 sm:px-6 sm:py-16 lg:py-16">
          <div className="flex w-full max-w-2xl flex-col items-start text-left">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="mb-6 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3.5 py-2 text-[11px] font-semibold text-white shadow-sm backdrop-blur transition hover:bg-white/20"
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
              Kembali
            </button>
            <div className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[11px] font-semibold text-white shadow-sm backdrop-blur">
              <img src={unit.logo} alt={`Logo ${unit.name}`} className="h-5 w-5 shrink-0 rounded-full bg-white/90 object-contain p-0.5" />
              <span className="truncate">{unit.level}</span>
            </div>
            <h1 className="mb-5 font-display text-[1.625rem] font-extrabold leading-[1.18] tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
              <span className="relative inline-block text-accent">
                {unit.name}
                <svg className="absolute -bottom-2 left-0 w-full" height="10" viewBox="0 0 200 10" preserveAspectRatio="none" fill="none" aria-hidden="true">
                  <path d="M2 7c40-8 90-8 196 0" stroke="#e8b93f" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </span>
            </h1>
            <p className="max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">{unit.description}</p>
          </div>
        </div>
      </section>

      {/* Sambutan */}
      {speech && (
        <section className="py-16 bg-white border-b border-border">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 grid lg:grid-cols-[360px_1fr] gap-10 items-start">
            <div className="relative rounded-2xl overflow-hidden border border-bg-soft shadow-sm">
              <img src={leader.photo} alt={leader.name} className="w-full h-[420px] object-cover" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary-dark to-transparent p-4">
                <div className="font-display font-bold text-white">{leader.name}</div>
                <div className="text-accent text-xs">{leader.role}</div>
              </div>
            </div>
            <div>
              <div className="text-primary font-display font-bold text-xs tracking-widest mb-3">SAMBUTAN PIMPINAN</div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-dark mb-4 leading-tight">{speech.title}</h2>
              <p className="text-muted text-[15px] italic mb-4">{speech.lead}</p>
              <p className="text-dark font-semibold mb-3">Assalamu'alaikum Warahmatullahi Wabarakatuh</p>
              <div className="space-y-3 text-muted text-[15px] leading-relaxed">
                {speech.paragraphs.map((p) => <p key={String(p).slice(0, 40)}>{p}</p>)}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Program unggulan */}
      <section className="py-16 bg-bg-soft border-b border-border">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <div className="text-primary font-display font-bold text-xs tracking-widest mb-2">PROGRAM UNGGULAN</div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-dark mb-2">{unit.programsTitle}</h2>
            <p className="text-muted text-[15px] max-w-2xl mx-auto">{unit.programsText}</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {programs.map((p) => (
              <div key={p.id ?? p.title} className="bg-white rounded-2xl border border-border p-5 shadow-sm">
                <div className="w-10 h-10 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-3">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>
                </div>
                <div className="font-display font-bold text-base text-dark mb-1">{p.title}</div>
                <p className="text-xs text-muted leading-relaxed">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Profil unit */}
      <section id="profil-unit" className="py-16 bg-white border-b border-border">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 grid lg:grid-cols-[1fr_380px] gap-8 items-start">
          <div>
            <div className="text-primary font-display font-bold text-xs tracking-widest mb-2">PROFIL UNIT</div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-dark mb-2">{profile.title}</h2>
            <p className="text-muted text-[15px] leading-relaxed mb-6">{profile.subtitle}</p>
            <div className="grid sm:grid-cols-2 gap-4">
              {profileItems.map((item) => (
                <div key={item.label} className="bg-bg-soft rounded-2xl border border-border p-4">
                  <div className="text-[11px] text-muted">{item.label}</div>
                  <div className="text-sm font-semibold text-dark mt-0.5">{item.value}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-5">
            <div className="bg-grad-green text-white rounded-2xl p-6">
              <div className="text-[11px] tracking-widest text-emerald-200 font-bold mb-2">KEPALA UNIT</div>
              <div className="flex items-center gap-3">
                <img src={leader.photo} alt={leader.name} className="w-14 h-14 rounded-full object-cover border-2 border-white" />
                <div>
                  <div className="font-display font-bold text-sm">{leader.name}</div>
                  <div className="text-[11px] text-emerald-100">{leader.role}</div>
                </div>
              </div>
            </div>
            {curriculum && (
              <div className="bg-bg-soft rounded-2xl border border-border p-6">
                <div className="text-[11px] tracking-widest text-primary font-bold mb-2">{curriculum.subtitle}</div>
                <div className="font-display font-bold text-lg text-dark mb-2">{curriculum.title}</div>
                <p className="text-xs text-muted leading-relaxed mb-4">{curriculum.text}</p>
                <a href={curriculum.file} target="_blank" rel="noreferrer" className="inline-block btn-grad-green text-white text-xs font-bold px-4 py-2 rounded-2xl">{curriculum.downloadLabel}</a>
              </div>
            )}
            {emisUnit && (
              <div className="bg-bg-soft rounded-2xl border border-border p-6">
                <div className="text-[11px] tracking-widest text-primary font-bold mb-2">{emisUnit.label}</div>
                <div className="grid grid-cols-3 gap-2 text-center mb-3">
                  {emisStats.map((s) => (
                    <div key={s.id ?? s.label} className="bg-white rounded-xl border border-border p-2">
                      <div className="font-display font-extrabold text-lg text-primary">{s.value}</div>
                      <div className="text-[10px] text-muted">{s.label}</div>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-muted leading-relaxed mb-3">{emisUnit.note}</p>
                <a href={emisUnit.file} target="_blank" rel="noreferrer" className="text-primary text-xs font-bold">Lihat Dokumen EMIS →</a>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Kurikulum & muatan lokal TK */}
      {extra && (
        <section className="py-16 bg-bg-soft border-b border-border">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
            <div className="text-center mb-10">
              <div className="text-primary font-display font-bold text-xs tracking-widest mb-2">PROGRAM PEMBELAJARAN</div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-dark mb-2">{extra.title}</h2>
              <p className="text-muted text-[15px] max-w-2xl mx-auto">{extra.text}</p>
            </div>
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {extraItems.map((item) => (
                <div key={item.id ?? item.title} className="bg-white rounded-2xl border border-border p-6 shadow-sm">
                  <h3 className="font-display font-bold text-lg text-dark mb-2">{item.title}</h3>
                  <p className="text-sm text-muted leading-relaxed mb-3">{item.text}</p>
                  <div className="flex flex-wrap gap-2">
                    {extraTags(item).map((t) => <span key={t} className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-bg-warm text-accent-dark">{t}</span>)}
                  </div>
                </div>
              ))}
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl border border-border p-6">
                <h3 className="font-display font-bold text-lg text-dark mb-3">Pengembangan Diri</h3>
                <div className="flex flex-wrap gap-2">
                  {extracurricular.map((e) => <span key={e} className="text-xs font-semibold px-3 py-1.5 rounded-full bg-bg-soft border border-border text-dark">{e}</span>)}
                </div>
              </div>
              <div className="bg-white rounded-2xl border border-border p-6">
                <h3 className="font-display font-bold text-lg text-dark mb-3">Sistem Penilaian</h3>
                <ul className="space-y-2 text-sm text-muted">
                  {assessments.map((a) => <li key={String(a)}>{a}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Galeri unit */}
      {gallery && (
        <section className="py-16 bg-white border-b border-border">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
            <div className="flex flex-wrap items-end justify-between gap-3 mb-8">
              <div>
                <div className="text-primary font-display font-bold text-xs tracking-widest mb-2">DOKUMENTASI KEGIATAN</div>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-dark">{gallery.title}</h2>
                <p className="text-muted text-[15px] mt-2 max-w-2xl">{gallery.description}</p>
              </div>
              <Link to="/galeri" className="text-primary font-display font-bold text-xs">Lihat Galeri Lengkap →</Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {galleryPhotos.map((p) => (
                <div key={p.src + p.title} className="relative aspect-square rounded-2xl overflow-hidden border border-border bg-bg-card">
                  <img src={p.src} alt={p.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-3">
                    <div className="text-white text-xs font-semibold">{p.title}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* EMIS yayasan untuk ponpes */}
      {unit.slug === 'pondok-pesantren' && (
        <section className="py-16 bg-bg-soft border-b border-border">
          <div className="max-w-[1024px] mx-auto px-4 sm:px-6">
            <div className="text-center mb-8">
              <div className="text-primary font-display font-bold text-xs tracking-widest mb-2">{EMIS.eyebrow}</div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-dark mb-2">{EMIS.title}</h2>
              <p className="text-muted text-[15px] max-w-2xl mx-auto">{EMIS.description}</p>
            </div>
            <div className="bg-white rounded-2xl border border-border p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-border mb-4">
                <div>
                  <div className="font-display font-bold text-lg text-dark">{EMIS.institution.name}</div>
                  <div className="text-xs text-muted">{EMIS.institution.subtitle}</div>
                </div>
                <div className="text-right text-[11px] text-muted">
                  <div className="inline-block px-3 py-1 rounded-full bg-gradient-to-br from-emerald-50 to-emerald-100 text-emerald-700 font-bold mb-1">{EMIS.verified}</div>
                  <div>Sinkronisasi Terakhir: {EMIS.lastSync}</div>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  ['NSPP', EMIS.institution.nspp],
                  ['Mudir / Pimpinan', EMIS.institution.leader],
                  ['Alamat', EMIS.institution.address],
                  ['Perpustakaan', EMIS.institution.library],
                ].map(([label, value]) => (
                  <div key={label} className="bg-bg-soft rounded-xl border border-border p-3">
                    <div className="text-[11px] text-muted">{label}</div>
                    <div className="text-sm font-semibold text-dark">{value}</div>
                  </div>
                ))}
              </div>
              <a href={EMIS.document.file} target="_blank" rel="noreferrer" className="inline-block mt-4 btn-grad-green text-white text-xs font-bold px-4 py-2 rounded-xl">{EMIS.document.label}</a>
            </div>
          </div>
        </section>
      )}

      {/* Unit lain */}
      <section className="py-16 bg-white border-b border-border">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <h2 className="font-display font-bold text-xl text-dark mb-6">Unit Pendidikan Lainnya</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {otherUnits.map((u) => (
              <Link key={u.id} to={`/unit/${u.slug}`} className="flex items-center gap-3 bg-bg-soft rounded-2xl border border-border p-4 hover:shadow-sm transition">
                <img src={u.logo} alt={u.name} className="w-10 h-10 object-contain" />
                <div>
                  <div className="font-display font-bold text-xs text-dark">{u.shortName}</div>
                  <div className="text-[10px] text-muted">{u.level}</div>
                  {Number(u.students) > 0 && (
                    <span className="inline-flex items-center gap-1 mt-1 text-[10px] font-bold text-primary">
                      <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                      {Number(u.students).toLocaleString('id-ID')} Siswa
                    </span>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-grad-green text-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 text-center">
          <div className="inline-block px-3 py-1 rounded-full bg-white/15 text-[11px] font-semibold tracking-widest mb-4">{CTA.year}</div>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl mb-4">Bergabung Bersama {unit.shortName}</h2>
          <p className="text-emerald-100 mb-8 max-w-2xl mx-auto">{CTA.text}</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/kontak" className="bg-white text-primary font-display font-bold text-sm px-6 py-3 rounded-2xl hover:bg-bg-soft transition">{CTA.primaryCta.label}</Link>
            <Link to="/kegiatan" className="border border-white/40 text-white font-display font-bold text-sm px-6 py-3 rounded-2xl/10 transition">Lihat Kegiatan</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
