// Memuat konten dari Supabase lalu memperbarui data bawaan website.
// Data bawaan tetap dipakai bila Supabase belum diatur atau gagal dimuat.
import { supabase } from './supabase.js'
import {
  SITE,
  HERO,
  STATS,
  ABOUT,
  VISION,
  MISSIONS,
  VALUES,
  PROFILE_INTRO,
  HISTORY,
  CONTACT,
  CTA,
  EMIS,
  FACILITIES,
} from '../data/site.js'
import { NEWS } from '../data/news.js'
import { ACTIVITIES } from '../data/activities.js'
import { UNITS } from '../data/units.js'
import { GALLERY_DIVISIONS } from '../data/gallery.js'
import { VIDEOS } from '../data/videos.js'
import { FOUNDATION_LEADER, FOUNDATION_STRUCTURE, TEACHERS } from '../data/people.js'

const replace = (target, next) => {
  target.length = 0
  target.push(...next)
}

// Guard helpers: data dari database bisa kosong atau bentuknya beda dari
// data bawaan (array, string, atau objek). Semua fungsi ini tidak pernah
// melempar error; hasil kosong selalu berupa array kosong atau fallback.
const asArray = (value) => (Array.isArray(value) ? value : [])

const asLines = (value) => {
  if (Array.isArray(value)) return value.map((line) => String(line ?? ''))
  const text = String(value || '').trim()
  return text ? text.split(/\n+/).map((line) => line.trim()).filter(Boolean) : []
}

const asText = (value) => (typeof value === 'string' ? value : value == null ? '' : String(value))

const asCta = (value, fallback) => {
  if (typeof value === 'string' && value.trim()) return { label: value, to: fallback.to }
  if (value && typeof value === 'object')
    return { label: asText(value.label) || fallback.label, to: asText(value.to) || fallback.to }
  return fallback
}

const normalizeCtaBlock = (block, fallback) => {
  if (!block || typeof block !== 'object') return fallback
  return {
    ...fallback,
    ...block,
    primaryCta: asCta(block.primaryCta, fallback.primaryCta),
    secondaryCta: asCta(block.secondaryCta, fallback.secondaryCta),
  }
}

const normalizeHero = (hero) => {
  if (!hero || typeof hero !== 'object') return null
  const titleLines = asLines(hero.titleLines)
  return {
    ...hero,
    titleLines: titleLines.length ? titleLines : undefined,
    primaryCta: hero.primaryCta ? asCta(hero.primaryCta, { label: '', to: '/profil' }) : undefined,
    secondaryCta: hero.secondaryCta ? asCta(hero.secondaryCta, { label: '', to: '/kegiatan' }) : undefined,
  }
}

const normalizeAbout = (about) => {
  if (!about || typeof about !== 'object') return null
  const titleLines = asLines(about.titleLines)
  const paragraphs = asLines(about.paragraphs)
  return {
    ...about,
    titleLines: titleLines.length ? titleLines : undefined,
    paragraphs: paragraphs.length ? paragraphs : undefined,
    highlights: Array.isArray(about.highlights) ? about.highlights : undefined,
  }
}

const normalizeContact = (contact) => {
  if (!contact || typeof contact !== 'object') return null
  return {
    ...contact,
    address: asText(contact.address),
    addressLabel: asText(contact.addressLabel),
    phone: asText(contact.phone),
    whatsapp: asText(contact.whatsapp),
    email: asText(contact.email),
    hours: asText(contact.hours),
    hoursDetail: asText(contact.hoursDetail),
    mapsUrl: asText(contact.mapsUrl),
    heroBadge: asText(contact.heroBadge),
    heroTitle: asText(contact.heroTitle),
    heroSubtitle: asText(contact.heroSubtitle),
    heroImage: asText(contact.heroImage),
    social: asArray(contact.social)
      .filter((item) => item && typeof item === 'object' && (asText(item.label) || asText(item.href)))
      .map((item, index) => ({
        id: item.id ?? index + 1,
        label: asText(item.label),
        href: asText(item.href),
        icon: asText(item.icon),
      })),
  }
}

