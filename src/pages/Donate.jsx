import { useState } from 'react'
import PageHero from '../components/PageHero.jsx'
import { SITE, CONTACT, DONATE } from '../data/site.js'

const inputClass =
  'w-full px-4 py-3 rounded-2xl border border-slate-300 bg-slate-50 text-sm text-slate-800 outline-none focus:border-violet-500 focus:bg-white'

const METHOD_STYLES = {
  bank: 'bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-600/25 hover:brightness-110',
  ewallet: 'bg-gradient-to-br from-purple-500 via-purple-600 to-violet-700 text-white shadow-lg shadow-purple-600/25 hover:brightness-110',
  tunai: 'bg-gradient-to-br from-slate-400 via-slate-500 to-slate-600 text-white shadow-lg shadow-slate-500/25 hover:brightness-110',
}

const METHOD_ICONS = {
  bank: (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 21h18M4 18h16M6 18v-7M10 18v-7M14 18v-7M18 18v-7M12 3 3 8h18z" /></svg>
  ),
  ewallet: (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="6" width="18" height="13" rx="2" /><path d="M16 12h5v4h-5a2 2 0 0 1 0-4z" /><path d="M3 10h18" /></svg>
  ),
  tunai: (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="6" width="20" height="12" rx="2" /><circle cx="12" cy="12" r="2.5" /><path d="M6 12h.01M18 12h.01" /></svg>
  ),
}

