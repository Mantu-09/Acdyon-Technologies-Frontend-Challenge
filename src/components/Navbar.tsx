interface NavbarProps {
  isDark: boolean
  onToggle: () => void
}

export default function Navbar({ isDark, onToggle }: NavbarProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-stone-950/80 dark:bg-stone-950/80 backdrop-blur-md border-b border-stone-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 group" aria-label="TezzNirmaan home">
          {/* T-beam icon */}
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <rect width="28" height="28" rx="6" fill="#f59e0b" />
            <rect x="5" y="7.5" width="18" height="3.5" rx="1.5" fill="#0c0a09" />
            <rect x="11.5" y="11" width="5" height="9" rx="1.5" fill="#0c0a09" />
          </svg>
          <span className="font-bold text-lg text-white tracking-tight">
            Tezz<span className="text-brand-500">Nirmaan</span>
          </span>
        </a>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {/* Pilot badge — only visible on sm+ */}
          <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-brand-500/15 text-brand-400 border border-brand-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-400" aria-hidden="true" />
            Patna Pilot
          </span>

          {/* Dark mode toggle */}
          <button
            onClick={onToggle}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-9 h-9 flex items-center justify-center rounded-lg text-stone-400 hover:text-white hover:bg-stone-800 transition-colors duration-200"
          >
            {isDark ? (
              /* Sun icon */
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
            ) : (
              /* Moon icon */
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>

          {/* CTA */}
          <a
            href="#waitlist"
            className="hidden sm:inline-flex items-center px-4 py-2 rounded-lg bg-brand-500 hover:bg-brand-600 text-white text-sm font-semibold transition-colors duration-200"
          >
            Join Pilot
          </a>
        </div>
      </div>
    </header>
  )
}
