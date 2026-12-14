export default function PageHero({ badge, title, subtitle, image = '/Assets/2.png', children }) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-dark text-white">
      <img
        src={image}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-primary-dark/95 via-primary-dark/80 to-primary-dark/30"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-32 h-[420px] w-[420px] rounded-full bg-accent/20 blur-[120px]"
      />

      <div className="relative mx-auto flex max-w-[1280px] flex-col justify-center px-4 py-14 sm:px-6 sm:py-16 lg:py-16">
        <div className="flex w-full max-w-2xl flex-col items-start text-left">
          {badge && (
            <div className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[11px] font-semibold text-white shadow-sm backdrop-blur">
              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full btn-grad-accent text-accent-dark">
                <svg
                  className="h-3.5 w-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M12 2l3 7h7l-5.5 4 2 7L12 16l-6.5 4 2-7L2 9h7z" />
                </svg>
              </span>
              <span className="truncate">{badge}</span>
            </div>
          )}

          <h1 className="mb-5 font-display text-[1.625rem] font-extrabold leading-[1.18] tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
            <span className="relative inline-block">
              {title}
              <svg
                className="absolute -bottom-2 left-0 w-full"
                height="10"
                viewBox="0 0 200 10"
                preserveAspectRatio="none"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 7c40-8 90-8 196 0"
                  stroke="#e8b93f"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          {subtitle && (
            <p className="max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">{subtitle}</p>
          )}

          {children}
        </div>
      </div>
    </section>
  )
}