export default function Donate() {
  const [form, setForm] = useState({ name: '', phone: '', note: '', method: 'bank' })
  const [status, setStatus] = useState('')
  const [maintenanceMethod, setMaintenanceMethod] = useState(null)

  const bank = DONATE.bankDetail || {}
  const wallet = DONATE.ewalletDetail || {}
  const hasBank = Boolean(bank.bankName && bank.accountNumber)
  const hasWallet = Boolean(wallet.walletName && wallet.accountNumber) || Boolean(wallet.qrisImage)

  const chooseMethod = (key) => {
    setForm((prev) => ({ ...prev, method: key }))
    setStatus('')
  }

  const showMaintenance = (key) => {
    const method = DONATE.methods.find((m) => m.key === key) || DONATE.methods[0]
    chooseMethod(method.key)
    setMaintenanceMethod(method)
  }

  const submit = (event) => {
    event.preventDefault()
    showMaintenance(form.method)
  }

  return (
    <div className="bg-slate-50">
      <PageHero badge={DONATE.badge} title={DONATE.title} subtitle={DONATE.subtitle} image={DONATE.image} />

      <section className="bg-slate-100 py-12">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="mx-auto w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:max-w-6xl">
            <div className="bg-grad-green px-6 py-8 text-white sm:px-10 lg:px-16">
              <div className="mb-3 font-display font-bold text-xs tracking-widest text-accent">FORMULIR DONASI</div>
              <h2 className="mb-3 font-display text-2xl font-extrabold sm:text-3xl">Berdonasi untuk Pendidikan Santri</h2>
              <p className="max-w-2xl text-sm leading-relaxed text-emerald-100">{DONATE.intro}</p>
            </div>

            <form onSubmit={submit} className="space-y-6 px-6 py-8 sm:px-10 lg:px-16">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="donor-name" className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Nama Donatur
                  </label>
                  <input
                    id="donor-name"
                    className={inputClass}
                    placeholder="Nama Anda"
                    value={form.name}
                    onChange={(event) => setForm({ ...form, name: event.target.value })}
                  />
                </div>
                <div>
                  <label htmlFor="donor-phone" className="mb-1.5 block text-xs font-semibold text-slate-700">
                    No. WhatsApp
                  </label>
                  <input
                    id="donor-phone"
                    type="tel"
                    inputMode="tel"
                    className={inputClass}
                    placeholder="08xxxxxxxxxx"
                    value={form.phone}
                    onChange={(event) => setForm({ ...form, phone: event.target.value })}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="donor-note" className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Catatan (opsional)
                </label>
                <textarea
                  id="donor-note"
                  rows={4}
                  className={`${inputClass} resize-none`}
                  placeholder="Contoh: atas nama almarhum ..."
                  value={form.note}
                  onChange={(event) => setForm({ ...form, note: event.target.value })}
                />
              </div>

              <fieldset>
                <legend className="mb-2 text-xs font-semibold text-slate-700">Pilih Cara Berdonasi</legend>
                <div className="grid gap-3 sm:grid-cols-3">
                  {DONATE.methods.map((method) => {
                    const selected = form.method === method.key
                    return (
                      <button
                        key={method.id}
                        type="submit"
                        value={method.key}
                        aria-pressed={selected}
                        onClick={() => showMaintenance(method.key)}
                        className={`flex flex-col items-start gap-2 rounded-2xl border-0 p-4 text-left transition ${METHOD_STYLES[method.key]} ${selected ? 'scale-[1.02] ring-2 ring-slate-900/25' : 'opacity-90 hover:opacity-100'}`}
                      >
                        <span className="grid h-10 w-10 place-items-center rounded-2xl bg-white/20 text-white">
                          {METHOD_ICONS[method.key]}
                        </span>
                        <span className="font-display text-sm font-bold text-white">{method.buttonLabel}</span>
                        <span className="text-xs leading-relaxed text-white/85">{method.desc}</span>
                      </button>
                    )
                  })}
                </div>

                {form.method === 'bank' && (
                  <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-500">
                    {hasBank ? (
                      <>
                        <div><strong className="text-slate-800">Bank:</strong> {bank.bankName}</div>
                        <div><strong className="text-slate-800">Nomor rekening:</strong> {bank.accountNumber}</div>
                        <div><strong className="text-slate-800">Atas nama:</strong> {bank.accountHolder}</div>
                      </>
                    ) : (
                      <>Nomor rekening resmi yayasan belum ditampilkan di halaman ini. Silakan hubungi kantor yayasan untuk detail transfer bank.</>
                    )}
                  </div>
                )}

                {form.method === 'ewallet' && (
                  <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-500">
                    {wallet.qrisImage ? (
                      <img src={wallet.qrisImage} alt="Kode QRIS donasi" className="mx-auto mb-3 max-w-[220px] rounded-2xl border border-slate-200" />
                    ) : null}
                    {hasWallet ? (
                      <>
                        <div><strong className="text-slate-800">{wallet.walletName}:</strong> {wallet.accountNumber}</div>
                        <div><strong className="text-slate-800">Atas nama:</strong> {wallet.accountHolder}</div>
                      </>
                    ) : (
                      <>Kode QRIS dan nomor e-wallet resmi yayasan belum ditampilkan di halaman ini. Silakan hubungi kantor yayasan untuk detail pembayaran e-wallet/QRIS.</>
                    )}
                  </div>
                )}

                {form.method === 'tunai' && (
                  <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-500">
                    Serahkan donasi tunai langsung di kantor yayasan. Alamat: {CONTACT.address} Jam operasional:{' '}
                    {CONTACT.hours} {CONTACT.hoursDetail}.
                  </div>
                )}
              </fieldset>

              {status && <p className="text-sm font-semibold text-red-600">{status}</p>}

              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-slate-200 pt-5 text-xs text-slate-500">
                <span>WhatsApp: {CONTACT.whatsapp}</span>
                <span>Email: {CONTACT.email}</span>
              </div>
              <p className="text-center text-[11px] text-slate-500">
                Catatan: tombol donasi sedang dalam tahap pemeliharaan server. Silakan coba lagi nanti.
              </p>
            </form>
          </div>
        </div>
      </section>

      {maintenanceMethod && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="maintenance-title"
        >
          <button
            type="button"
            aria-label="Tutup pesan"
            className="absolute inset-0 cursor-default bg-slate-900/70 backdrop-blur-sm"
            onClick={() => setMaintenanceMethod(null)}
          />
          <div className="relative w-full max-w-md rounded-3xl border border-amber-100 bg-white p-6 text-center shadow-2xl sm:p-8">
            <button
              type="button"
              aria-label="Tutup pesan"
              onClick={() => setMaintenanceMethod(null)}
              className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-slate-200 hover:text-slate-800"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6 6 18M6 6l12 12" /></svg>
            </button>
            <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-amber-100 text-amber-600">
              <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M14.7 6.3a4.5 4.5 0 0 0-6 6L3 18l3 3 5.7-5.7a4.5 4.5 0 0 0 6-6L14 13l-3-3 3.7-3.7z" /></svg>
            </div>
            <h3 id="maintenance-title" className="mb-2 font-display text-xl font-extrabold text-slate-900">
              Sedang dalam tahap pemeliharaan server
            </h3>
            <p className="mb-6 text-sm leading-relaxed text-slate-600">
              Donasi melalui {maintenanceMethod.label} belum dapat diproses saat ini. Silakan coba lagi nanti, atau hubungi kantor yayasan untuk bantuan.
            </p>
            <button
              type="button"
              onClick={() => setMaintenanceMethod(null)}
              className="btn-grad-green w-full rounded-full px-6 py-3 font-display text-sm font-bold text-white shadow-lg transition hover:brightness-110"
            >
              Mengerti
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
