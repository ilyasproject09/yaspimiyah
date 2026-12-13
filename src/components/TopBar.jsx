import { SITE, CONTACT } from '../data/site.js'

const ICONS = {
  facebook: (
    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
  ),
  instagram: (
    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
  ),
  youtube: (
    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29 29 0 001 11.75a29 29 0 00-4.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
  ),
}

function socialIcon(item) {
  const key = String(item.icon || item.label || '').toLowerCase()
  if (key.includes('face')) return ICONS.facebook
  if (key.includes('insta')) return ICONS.instagram
  if (key.includes('you')) return ICONS.youtube
  return <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9" /><path d="M8 15h8M11 9v6" /></svg>
}

export default function TopBar() {
  const socials = Array.isArray(CONTACT.social) ? CONTACT.social : []
  return (
    <div className="bg-primary-dark text-emerald-100 text-xs">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-6">
          <span className="flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
            {CONTACT.phone}
          </span>
          <span className="flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 5L2 7"/></svg>
            {CONTACT.email}
          </span>
          <span className="hidden md:flex items-center gap-1.5 opacity-80">
            <svg className="w-3.5 h-3.5 text-emerald-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
            {CONTACT.addressLabel}
          </span>
        </div>
        <div className="hidden sm:flex items-center gap-4">
          <span className="text-accent font-medium tracking-wider text-[11px]">PORTAL RESMI {SITE.shortName}</span>
          <span className="w-px h-3 bg-white/20" />
          <div className="flex items-center gap-3 opacity-90">
            {socials.map((item, index) => (
              <a key={item.id ?? index} href={item.href || '#'} aria-label={item.label || 'Media sosial'} className="hover:text-accent transition">
                {socialIcon(item)}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
