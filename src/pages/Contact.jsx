import { useState } from 'react'
import PageHero from '../components/PageHero.jsx'
import { SITE, CONTACT } from '../data/site.js'
import { UNITS } from '../data/units.js'
import { isSupabaseConfigured, supabase } from '../lib/supabase.js'
import { Spinner } from '../components/LoadingOverlay.jsx'
import { withLoading } from '../lib/loading.js'

const emptyForm = { name: '', email: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(emptyForm)
  const [status, setStatus] = useState('')
  const [sending, setSending] = useState(false)

  const info = [
    {
      id: 1,
      title: 'Alamat',
      value: CONTACT.address,
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" /></svg>
      ),
    },
    {
      id: 2,
      title: 'Telepon / WhatsApp',
      value: CONTACT.phone,
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" /></svg>
      ),
    },
    {
      id: 3,
      title: 'Email',
      value: CONTACT.email,
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 5L2 7" /></svg>
      ),
    },
    {
      id: 4,
      title: 'Jam Operasional',
      value: `${CONTACT.hours} · ${CONTACT.hoursDetail}`,
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>
      ),
    },
  ]

  const submit = async (event) => {
    event.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus('Nama, email, dan pesan wajib diisi.')
      return
    }
    setSending(true)
    setStatus('')
    try {
      if (isSupabaseConfigured && supabase) {
        await withLoading('Mengirim pesan...', async () => {
          const { error } = await supabase.from('messages').insert({
            name: form.name,
            email: form.email,
            message: form.message,
          })
          if (error) throw error
        })
      }
      setForm(emptyForm)
      setStatus('Terima kasih. Pesan Anda sudah kami terima.')
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Pesan gagal dikirim. Coba lagi.')
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="bg-white">
      <PageHero badge={CONTACT.heroBadge || 'HUBUNGI KAMI'} title={CONTACT.heroTitle || 'Kontak & Lokasi Yayasan'} subtitle={CONTACT.heroSubtitle || 'Silakan hubungi sekretariat kami untuk pertanyaan seputar program, pendaftaran, dan kerjasama.'} image={CONTACT.heroImage || '/Assets/1.jpeg'} />
      <section className="py-12 bg-bg-soft">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-8">
          {/* Form */}
          <div className="bg-white rounded-2xl border border-border p-8 shadow-sm">
            <h2 className="font-display font-bold text-xl text-dark mb-6">Kirim Pesan</h2>
            <form className="space-y-4" onSubmit={submit}>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-dark mb-1.5 block">Nama Lengkap</label>
                  <input
                    className="w-full px-4 py-2.5 rounded-2xl border border-border bg-bg-soft/40 text-sm outline-none focus:border-primary"
                    placeholder="Nama Anda"
                    value={form.name}
                    onChange={(event) => setForm({ ...form, name: event.target.value })}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-dark mb-1.5 block">Email</label>
                  <input
                    type="email"
                    className="w-full px-4 py-2.5 rounded-2xl border border-border bg-bg-soft/40 text-sm outline-none focus:border-primary"
                    placeholder="email@contoh.com"
                    value={form.email}
                    onChange={(event) => setForm({ ...form, email: event.target.value })}
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-dark mb-1.5 block">Pesan</label>
                <textarea
                  rows={5}
                  className="w-full px-4 py-2.5 rounded-2xl border border-border bg-bg-soft/40 text-sm outline-none focus:border-primary resize-none"
                  placeholder="Tulis pesan Anda..."
                  value={form.message}
                  onChange={(event) => setForm({ ...form, message: event.target.value })}
                />
              </div>
              {status && <p className="text-xs text-primary">{status}</p>}
              <button
                type="submit"
                disabled={sending}
                aria-busy={sending || undefined}
                className="inline-flex items-center gap-2 btn-grad-green text-white font-display font-bold text-sm px-6 py-3 rounded-2xl hover:bg-grad-green transition disabled:opacity-60"
              >
                {sending && <Spinner size={16} />}
                {sending ? 'Mengirim...' : 'Kirim Pesan'}
              </button>
            </form>
          </div>

          {/* Info */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-border p-6 shadow-sm space-y-4">
              <h2 className="font-display font-bold text-xl text-dark">Informasi Kontak</h2>
              {info.map((x) => (
                <div key={x.id} className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0">{x.icon}</div>
                  <div>
                    <div className="font-display font-bold text-sm text-dark">{x.title}</div>
                    <div className="text-sm text-muted">{x.value}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-2xl border border-border p-6 shadow-sm">
              <h2 className="font-display font-bold text-xl text-dark mb-4">Kontak Unit Pendidikan</h2>
              <div className="space-y-3">
                {UNITS.map((u) => (
                  <div key={u.id} className="flex items-center gap-3">
                    <img src={u.logo} alt={u.name} className="w-9 h-9 object-contain" />
                    <div>
                      <div className="text-sm font-semibold text-dark">{u.shortName}</div>
                      <div className="text-[11px] text-muted">{u.leader?.name || ''}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-border overflow-hidden shadow-sm">
              <iframe
                title="Peta Lokasi YASPIMIYAH"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(CONTACT.address)}&output=embed`}
                className="w-full h-64 border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 p-4 text-xs text-muted">
                <span>{SITE.name} — {CONTACT.addressLabel}</span>
                <span className="flex flex-wrap gap-2">
                  {CONTACT.mapUrl && (
                    <a href={CONTACT.mapsUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-semibold text-primary hover:underline">Lihat di Google Maps</a>
                  )}
                  {CONTACT.whatsapp && (
                    <a href={`https://wa.me/${String(CONTACT.whatsapp).replace(/[^0-9]/g, '')}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-semibold text-primary hover:underline">Chat WhatsApp</a>
                  )}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
