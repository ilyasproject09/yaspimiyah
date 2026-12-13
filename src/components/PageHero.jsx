export default function PageHero({ badge, title, subtitle, image = '/Assets/2.png', children }) {
  return (
    <section className="relative overflow-hidden py-20 text-white">
      <img
        src={image}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/55" />
      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 text-center">
        {badge && (
          <span className="inline-block px-3 py-1.5 rounded-full bg-white/15 text-white text-xs font-semibold tracking-widest mb-4">
            {badge}
          </span>
        )}
        <h1 className="font-display font-extrabold text-2xl sm:text-3xl md:text-4xl mb-3 drop-shadow-lg">{title}</h1>
        {subtitle && (
          <p className="text-white/90 text-sm sm:text-[15px] max-w-xl mx-auto leading-relaxed drop-shadow">{subtitle}</p>
        )}
        {children}
      </div>
    </section>
  )
}
