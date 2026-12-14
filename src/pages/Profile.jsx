import { Link } from 'react-router-dom'
import { SITE, PROFILE_INTRO, HISTORY, VISION, MISSIONS, VALUES, FACILITIES, EMIS, ABOUT } from '../data/site.js'
import { UNITS } from '../data/units.js'
import { FOUNDATION_LEADER, TEACHERS } from '../data/people.js'

export default function Profile() {
  return (
    <div className="bg-white">
      {/* Hero -- gaya sama dengan hero beranda */}
      <section className="relative overflow-hidden border-b border-border bg-dark">
        <img
          src={PROFILE_INTRO.image || "/Assets/2.png"}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-primary-dark/95 via-primary-dark/80 to-primary-dark/30" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        <div aria-hidden="true" className="pointer-events-none absolute -top-32 -left-32 h-[420px] w-[420px] rounded-full bg-accent/20 blur-[120px]" />
        <div className="relative mx-auto flex max-w-[1280px] flex-col justify-center px-4 py-14 sm:px-6 sm:py-16 lg:h-[calc(100svh-8.25rem)] lg:max-h-screen lg:min-h-[560px] lg:py-0">
          <div className="flex w-full max-w-2xl flex-col items-start text-left">
            <div className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[11px] font-semibold text-white shadow-sm backdrop-blur">
              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full btn-grad-accent text-accent-dark">
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2l3 7h7l-5.5 4 2 7L12 16l-6.5 4 2-7L2 9h7z" /></svg>
              </span>
              <span className="truncate">MENGENAL LEMBAGA</span>
            </div>
            <h1 className="mb-5 font-display text-[1.625rem] font-extrabold leading-[1.18] tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
              <span className="block">Profil {SITE.shortName}</span>
              <span className="relative inline-block text-accent">
                {PROFILE_INTRO.heroAccent || SITE.name}
                <svg className="absolute -bottom-2 left-0 w-full" height="10" viewBox="0 0 200 10" preserveAspectRatio="none" fill="none" aria-hidden="true">
                  <path d="M2 7c40-8 90-8 196 0" stroke="#e8b93f" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </span>
            </h1>
            <p className="mb-7 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">{PROFILE_INTRO.subtitle}</p>
            <div className="mb-8 flex flex-wrap items-center gap-4">
              <Link to="/kegiatan" className="group inline-flex items-center gap-2 rounded-full btn-grad-accent px-6 py-3.5 font-display text-sm font-bold text-primary-dark shadow-lg shadow-black/25 transition hover:-translate-y-0.5">
                Lihat Kegiatan
                <svg className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
              </Link>
              <Link to="/donasi" className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-6 py-3.5 font-display text-sm font-semibold text-white shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:border-white/70/20">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" /></svg>
                Donasi
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Sambutan Pimpinan */}
      <section className="py-16 bg-white border-b border-border">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 grid lg:grid-cols-[360px_1fr] gap-10 items-start">
          <div className="relative rounded-2xl overflow-hidden border border-bg-soft shadow-sm">
            <img src={FOUNDATION_LEADER.photo} alt={FOUNDATION_LEADER.name} className="w-full h-[440px] object-cover" />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary-dark to-transparent p-4">
              <div className="font-display font-bold text-white text-lg">{FOUNDATION_LEADER.name}</div>
              <div className="text-accent text-xs">{FOUNDATION_LEADER.role}</div>
            </div>
          </div>
          <div>
            <div className="text-primary font-display font-bold text-xs tracking-widest mb-3">KATA SAMBUTAN</div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-dark mb-5 leading-tight">
              {ABOUT.titleLines[0]}<br />{ABOUT.titleLines[1]}
            </h2>
            <div className="space-y-4 text-muted text-[15px] leading-relaxed">
              <p><strong className="text-dark">Assalamu'alaikum Warahmatullahi Wabarakatuh.</strong></p>
              <p>{FOUNDATION_LEADER.quote}</p>
              <p>{SITE.description}</p>
            </div>
            <div className="grid grid-cols-3 gap-4 mt-8">
              {PROFILE_INTRO.stats.map((s) => (
                <div key={s.id} className="rounded-2xl bg-bg-soft border border-border p-4 text-center">
                  <div className="font-display font-extrabold text-2xl text-primary">{s.value}</div>
                  <div className="text-xs text-muted mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sejarah */}
      <section className="py-16 bg-bg-soft border-b border-border">
        <div className="max-w-[1024px] mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <div className="text-primary font-display font-bold text-xs tracking-widest mb-2">NAPAK TILAS</div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-dark">Sejarah Singkat Pendirian</h2>
          </div>
          <div className="bg-white rounded-2xl border border-border p-8 shadow-sm space-y-5 text-muted text-[15px] leading-relaxed">
            {HISTORY.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
          </div>
        </div>
      </section>

      {/* Visi & Misi */}
      <section className="py-16 bg-white border-b border-border">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            <div className="rounded-2xl p-8 bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20">
              <div className="w-12 h-12 rounded-2xl bg-grad-green flex items-center justify-center text-white mb-4">
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
              </div>
              <h3 className="font-display font-bold text-xl text-primary mb-3">Visi Yayasan</h3>
              <p className="text-dark text-[15px] leading-relaxed italic">"{VISION.text}"</p>
            </div>
            <div className="rounded-2xl p-8 bg-white border border-border shadow-sm">
              <div className="w-12 h-12 rounded-2xl bg-grad-green flex items-center justify-center text-white mb-4">
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg>
              </div>
              <h3 className="font-display font-bold text-xl text-dark mb-3">Misi Yayasan</h3>
              <ul className="space-y-2 text-muted text-sm leading-relaxed list-disc pl-5">
                {MISSIONS.map((m) => <li key={m}>{m}</li>)}
              </ul>
            </div>
          </div>

          <h3 className="font-display font-bold text-xl text-dark text-center mb-6">Nilai-Nilai Utama {SITE.shortName}</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {VALUES.map((v) => (
              <div key={v.id} className="p-6 rounded-2xl bg-bg-soft border border-border text-center">
                <div className="font-display font-bold text-lg text-dark mb-2">{v.title}</div>
                <p className="text-xs text-muted leading-relaxed">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Unit Pendidikan */}
      <section className="py-16 bg-bg-soft border-b border-border">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <div className="text-primary font-display font-bold text-xs tracking-widest mb-2">UNIT PENDIDIKAN</div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-dark">Jenjang Pendidikan di {SITE.shortName}</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {UNITS.map((u) => (
              <Link key={u.id} to={`/unit/${u.slug}`} className="bg-white rounded-2xl border border-border p-5 shadow-sm hover:shadow-md transition flex gap-4">
                <img src={u.logo} alt={u.name} className="w-14 h-14 object-contain shrink-0" />
                <div>
                  <div className="font-display font-bold text-sm text-dark">{u.shortName}</div>
                  <div className="text-[11px] text-primary font-semibold mt-0.5">{u.level}</div>
                  <p className="text-xs text-muted leading-relaxed mt-1 line-clamp-2">{u.programLabel}</p>
                  {Number(u.students) > 0 && (
                    <span className="inline-flex items-center gap-1 mt-2 rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-bold text-primary">
                      <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                      {Number(u.students).toLocaleString('id-ID')} Siswa
                    </span>
                  )}
                </div>
              </Link>
            ))}
            <div className="bg-grad-green text-white rounded-2xl p-5 flex flex-col justify-center">
              <div className="font-display font-bold text-lg mb-1">5 Unit Pendidikan</div>
              <p className="text-emerald-100 text-xs mb-3">Pilih jenjang yang sesuai untuk putra-putri Anda.</p>
              <Link to="/kontak" className="self-start bg-white text-primary text-xs font-bold px-4 py-2 rounded-2xl">Hubungi Kami</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Guru */}
      <section className="py-16 bg-white border-b border-border">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <div className="text-primary font-display font-bold text-xs tracking-widest mb-2">TENAGA PENDIDIK</div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-dark">Guru &amp; Kepala Sekolah</h2>
            <p className="text-muted text-[15px] mt-2 max-w-2xl mx-auto">Guru-guru terbaik yang mendampingi tumbuh kembang peserta didik dengan penuh kasih sayang, profesional, serta berlandaskan nilai-nilai Islam. Kepala sekolah juga mengajar sebagai guru.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEACHERS.slice(0, 8).map((t) => (
              <div key={t.id} className="bg-bg-soft rounded-2xl border border-border p-5 text-center">
                <img src={t.photo} alt={t.name} className="w-20 h-20 rounded-full object-cover mx-auto mb-3 border-4 border-white" onError={(event) => { event.currentTarget.style.display = 'none' }} />
                <div className="font-display font-bold text-sm text-dark leading-snug">{t.name}</div>
                <div className="text-[11px] text-primary font-semibold mt-1">{t.level === 'unit' ? 'Kepala Sekolah' : t.role}</div>
                {t.unit && <div className="text-[11px] text-muted mt-0.5">{t.unit}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fasilitas */}
      <section className="py-16 bg-bg-soft border-b border-border">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <div className="text-primary font-display font-bold text-xs tracking-widest mb-2">FASILITAS</div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-dark">Fasilitas Penunjang Pendidikan</h2>
            <p className="text-muted text-[15px] mt-2 max-w-2xl mx-auto">Kami menyediakan berbagai fasilitas yang mendukung proses belajar, ibadah, dan pengembangan karakter peserta didik.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FACILITIES.map((f) => (
              <div key={f.id} className="bg-white rounded-2xl border border-border overflow-hidden shadow-sm">
                <img src={f.image} alt={f.title} className="w-full h-44 object-cover" />
                <div className="p-5">
                  <div className="font-display font-bold text-base text-dark mb-1">{f.title}</div>
                  <p className="text-xs text-muted leading-relaxed">{f.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EMIS */}
      <section className="py-16 bg-white">
        <div className="max-w-[1024px] mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <div className="text-primary font-display font-bold text-xs tracking-widest mb-2">{EMIS.eyebrow}</div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-dark mb-2">{EMIS.title}</h2>
            <p className="text-muted text-[15px] max-w-2xl mx-auto">{EMIS.description}</p>
          </div>
          <div className="rounded-2xl border border-border bg-bg-soft p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-border mb-5">
              <div>
                <h3 className="font-display font-bold text-xl text-dark">{EMIS.institution.name}</h3>
                <p className="text-xs text-muted mt-1">{EMIS.institution.subtitle}</p>
              </div>
              <div className="text-right">
                <div className="inline-block px-3 py-1 rounded-full bg-gradient-to-br from-emerald-50 to-emerald-100 text-emerald-700 text-[11px] font-bold">{EMIS.verified}</div>
                <div className="text-[11px] text-muted mt-1">Sinkronisasi Terakhir: {EMIS.lastSync}</div>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4 mb-6">
              {[
                ['Nama Lembaga', EMIS.institution.name],
                ['Jenis Lembaga', EMIS.institution.type],
                ['NSPP', EMIS.institution.nspp],
                ['Mudir / Pimpinan', EMIS.institution.leader],
                ['Alamat', EMIS.institution.address],
                ['Perpustakaan', EMIS.institution.library],
              ].map(([label, value]) => (
                <div key={label} className="bg-white rounded-xl border border-border p-3">
                  <div className="text-[11px] text-muted">{label}</div>
                  <div className="text-sm font-semibold text-dark mt-0.5">{value}</div>
                </div>
              ))}
            </div>
            <div className="text-[11px] text-muted mb-2">Statistik EMIS</div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
              {EMIS.statistics.map((s) => (
                <div key={s.id} className="bg-white rounded-xl border border-border p-3 text-center">
                  <div className="font-display font-extrabold text-xl text-primary">{s.value}</div>
                  <div className="text-[11px] text-muted">{s.label}</div>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 bg-white rounded-xl border border-border p-4">
              <div className="text-sm font-semibold text-dark">{EMIS.document.title}</div>
              <a href={EMIS.document.file} target="_blank" rel="noreferrer" className="btn-grad-green text-white text-xs font-bold px-4 py-2 rounded-xl hover:bg-grad-green transition">{EMIS.document.label}</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
