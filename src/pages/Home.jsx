import { Link } from "react-router-dom";
import { SITE, HERO, STATS, ABOUT, VISION, CTA } from "../data/site.js";
import { NEWS } from "../data/news.js";
import { UNITS } from "../data/units.js";
import { ACTIVITIES } from "../data/activities.js";
import { GALLERY_DIVISIONS } from "../data/gallery.js";
import { VIDEOS } from "../data/videos.js";
import { youtubeThumbnailUrl } from "../lib/youtube.js";

export default function Home() {
  // Dihitung di dalam komponen supaya data Supabase yang dimuat lebih dulu ikut tampil.
  const latestNews = NEWS.slice(0, 3);
  const upcoming = ACTIVITIES.filter((a) => a.status === "upcoming").slice(0, 3);
  const galleryPreview = GALLERY_DIVISIONS.flatMap((g) => g.photos).slice(0, 6);
  // Video beranda hanya yang ditandai dari dashboard. Tanpa tanda, bagian ini kosong.
  const featuredVideo = VIDEOS.find((video) => video.featured);
  const featuredThumbnail = featuredVideo
    ? featuredVideo.thumbnail || youtubeThumbnailUrl(featuredVideo.file)
    : "";

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border bg-dark">
        {/* Foto latar layar penuh */}
        <img
          src={HERO.image}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />
        {/* Lapisan gelap supaya teks mudah dibaca */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-primary-dark/95 via-primary-dark/80 to-primary-dark/30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"
        />
        {/* Cahaya dekoratif */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -left-32 h-[420px] w-[420px] rounded-full bg-accent/20 blur-[120px]"
        />

        {/* Desktop: tinggi pas satu layar (dikurangi tinggi top bar + navbar).
            Tablet dan mobile: tinggi mengikuti isi. */}
        <div className="relative mx-auto flex max-w-[1280px] flex-col justify-center px-4 py-14 sm:px-6 sm:py-16 lg:h-[calc(100svh-8.25rem)] lg:max-h-screen lg:min-h-[560px] lg:py-0">
          <div className="flex w-full max-w-2xl flex-col items-start">
            <div className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[11px] font-semibold text-white shadow-sm backdrop-blur">
              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full btn-grad-accent text-accent-dark">
                <svg
                  className="h-3.5 w-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M12 2l3 7h7l-5.5 4 2 7L12 16l-6.5 4 2-7L2 9h7z" />
                </svg>
              </span>
              <span className="truncate">{HERO.badge}</span>
            </div>

            <h1 className="mb-5 font-display text-[1.625rem] font-extrabold leading-[1.18] tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
              {HERO.titleLines.slice(0, -1).map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
              <span className="relative inline-block text-accent">
                {HERO.titleLines[HERO.titleLines.length - 1]}
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  height="10"
                  viewBox="0 0 200 10"
                  preserveAspectRatio="none"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 7c40-8 90-8 196 0"
                    stroke="#e8b93f"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="mb-7 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
              {HERO.subtitle}
            </p>

            <div className="mb-8 flex flex-wrap items-center gap-4">
              <Link
                to={HERO.primaryCta.to}
                className="group inline-flex items-center gap-2 rounded-full btn-grad-accent px-6 py-3.5 font-display text-sm font-bold text-primary-dark shadow-lg shadow-black/25 transition hover:-translate-y-0.5"
              >
                {HERO.primaryCta.label}
                <svg
                  className="h-3.5 w-3.5 transition group-hover:translate-x-0.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
              <Link
                to={HERO.secondaryCta.to}
                className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-6 py-3.5 font-display text-sm font-semibold text-white shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:border-white/70/20"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <path d="M16 2v4M8 2v4M3 10h18" />
                </svg>
                {HERO.secondaryCta.label}
              </Link>
            </div>

            <div className="grid w-full max-w-md grid-cols-3 divide-x divide-white/15 rounded-2xl border border-white/20 bg-white/10 p-4 shadow-sm backdrop-blur">
              {STATS.map((s) => (
                <div key={s.id} className="px-3 first:pl-0 last:pr-0">
                  <div className="font-display text-lg font-extrabold text-white sm:text-xl">
                    {s.value}
                  </div>
                  <div className="text-[11px] text-white/70 sm:text-xs">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Kartu kecil untuk tablet dan mobile */}
            <div className="mt-6 flex w-full max-w-md items-center gap-3 rounded-2xl border border-white/20 bg-white/10 p-4 text-left shadow-sm backdrop-blur lg:hidden">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl btn-grad-accent text-primary-dark">
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M4 19.5A2.5 2.5 0 016.5 17H20" />
                  <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" />
                </svg>
              </div>
              <div className="min-w-0">
                <div className="font-display text-sm font-bold text-white">
                  {HERO.imageCardTitle}
                </div>
                <div className="text-xs text-white/70">{HERO.imageCardText}</div>
              </div>
              <span className="ml-auto shrink-0 rounded-full btn-grad-accent px-2.5 py-1 font-display text-[11px] font-bold text-accent-dark">
                {HERO.floatingBadge}
              </span>
            </div>
          </div>

          {/* Kartu kecil di kanan bawah (desktop saja) */}
          <div className="absolute bottom-8 right-6 hidden max-w-xs items-center gap-3 rounded-2xl border border-white/20 bg-white/10 p-4 shadow-lg backdrop-blur lg:flex">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl btn-grad-accent text-primary-dark">
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M4 19.5A2.5 2.5 0 016.5 17H20" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" />
              </svg>
            </div>
            <div>
              <div className="font-display text-sm font-bold text-white">
                {HERO.imageCardTitle}
              </div>
              <div className="text-xs text-white/70">{HERO.imageCardText}</div>
            </div>
          </div>

          <div className="absolute right-6 top-8 hidden items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2.5 font-display text-sm font-bold text-white shadow-lg backdrop-blur lg:flex">
            <svg
              className="h-4 w-4 text-accent"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M12 6v6l4 2" />
            </svg>
            {HERO.floatingBadge}
          </div>
        </div>
      </section>

      {/* About + Vision */}
      <section className="py-20 border-b border-border bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <img
              src={ABOUT.image}
              alt={ABOUT.imageAlt}
              className="w-full h-[260px] sm:h-[340px] md:h-[460px] object-cover rounded-2xl border border-bg-soft"
            />
            <div className="mt-4 sm:mt-0 sm:absolute sm:bottom-4 sm:left-4 sm:right-auto sm:w-72 bg-grad-green text-white rounded-2xl p-4 sm:p-6 shadow-lg border border-white">
              <div className="font-display font-bold text-2xl text-accent mb-2">
                Visi Kami
              </div>
              <div className="text-sm opacity-90 leading-relaxed">{VISION.text}</div>
            </div>
          </div>
          <div>
            <div className="text-primary font-display font-bold text-xs tracking-widest mb-3">
              {ABOUT.eyebrow}
            </div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-dark mb-4 leading-tight">
              {ABOUT.titleLines[0]}
              <br />
              {ABOUT.titleLines[1]}
            </h2>
            <p className="text-muted text-[15px] leading-relaxed mb-6">
              {ABOUT.paragraphs[0]}
            </p>
            <div className="grid sm:grid-cols-2 gap-4 mb-6">
              {ABOUT.highlights.map((h) => (
                <div
                  key={h.id}
                  className="flex gap-3 p-4 rounded-2xl bg-bg-soft border border-border"
                >
                  <div className="w-10 h-10 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <svg
                      className="w-5 h-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-display font-bold text-sm text-dark">
                      {h.title}
                    </div>
                    <div className="text-xs text-muted">{h.text}</div>
                  </div>
                </div>
              ))}
            </div>
            <Link
              to="/profil"
              className="inline-flex items-center gap-2 text-primary font-display font-bold text-sm hover:gap-3 transition-all"
            >
              Pelajari Sejarah &amp; Struktur Lengkap
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Unit Pendidikan */}
      <section className="py-20 bg-bg-soft border-b border-border">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <div className="text-primary font-display font-bold text-xs tracking-widest mb-2">
              UNIT PENDIDIKAN
            </div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-dark mb-2">
              Lima Unit Pendidikan {SITE.shortName}
            </h2>
            <p className="text-muted text-[15px] max-w-2xl mx-auto">
              Dari pendidikan anak usia dini sampai sekolah menengah atas, semua
              di bawah naungan Yayasan Pendidikan Islam Miftahul Hidayah.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {UNITS.map((unit) => (
              <Link
                key={unit.id}
                to={`/unit/${unit.slug}`}
                className="group bg-white rounded-2xl border border-border overflow-hidden shadow-sm hover:shadow-md transition flex flex-col"
              >
                <div className="relative h-40 bg-bg-card">
                  <img
                    src={unit.heroImage}
                    alt={unit.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition"
                  />
                  <span className="absolute top-3 left-3 bg-white/90 text-primary text-[10px] font-bold px-2.5 py-1 rounded-full">
                    {unit.level}
                  </span>
                </div>
                <div className="p-5 flex flex-col gap-2 flex-1">
                  <div className="flex items-center gap-2">
                    <img
                      src={unit.logo}
                      alt={`Logo ${unit.shortName}`}
                      className="w-8 h-8 object-contain"
                    />
                    <h3 className="font-display font-bold text-base text-dark leading-snug">
                      {unit.shortName}
                    </h3>
                  </div>
                  <p className="text-xs text-muted leading-relaxed line-clamp-2">
                    {unit.description}
                  </p>
                  <div className="mt-auto pt-2 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-primary">{unit.programLabel}</span>
                    {Number(unit.students) > 0 && (
                      <span className="inline-flex items-center gap-1 shrink-0 rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-bold text-primary">
                        <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                        {Number(unit.students).toLocaleString('id-ID')} Siswa
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
            <div className="bg-grad-green text-white rounded-2xl p-6 flex flex-col justify-center">
              <div className="font-display font-bold text-xl mb-2">
                Pendaftaran Dibuka
              </div>
              <p className="text-emerald-100 text-sm leading-relaxed mb-4">
                Tahun Ajaran 2026 / 2027. Pilih unit pendidikan yang sesuai
                untuk putra-putri Anda.
              </p>
              <Link
                to="/kontak"
                className="self-start bg-white text-primary text-xs font-bold px-4 py-2 rounded-2xl"
              >
                Hubungi Kami
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="py-20 bg-white border-b border-border">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <div className="text-primary font-display font-bold text-xs tracking-widest mb-2">
                WARTA INFORMASI
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-dark mb-2">
                Berita Terbaru {SITE.shortName}
              </h2>
              <p className="text-muted text-[15px]">
                Dapatkan kabar aktual seputar agenda akademik, prestasi santri,
                dan pengumuman resmi.
              </p>
            </div>
            <Link
              to="/berita"
              className="inline-flex items-center gap-2 bg-white text-primary text-xs font-display font-semibold px-4 py-2 rounded-2xl border border-border hover:bg-bg-soft transition"
            >
              Lihat Semua Berita
              <svg
                className="w-3.5 h-3.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {latestNews.map((n) => (
              <Link key={n.slug} to={`/berita/${n.slug}`} className="block">
                <article className="bg-white rounded-2xl border border-border overflow-hidden shadow-sm hover:shadow-md transition h-full">
                  <div className="relative h-48 bg-bg-card">
                    <img
                      src={n.image}
                      alt={n.title}
                      className="w-full h-full object-cover"
                    />
                    <span
                      className={`absolute top-3 left-3 ${n.tagColor} text-white text-[11px] font-semibold px-3 py-1 rounded-full ${n.tagText || ""}`}
                    >
                      {n.category}
                    </span>
                  </div>
                  <div className="p-6 flex flex-col gap-3">
                    <div className="flex items-center gap-2 text-xs text-muted">
                      <svg
                        className="w-3.5 h-3.5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <rect x="3" y="4" width="18" height="18" rx="2" />
                        <path d="M16 2v4M8 2v4M3 10h18" />
                      </svg>
                      {n.dateLabel}
                    </div>
                    <h3 className="font-display font-bold text-lg text-dark leading-snug line-clamp-2">
                      {n.title}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed line-clamp-2">
                      {n.excerpt}
                    </p>
                    <div className="pt-4 mt-auto border-t border-border flex items-center justify-between">
                      <span className="text-primary font-display font-semibold text-xs">
                        Baca Selengkapnya
                      </span>
                      <svg
                        className="w-3.5 h-3.5 text-primary"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Activities + Video */}
      <section className="py-20 bg-bg-soft border-b border-border">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-12">
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <div className="text-primary font-display font-bold text-xs tracking-widest mb-2">
                  AGENDA LEMBAGA
                </div>
                <h2 className="font-display font-bold text-2xl text-dark">
                  Kegiatan Yayasan Mendatang
                </h2>
              </div>
              <Link
                to="/kegiatan"
                className="text-primary font-display font-bold text-xs"
              >
                Semua Agenda →
              </Link>
            </div>
            {upcoming.length === 0 && (
              <p className="rounded-2xl border border-dashed border-border bg-white p-6 text-sm text-muted">
                Belum ada agenda mendatang. Agenda baru tampil di sini setelah ditambahkan dari dashboard.
              </p>
            )}
            <div className="space-y-4">
              {upcoming.map((a) => {
                const d = new Date(a.date);
                return (
                  <Link
                    key={a.id}
                    to={`/kegiatan/${a.slug}`}
                    className="flex gap-4 p-4 rounded-2xl bg-white border border-border hover:shadow-sm transition"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-grad-green text-white flex flex-col items-center justify-center shrink-0">
                      <div className="font-display font-extrabold text-xl leading-none">
                        {String(d.getDate()).padStart(2, "0")}
                      </div>
                      <div className="text-[10px] font-semibold tracking-wider">
                        {d
                          .toLocaleDateString("id-ID", { month: "short" })
                          .toUpperCase()}
                      </div>
                    </div>
                    <div className="min-w-0">
                      <div className="font-display font-bold text-sm text-dark">
                        {a.title}
                      </div>
                      <div className="text-xs text-muted mt-1 line-clamp-2">
                        {a.excerpt}
                      </div>
                      <span className="inline-block mt-2 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-bg-warm text-accent-dark">
                        {a.category}
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
          <div>
            <div className="mb-6">
              <div className="text-primary font-display font-bold text-xs tracking-widest mb-2">
                DOKUMENTASI
              </div>
              <h2 className="font-display font-bold text-2xl text-dark">
                Video Dokumentasi Yayasan
              </h2>
            </div>
            <div className="relative rounded-2xl overflow-hidden bg-bg-card border border-border aspect-video">
              {featuredVideo ? (
                <>
                  {featuredThumbnail ? (
                    <img
                      src={featuredThumbnail}
                      alt={featuredVideo.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <video
                      src={featuredVideo.file}
                      preload="metadata"
                      muted
                      playsInline
                      className="w-full h-full object-cover"
                    />
                  )}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Link
                      to="/video"
                      className="w-16 h-16 rounded-full bg-white/90 backdrop-blur flex items-center justify-center shadow-lg hover:scale-105 transition"
                    >
                      <svg
                        className="w-6 h-6 text-primary ml-1"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </Link>
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 bg-black/50 text-white text-xs font-semibold px-3 py-2 rounded-xl">
                    {featuredVideo.title}
                  </div>
                </>
              ) : (
                <div className="flex h-full items-center justify-center text-sm text-muted">
                  Belum ada video beranda
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="py-20 bg-white border-b border-border">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <div className="text-primary font-display font-bold text-xs tracking-widest mb-2">
                GALERI FOTO
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-dark">
                Album Kegiatan Per Divisi
              </h2>
            </div>
            <Link
              to="/galeri"
              className="inline-flex items-center gap-2 text-primary font-display font-bold text-xs hover:gap-3 transition-all"
            >
              Lihat Semua Galeri
              <svg
                className="w-3.5 h-3.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {galleryPreview.map((p, i) => (
              <div
                key={`${p.src}-${i}`}
                className={`relative rounded-2xl overflow-hidden bg-bg-card border border-border ${i === 0 ? "md:col-span-2 md:row-span-2" : ""}`}
              >
                <img
                  src={p.src}
                  alt={p.title}
                  className="w-full h-full object-cover aspect-square"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
                  <div className="text-white text-xs font-semibold">
                    {p.title}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Donasi */}
      <section className="py-20 bg-bg-soft border-b border-border">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <Link
            to="/donasi"
            className="group block bg-grad-green text-white rounded-3xl p-6 sm:p-10 shadow-lg overflow-hidden relative"
          >
            <div aria-hidden="true" className="pointer-events-none absolute -top-24 -right-16 h-64 w-64 rounded-full bg-accent/25 blur-[70px]" />
            <div className="relative grid lg:grid-cols-[1fr_auto] gap-8 items-center">
              <div>
                <div className="inline-block px-3 py-1.5 rounded-full bg-white/15 text-white text-[11px] font-bold tracking-widest mb-4">
                  DONASI &amp; INFAQ
                </div>
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl mb-3">
                  Mari Berbagi untuk Pendidikan Santri
                </h2>
                <p className="text-emerald-100 text-sm sm:text-[15px] leading-relaxed max-w-2xl mb-6">
                  Donasi Anda membantu biaya pendidikan, beasiswa santri yatim &amp; dhuafa, dan sarana belajar peserta didik {SITE.shortName}.
                </p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {['Beasiswa Santri', 'Pendidikan', 'Pembangunan'].map((label) => (
                    <span key={label} className="text-[11px] font-semibold bg-white/10 border border-white/20 px-3 py-1.5 rounded-full">
                      {label}
                    </span>
                  ))}
                </div>
                <span className="btn-grad-accent text-accent-dark inline-flex items-center gap-2 font-display font-bold text-sm px-6 py-3 rounded-full shadow-lg">
                  Berdonasi Sekarang
                  <svg className="w-4 h-4 transition group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                </span>
              </div>
              <div className="hidden lg:flex w-36 h-36 rounded-[2rem] bg-white/10 border border-white/20 backdrop-blur items-center justify-center shrink-0">
                <svg className="w-16 h-16 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" /></svg>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* CTA */}
      {CTA.active !== false && (
      <section className="py-20 bg-grad-green text-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 text-center">
          <div className="inline-block px-3 py-1 rounded-full bg-white/15 text-[11px] font-semibold tracking-widest mb-4">
            {CTA.badge}
          </div>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl md:text-4xl mb-4">
            Mari Bergabung Bersama {SITE.shortName}
          </h2>
          <p className="text-emerald-100 text-lg mb-8 max-w-2xl mx-auto">
            {CTA.text}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
            {CTA.points.map((p) => (
              <span
                key={p}
                className="text-xs bg-white/10 border border-white/20 px-3 py-1.5 rounded-full"
              >
                {p}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to={CTA.primaryCta.to}
              className="bg-white text-primary font-display font-bold text-sm px-6 py-3 rounded-2xl hover:bg-bg-soft transition"
            >
              {CTA.primaryCta.label}
            </Link>
            <Link
              to={CTA.secondaryCta.to}
              className="border border-white/40 text-white font-display font-bold text-sm px-6 py-3 rounded-2xl/10 transition"
            >
              {CTA.secondaryCta.label}
            </Link>
          </div>
        </div>
      </section>
      )}
    </div>
  );
}
