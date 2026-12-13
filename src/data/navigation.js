// Menu navigasi situs. Unit pendidikan diambil dari data units.js.

import { UNITS } from './units.js'

export const NAV_LINKS = [
  { id: 1, label: 'Beranda', to: '/' },
  { id: 2, label: 'Profil', to: '/profil' },
  { id: 3, label: 'Struktur', to: '/struktur' },
  { id: 4, label: 'Berita', to: '/berita' },
  { id: 5, label: 'Kegiatan', to: '/kegiatan' },
  { id: 6, label: 'Galeri', to: '/galeri' },
  { id: 7, label: 'Video', to: '/video' },
  { id: 8, label: 'Kontak', to: '/kontak' },
]

export const UNIT_LINKS = UNITS.map((unit) => ({
  id: unit.id,
  label: unit.shortName,
  to: `/unit/${unit.slug}`,
}))

// Dibaca ulang tiap render supaya ikut data terbaru dari database.
export function getUnitLinks() {
  return UNITS.map((unit) => ({ id: unit.id, label: unit.shortName, to: `/unit/${unit.slug}` }))
}

export const FOOTER_LINKS = {
  navigation: NAV_LINKS.filter((link) => ['/', '/profil', '/berita', '/galeri', '/kontak'].includes(link.to)),
  services: [
    { id: 1, label: 'Galeri Foto', to: '/galeri' },
    { id: 2, label: 'Video Dokumentasi', to: '/video' },
    { id: 3, label: 'Agenda Kegiatan', to: '/kegiatan' },
    { id: 4, label: 'Kontak & Pendaftaran', to: '/kontak' },
  ],
}
