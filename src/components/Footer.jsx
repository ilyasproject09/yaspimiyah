import { Link } from 'react-router-dom'
import { SITE, CONTACT } from '../data/site.js'
import { FOOTER_LINKS, getUnitLinks } from '../data/navigation.js'

export default function Footer() {
  return (
    <footer className="bg-primary-dark text-emerald-100">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-12 grid gap-8 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <img src={SITE.logo} alt={`Logo ${SITE.shortName}`} className="w-10 h-10 object-contain bg-white rounded-lg p-1" />
            <div>
              <div className="font-display font-bold text-white text-lg leading-tight">{SITE.shortName}</div>
              <div className="text-[11px] opacity-70">{SITE.tagline}</div>
            </div>
          </div>
          <p className="text-sm opacity-80 leading-relaxed">{SITE.description}</p>
        </div>

        <div>
          <h4 className="font-display font-semibold text-white mb-3">Navigasi</h4>
          <ul className="space-y-2 text-sm opacity-80">
            {FOOTER_LINKS.navigation.map((l) => (
              <li key={l.id}><Link to={l.to} className="hover:text-accent">{l.label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display font-semibold text-white mb-3">Unit Pendidikan</h4>
          <ul className="space-y-2 text-sm opacity-80">
            {getUnitLinks().map((u) => (
              <li key={u.id}><Link to={u.to} className="hover:text-accent">{u.label}</Link></li>
            ))}
          </ul>
          <h4 className="font-display font-semibold text-white mt-5 mb-3">Layanan</h4>
          <ul className="space-y-2 text-sm opacity-80">
            {FOOTER_LINKS.services.map((l) => (
              <li key={l.id}><Link to={l.to} className="hover:text-accent">{l.label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display font-semibold text-white mb-3">Hubungi Kami</h4>
          <ul className="space-y-2 text-sm opacity-80">
            <li>{CONTACT.address}</li>
            <li>{CONTACT.phone}</li>
            <li>{CONTACT.email}</li>
            <li>{CONTACT.hours} · {CONTACT.hoursDetail}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-2 text-xs opacity-60">
          <span>© {new Date().getFullYear()} {SITE.shortName} - {SITE.name}. All Rights Reserved.</span>
          <span>Kebijakan Privasi · Syarat &amp; Ketentuan</span>
        </div>
      </div>
    </footer>
  )
}