const normalizeUnitSpeech = (speech) => {
  if (!speech || typeof speech !== 'object') return null
  const paragraphs = asLines(speech.paragraphs)
  return {
    title: asText(speech.title),
    lead: asText(speech.lead),
    paragraphs,
  }
}

const normalizeUnitProfile = (profile) => {
  if (!profile || typeof profile !== 'object') return null
  const items = Array.isArray(profile.items) ? profile.items : []
  return { title: asText(profile.title), subtitle: asText(profile.subtitle), items }
}

const normalizeUnitExtra = (extra) => {
  if (!extra || typeof extra !== 'object') return null
  const items = asArray(extra.items).map((item, index) => ({
    id: item?.id ?? index + 1,
    title: asText(item?.title),
    text: asText(item?.text),
    tags: asArray(item?.tags).map(String),
  }))
  return {
    ...extra,
    items,
    extracurricular: asArray(extra.extracurricular).map(String),
    assessments: asArray(extra.assessments).map(String),
  }
}

const normalizeUnitLeader = (leader, name) => {
  const source = leader && typeof leader === 'object' ? leader : {}
  return {
    name: asText(source.name) || asText(name),
    role: asText(source.role),
    photo: asText(source.photo),
  }
}

const normalizeUnit = (item, fallbackUnit) => {
  const data = item.data && typeof item.data === 'object' ? item.data : {}
  const fallback = fallbackUnit || {}
  const hasData = (key) => Object.hasOwn(data, key) && data[key] !== undefined
  const leader = normalizeUnitLeader(hasData('leader') ? data.leader : fallback.leader, item.leader_name || fallbackUnit?.leader?.name)
  const speech = hasData('speech') ? normalizeUnitSpeech(data.speech) : normalizeUnitSpeech(fallback.speech ?? data.speech)
  const profile = hasData('profile') ? normalizeUnitProfile(data.profile) ?? { title: '', subtitle: '', items: [] } : normalizeUnitProfile(fallback.profile) ?? { title: '', subtitle: '', items: [] }
  const extra = normalizeUnitExtra(hasData('extra') ? data.extra : fallback.extra)
  const emis = hasData('emis') && data.emis && typeof data.emis === 'object' ? { ...data.emis, stats: asArray(data.emis.stats) } : hasData('emis') ? null : fallback.emis ?? null
  const curriculum = hasData('curriculum') && data.curriculum && typeof data.curriculum === 'object' ? data.curriculum : hasData('curriculum') ? null : fallback.curriculum ?? null
  // Jumlah siswa: kolom `students` di database menang. Bila masih 0,
  // pakai nilai bawaan website supaya tampilan tidak kosong.
  const rawStudents = Number(item.students)
  const students = Number.isFinite(rawStudents) && rawStudents > 0 ? Math.trunc(rawStudents) : Number(fallback.students) || 0
  const isStudentLabel = (label) => /santri|siswa|peserta didik/i.test(asText(label))
  const syncStudents = (list) =>
    !students
      ? list
      : list.some((stat) => isStudentLabel(stat?.label))
        ? list.map((stat) => (isStudentLabel(stat?.label) ? { ...stat, value: String(students) } : stat))
        : [{ id: 1, label: 'Siswa', value: String(students) }, ...list]
  const baseStats = hasData('stats') && Array.isArray(data.stats)
      ? data.stats.map((stat, index) => ({ id: stat?.id ?? index + 1, label: asText(stat?.label), value: asText(stat?.value) }))
      : asArray(fallback.stats)
  const syncedProfile = profile && students
    ? {
        ...profile,
        items: asArray(profile.items).map((entry) =>
          isStudentLabel(entry?.label) && /total/i.test(asText(entry?.label))
            ? { ...entry, value: `${students} Orang` }
            : entry,
        ),
      }
    : profile
  const syncedEmis = emis && students
    ? { ...emis, stats: asArray(emis.stats).map((stat) => (isStudentLabel(stat?.label) ? { ...stat, value: String(students) } : { ...stat, value: asText(stat?.value) })) }
    : emis
  return {
    ...fallback,
    ...data,
    speech,
    profile: syncedProfile,
    extra,
    emis: syncedEmis,
    curriculum,
    features: hasData('features') ? asArray(data.features) : asArray(fallback.features),
    programs: hasData('programs') && Array.isArray(data.programs) ? data.programs : asArray(fallback.programs),
    programsTitle: hasData('programsTitle') ? asText(data.programsTitle) : fallback.programsTitle || '',
    programsText: hasData('programsText') ? asText(data.programsText) : fallback.programsText || '',
    programLabel: hasData('programLabel') ? asText(data.programLabel) : asText(fallback.programLabel),
    stats: syncStudents(baseStats),
    id: item.id,
    slug: item.slug,
    name: item.name || fallback.name || '',
    shortName: item.short_name || item.name || fallback.shortName || '',
    level: item.level || fallback.level || '',
    leader,
    tagline: item.tagline || fallback.tagline || '',
    description: item.description || fallback.description || '',
    logo: item.logo || fallback.logo || '',
    heroImage: item.hero_image || fallback.heroImage || '',
    programCount: item.program_count || 0,
    students,
  }
}

