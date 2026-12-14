import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { SITE } from '../data/site.js'
import { NAV_LINKS, getUnitLinks } from '../data/navigation.js'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [unitOpen, setUnitOpen] = useState(false)
  const unitRef = useRef(null)

  useEffect(() => {
    if (!unitOpen) return
    const onPointerDown = (e) => {
      if (unitRef.current && !unitRef.current.contains(e.target)) setUnitOpen(false)
    }
    const onKeyDown = (e) => { if (e.key === 'Escape') setUnitOpen(false) }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [unitOpen])

  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded-md transition ${isActive ? 'text-primary bg-bg-soft font-semibold' : 'text-dark hover:text-primary hover:bg-bg-soft'}`

  return (
    <header className="bg-white border-b border-border sticky top-0 z-40">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <img src={SITE.logo} alt={`Logo ${SITE.shortName}`} className="w-10 h-10 object-contain" />
          <div className="leading-tight">
            <div className="font-display font-bold text-dark text-sm">{SITE.shortName}</div>
            <div className="text-[10px] text-muted">{SITE.tagline}</div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1 text-sm font-medium">
          {NAV_LINKS.slice(0, 2).map((l) => (
            <NavLink key={l.id} to={l.to} className={linkClass}>{l.label}</NavLink>
          ))}
          <div className="relative group" ref={unitRef}>
            <button
              type="button"
              aria-expanded={unitOpen}
              onClick={() => setUnitOpen((v) => !v)}
              className="px-3 py-2 rounded-md text-dark hover:text-primary hover:bg-bg-soft transition inline-flex items-center gap-1"
            >
              Unit Pendidikan
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6" /></svg>
            </button>
            <div className={`absolute left-0 top-full pt-1 w-64 ${unitOpen ? 'block' : 'hidden group-hover:block'}`}>
              <div className="bg-white border border-border rounded-2xl shadow-lg py-2">
                {getUnitLinks().map((u) => (
                  <Link
                    key={u.id}
                    to={u.to}
                    onClick={() => setUnitOpen(false)}
                    className="block px-4 py-2 text-sm text-dark hover:bg-bg-soft hover:text-primary"
                  >
                    {u.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          {NAV_LINKS.slice(2).map((l) => (
            <NavLink key={l.id} to={l.to} className={linkClass}>{l.label}</NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link to="/donasi" className="hidden md:inline-flex items-center gap-2 btn-grad-accent text-accent-dark text-sm font-display font-bold px-4 py-2 rounded-full transition hover:-translate-y-0.5">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" /></svg>
            Donasi
          </Link>
          <Link to="/kontak" className="hidden md:inline-flex items-center gap-2 btn-grad-green text-white text-sm font-display font-semibold px-4 py-2 rounded-full hover:bg-grad-green transition">
            Pendaftaran
          </Link>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-border text-dark hover:bg-bg-soft"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? <path d="M6 18L18 6M6 6l12 12" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border bg-white">
          <nav className="max-w-[1280px] mx-auto px-4 py-3 flex flex-col gap-1">
            {NAV_LINKS.map((l) => (
              <NavLink key={l.id} to={l.to} onClick={() => setOpen(false)} className="px-3 py-2 rounded-md text-dark hover:text-primary hover:bg-bg-soft transition">
                {l.label}
              </NavLink>
            ))}
            <div className="px-3 pt-2 pb-1 text-[11px] font-bold tracking-widest text-muted">UNIT PENDIDIKAN</div>
            {getUnitLinks().map((u) => (
              <Link key={u.id} to={u.to} onClick={() => setOpen(false)} className="px-3 py-2 rounded-md text-dark hover:text-primary hover:bg-bg-soft transition">
                {u.label}
              </Link>
            ))}
            <Link to="/donasi" onClick={() => setOpen(false)} className="mt-2 inline-flex items-center justify-center gap-2 btn-grad-accent text-accent-dark text-sm font-display font-bold px-4 py-2 rounded-full transition">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" /></svg>
              Donasi Sekarang
            </Link>
            <Link to="/kontak" onClick={() => setOpen(false)} className="mt-2 inline-flex items-center justify-center gap-2 btn-grad-green text-white text-sm font-display font-semibold px-4 py-2 rounded-full hover:bg-grad-green transition">
              Pendaftaran
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
