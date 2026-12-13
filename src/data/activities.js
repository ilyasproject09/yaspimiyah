// Data kegiatan dan agenda YASPIMIYAH.
// status: 'upcoming' (akan datang) atau 'done' (telah terlaksana).

export const ACTIVITY_CATEGORIES = ['Semua', 'Pendidikan', 'Keagamaan', 'Sosial', 'Prestasi', 'Kepesantrenan']

export const ACTIVITIES = []

export function getActivityBySlug(slug) {
  return ACTIVITIES.find((activity) => activity.slug === slug)
}

export function getUpcomingActivities(limit = 3) {
  return ACTIVITIES.filter((activity) => activity.status === 'upcoming').slice(0, limit)
}