const dateLabel = (value) => {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return String(value)
  return date.toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' })
}

export async function hydrateContent() {
  if (!supabase) return

  const [settings, units, news, activities, divisions, photos, videos, facilities, people] =
    await Promise.all([
      supabase.from('site_settings').select('*').eq('id', 1).maybeSingle(),
      supabase.from('units').select('*').eq('published', true).order('sort_order'),
      supabase.from('news').select('*').eq('status', 'published').order('date', { ascending: false }),
      supabase.from('activities').select('*').order('date', { ascending: false }),
      supabase.from('gallery_divisions').select('*').order('sort_order'),
      supabase.from('gallery_photos').select('*').order('sort_order'),
      supabase.from('videos').select('*').order('sort_order'),
      supabase.from('facilities').select('*').order('sort_order'),
      supabase.from('people').select('*').order('sort_order'),
    ])

  const errors = [settings, units, news, activities, divisions, photos, videos, facilities, people]
    .map((result) => result.error)
    .filter(Boolean)
  if (errors.length) {
    console.warn('Sebagian data Supabase gagal dimuat:', errors.map((error) => error.message))
  }

  // -------------------------------------------------------------------------
  // Pengaturan situs
  // -------------------------------------------------------------------------
  const row = settings.data
  if (row) {
    Object.assign(SITE, {
      shortName: row.short_name || SITE.shortName,
      name: row.name || SITE.name,
      tagline: row.tagline || SITE.tagline,
      foundedYear: row.founded_year || SITE.foundedYear,
      foundedLabel: `Sejak ${row.founded_year || SITE.foundedYear}`,
      logo: row.logo || SITE.logo,
      description: row.description || SITE.description,
      metaDescription: row.meta_description || SITE.metaDescription,
    })
    const hero = normalizeHero(row.hero)
    if (hero) Object.assign(HERO, Object.fromEntries(Object.entries(hero).filter(([, v]) => v !== undefined)))
    if (Array.isArray(row.stats_home) && row.stats_home.length) replace(STATS, row.stats_home)
    const about = normalizeAbout(row.about)
    if (about) Object.assign(ABOUT, Object.fromEntries(Object.entries(about).filter(([, v]) => v !== undefined)))
    if (row.profile && typeof row.profile === 'object') {
      const paragraphs = asLines(row.profile.paragraphs)
      PROFILE_INTRO.subtitle = paragraphs[0] || PROFILE_INTRO.subtitle
      PROFILE_INTRO.image =
        row.profile.heroImage || row.profile.image || PROFILE_INTRO.image
      if (typeof row.profile.vision === 'string' && row.profile.vision.trim()) VISION.text = row.profile.vision
      if (Array.isArray(row.profile.missions) && row.profile.missions.length) replace(MISSIONS, row.profile.missions.map(String))
    }
    if (typeof row.vision === 'string' && row.vision.trim()) VISION.text = row.vision
    if (Array.isArray(row.missions) && row.missions.length) replace(MISSIONS, row.missions.map(String))
    if (Array.isArray(row.values_list) && row.values_list.length) {
      replace(
        VALUES,
        row.values_list.map((value, index) =>
          typeof value === 'string'
            ? { id: index + 1, title: value, text: '', icon: 'heart' }
            : { id: value?.id ?? index + 1, title: asText(value?.title), text: asText(value?.text), icon: asText(value?.icon) || 'heart' },
        ),
      )
    }
    if (Array.isArray(row.history) && row.history.length) replace(HISTORY, row.history.map(String))
    const contact = normalizeContact(row.contact)
    if (contact) Object.assign(CONTACT, contact)
    if (row.cta && typeof row.cta === 'object' && Object.keys(row.cta).length) Object.assign(CTA, normalizeCtaBlock(row.cta, CTA))
    if (row.emis && typeof row.emis === 'object' && Object.keys(row.emis).length) Object.assign(EMIS, row.emis)
  }

  // -------------------------------------------------------------------------
  // Berita
  // -------------------------------------------------------------------------
  if (news.data) {
    replace(
      NEWS,
      news.data.map((item) => ({
        id: item.id,
        slug: item.slug,
        title: asText(item.title),
        excerpt: asText(item.excerpt),
        content: asLines(item.content),
        category: item.category || '',
        date: item.date,
        // Selalu dari kolom date, supaya label lama tidak tertinggal
        // saat tanggal diubah dari dashboard.
        dateLabel: dateLabel(item.date),
        author: asText(item.author),
        authorRole: item.author_role || '',
        readTime: item.read_time || '',
        views: item.views || 0,
        image: item.image || '',
        tagColor: item.tag_color || 'bg-grad-green',
        tagText: item.tag_text || '',
      })),
    )
  }

  // -------------------------------------------------------------------------
  // Kegiatan
  // -------------------------------------------------------------------------
  if (activities.data) {
    replace(
      ACTIVITIES,
      activities.data.map((item) => ({
        id: item.id,
        slug: item.slug,
        title: item.title,
        category: item.category || '',
        division: item.division || '',
        status: item.status || 'upcoming',
        date: item.date,
        // Sama seperti berita: label dihitung dari date, bukan date_label.
        dateLabel: dateLabel(item.date),
        time: item.time || '',
        location: item.location || '',
        image: item.image || '',
        excerpt: asText(item.excerpt),
        content: asLines(item.content),
        agenda: asArray(item.agenda)
          .filter((a) => a && typeof a === 'object')
          .map((a) => ({ time: asText(a.time), text: asText(a.text) })),
        tag: item.tag || '',
        badgeColor: item.badge_color || 'bg-grad-green',
        featured: Boolean(item.featured),
      })),
    )
  }

  // -------------------------------------------------------------------------
  // Unit pendidikan
  // -------------------------------------------------------------------------
  if (units.data?.length) {
    const fallbackBySlug = new Map(UNITS.map((u) => [u.slug, u]))
    replace(UNITS, units.data.map((item) => normalizeUnit(item, fallbackBySlug.get(item.slug))))
  }

  // -------------------------------------------------------------------------
  // Galeri
  // -------------------------------------------------------------------------
  // Divisi boleh kosong: website tetap menampilkan tab filter dari data bawaan
  // tanpa foto. Foto selalu dipetakan dari tabel agar daftar bisa kosong.
  if (divisions.data) {
    const photoRows = photos.data || []
    const divisionById = new Map(divisions.data.map((item) => [item.id, item]))
    const photosOf = (id) =>
      photoRows
        .filter((photo) => photo.division_id === id)
        .map((photo) => ({
          src: asText(photo.src),
          title: asText(photo.title),
          description: asText(photo.description),
        }))
    const merged =
      divisions.data.length >= GALLERY_DIVISIONS.length
        ? divisions.data.map((item) => ({
            id: item.id,
            name: item.name,
            title: item.title || '',
            description: item.description || '',
            cover: item.cover || '',
            unitSlug: item.unit_slug,
            photos: photosOf(item.id),
          }))
        : GALLERY_DIVISIONS.map((item) => ({
            ...item,
            ...(divisionById.get(item.id) || {}),
            unitSlug: divisionById.get(item.id)?.unit_slug ?? item.unitSlug,
            photos: photosOf(item.id),
          }))
    replace(GALLERY_DIVISIONS, merged)
  }

  // -------------------------------------------------------------------------
  // Video dan fasilitas
  // -------------------------------------------------------------------------
  if (videos.data) {
    replace(
      VIDEOS,
      videos.data.map((item) => ({
        id: item.id,
        title: item.title,
        division: item.division || '',
        file: item.file || '',
        thumbnail: item.thumbnail || '',
        duration: item.duration || '',
        description: item.description || '',
        // Video beranda dipilih dari dashboard.
        featured: Boolean(item.featured),
      })),
    )
  }

  if (facilities.data?.length) {
    replace(
      FACILITIES,
      facilities.data.map((item) => ({
        id: item.id,
        title: item.title,
        text: item.text || '',
        image: item.image || '',
      })),
    )
  }

  // -------------------------------------------------------------------------
  // Struktur dan pengurus
  // -------------------------------------------------------------------------
  // Satu orang hanya satu data. Data Supabase menimpa penuh data bawaan,
  // termasuk bila kosong, supaya website selalu cocok dengan dashboard.
  // Tingkat dashboard diterjemahkan: Pimpinan -> leader, Unit/Kepala Sekolah
  // -> unit, Guru -> guru. Kepala sekolah juga guru, jadi daftar guru
  // memuat tingkat Unit dan Guru, tanpa nama yang sama dua kali.
  if (people.data) {
    const normalizeLevel = (level) => {
      const value = String(level || '').trim().toLowerCase()
      if (value === 'pimpinan') return 'leader'
      if (value === 'guru') return 'guru'
      return 'unit'
    }
    const cleanName = (name) =>
      String(name || '')
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]/g, '')
    const mapped = people.data.map((item) => ({
      id: item.id,
      name: asText(item.name),
      role: asText(item.role),
      level: normalizeLevel(item.level),
      unit: asText(item.unit),
      description: asText(item.description),
      photo: asText(item.photo),
    }))
    // Kepala sekolah menang bila satu nama punya lebih dari satu data.
    const rank = (level) => (level === 'leader' ? 0 : level === 'unit' ? 1 : 2)
    const byName = new Map()
    for (const person of mapped) {
      const key = cleanName(person.name)
      if (!key) continue
      const current = byName.get(key)
      if (!current || rank(person.level) < rank(current.level)) byName.set(key, person)
    }
    const structure = mapped.filter(
      (person) => cleanName(person.name) && byName.get(cleanName(person.name)) === person,
    )
    replace(FOUNDATION_STRUCTURE, structure)
    const leader = structure.find((item) => item.level === 'leader')
    if (leader) {
      Object.assign(FOUNDATION_LEADER, {
        name: leader.name || FOUNDATION_LEADER.name,
        role: leader.role || FOUNDATION_LEADER.role,
        photo: leader.photo || FOUNDATION_LEADER.photo,
        quote: FOUNDATION_LEADER.quote,
      })
    }
    // Kepala sekolah adalah guru juga. Guru belum tentu kepala sekolah.
    replace(
      TEACHERS,
      structure.filter((item) => item.level === 'unit' || item.level === 'guru'),
    )
  }
}
