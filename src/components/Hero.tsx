export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center bg-stone-950 overflow-hidden pt-16"
      aria-label="Hero"
    >
      {/* Dot-grid background texture (CSS-only, no animation) */}
      <div className="absolute inset-0 dot-grid opacity-60" aria-hidden="true" />

      {/* Ambient amber glow — top-right (static, no animation) */}
      <div
        className="absolute -top-32 -right-32 w-[480px] h-[480px] rounded-full bg-brand-600/20 blur-[100px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 -left-24 w-72 h-72 rounded-full bg-brand-700/10 blur-[80px] pointer-events-none"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <div className="max-w-3xl">

          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-brand-500/30 bg-brand-500/10 mb-8">
            <span className="w-2 h-2 rounded-full bg-brand-400 shrink-0" aria-hidden="true" />
            <span className="text-brand-400 text-sm font-medium">
              Live pilot · Patna, Bihar
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.08] tracking-tight text-white mb-6">
            Construction materials,{' '}
            <span className="text-brand-400">delivered in hours.</span>
          </h1>

          {/* Subhead */}
          <p className="text-lg sm:text-xl text-stone-400 max-w-xl leading-relaxed mb-10">
            TezzNirmaan connects you with real inventory from local hardware shops in Patna —
            cement, steel, bricks, sand, and more. Order on your phone, get it delivered fast.
            No calls, no haggling.
          </p>

          {/* Single CTA — honest to pilot stage */}
          <a
            href="#waitlist"
            className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-semibold text-lg transition-colors duration-200 group"
          >
            Join the Patna Pilot
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>

          {/* Trust strip — facts only, no fabricated stats */}
          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-stone-500">
            <span className="flex items-center gap-1.5">
              <CheckIcon />
              Real inventory from local shops
            </span>
            <span className="flex items-center gap-1.5">
              <CheckIcon />
              Active pilot in Patna
            </span>
            <span className="flex items-center gap-1.5">
              <CheckIcon />
              Phase 1 fully built
            </span>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-stone-600" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </div>
    </section>
  )
}

function CheckIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-brand-500 shrink-0"
      aria-hidden="true"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}
