import { getUpcomingActivities } from '../data/activities.js'

function buildItems() {
  const upcoming = getUpcomingActivities(6)

  if (upcoming.length === 0) {
    return ['Belum ada agenda kegiatan yang akan datang.']
  }

  return upcoming.map(
    (activity) =>
      `${activity.title} — ${activity.dateLabel}, ${activity.time} di ${activity.location}.`,
  )
}

export default function RunningText() {
  const items = buildItems()

  return (
    <div
      aria-label="Informasi kegiatan yang akan datang"
      className="fixed inset-x-0 bottom-0 z-50 flex items-center btn-grad-accent text-primary-dark"
    >
      <span className="shrink-0 bg-grad-green px-3 py-2 text-[10px] font-bold uppercase tracking-[.18em] text-accent sm:px-4 sm:text-xs">
        Agenda
      </span>
      <div className="overflow-hidden">
        <div className="running-text-track flex w-max py-2 text-xs sm:text-sm">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex">
              {items.map((text) => (
                <span key={text} className="flex items-center gap-3 px-6">
                  <span className="text-primary-dark">✦</span>
                  <span className="whitespace-nowrap">{text}</span>
                  <span className="text-primary-dark">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
