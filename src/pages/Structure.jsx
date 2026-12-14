import PageHero from '../components/PageHero.jsx'
import { SITE } from '../data/site.js'
import { FOUNDATION_STRUCTURE } from '../data/people.js'

const initials = (name = '') =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase()

function PersonPhoto({ person, sizeClass }) {
  if (person.photo) {
    return (
      <img
        src={person.photo}
        alt={person.name}
        className={`${sizeClass} rounded-full object-cover mx-auto mb-3 border-4 border-bg-soft`}
        onError={(event) => {
          event.currentTarget.style.display = 'none'
        }}
      />
    )
  }
  return (
    <span
      className={`${sizeClass} rounded-full bg-primary/10 text-primary font-display font-bold flex items-center justify-center mx-auto mb-3 border-4 border-bg-soft`}
      aria-hidden="true"
    >
      {initials(person.name) || '—'}
    </span>
  )
}

// Satu orang hanya satu data. Kepala sekolah ada di tingkat unit,
// dan ikut ditampilkan di bagian guru. Guru belum tentu kepala sekolah.
export default function Structure() {
  const leaders = FOUNDATION_STRUCTURE.filter((p) => p.level === 'leader')
  const unitHeads = FOUNDATION_STRUCTURE.filter((p) => p.level === 'unit')
  const teachers = FOUNDATION_STRUCTURE.filter((p) => p.level === 'unit' || p.level === 'guru')

  return (
    <div className="bg-white">
      <PageHero
        badge="TATA KELOLA LEMBAGA"
        title={`Struktur Organisasi ${SITE.shortName}`}
        subtitle={`Bagan kepengurusan ${SITE.name} yang amanah, profesional, dan berintegritas tinggi.`}
        image="/Assets/2.png"
      />

      <section className="py-16 bg-bg-soft">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          {leaders.length === 0 && unitHeads.length === 0 && teachers.length === 0 && (
            <p className="text-center text-muted text-sm">
              Belum ada data pengurus. Tambahkan pengurus di dashboard.
            </p>
          )}

          {/* Pimpinan yayasan */}
          {leaders.map((leader) => (
            <div key={leader.id}>
              <div className="flex justify-center mb-2">
                <div className="bg-white rounded-2xl border border-border p-6 text-center w-full max-w-sm shadow-sm">
                  <PersonPhoto person={leader} sizeClass="w-24 h-24" />
                  <div className="font-display font-bold text-lg text-dark">{leader.name}</div>
                  <div className="text-primary text-xs font-semibold mt-1">{leader.role}</div>
                  {leader.unit && (
                    <div className="text-muted text-[11px] mt-1">{leader.unit}</div>
                  )}
                  <p className="text-muted text-xs mt-2 leading-relaxed">{leader.description}</p>
                  <span className="inline-block mt-3 px-3 py-1 rounded-full btn-grad-accent text-primary-dark text-[11px] font-bold tracking-wider">
                    PIMPINAN YAYASAN
                  </span>
                </div>
              </div>
              <div className="flex justify-center">
                <div className="w-0.5 h-10 bg-border" />
              </div>
            </div>
          ))}

          {/* Kepala sekolah (kepala unit) */}
          {unitHeads.length > 0 && (
            <>
              <div className="text-center mb-6">
                <div className="text-primary font-display font-bold text-xs tracking-widest mb-2">
                  KEPALA SEKOLAH
                </div>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-dark">
                  Pimpinan Unit Pendidikan
                </h2>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                {unitHeads.map((person) => (
                  <div
                    key={person.id}
                    className="bg-white rounded-2xl border border-border p-6 text-center shadow-sm"
                  >
                    <PersonPhoto person={person} sizeClass="w-24 h-24" />
                    <div className="font-display font-bold text-base text-dark leading-snug">
                      {person.name}
                    </div>
                    <div className="text-primary text-xs font-semibold mt-1">{person.role}</div>
                    {person.unit && (
                      <div className="text-muted text-[11px] mt-1">{person.unit}</div>
                    )}
                    <p className="text-muted text-xs mt-2 leading-relaxed">{person.description}</p>
                  </div>
                ))}
              </div>
              <div className="flex justify-center">
                <div className="w-0.5 h-10 bg-border" />
              </div>
            </>
          )}

          {/* Guru: kepala sekolah otomatis termasuk, guru biasa hanya di sini */}
          {teachers.length > 0 && (
            <>
              <div className="text-center mb-6">
                <div className="text-primary font-display font-bold text-xs tracking-widest mb-2">
                  TENAGA PENDIDIK
                </div>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-dark">
                  Guru Yaspimiyah
                </h2>
                <p className="text-muted text-sm mt-2">
                  Kepala sekolah juga mengajar sebagai guru. Guru belum tentu kepala sekolah.
                </p>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {teachers.map((person) => (
                  <div
                    key={person.id}
                    className="bg-white rounded-2xl border border-border p-5 text-center shadow-sm"
                  >
                    <PersonPhoto person={person} sizeClass="w-20 h-20" />
                    <div className="font-display font-bold text-sm text-dark leading-snug">
                      {person.name}
                    </div>
                    <div className="text-[11px] text-primary font-semibold mt-1">
                      {person.level === 'unit' ? 'Kepala Sekolah' : person.role || 'Guru'}
                    </div>
                    {person.unit && (
                      <div className="text-muted text-[11px] mt-1">{person.unit}</div>
                    )}
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  )
}
