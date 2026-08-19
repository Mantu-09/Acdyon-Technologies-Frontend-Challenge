import { useScrollReveal } from '../hooks/useScrollReveal'

interface Phase {
  status: 'done' | 'inprogress'
  label: string
  items: string[]
}

const phases: Phase[] = [
  {
    status: 'done',
    label: 'Phase 1 — Core Architecture',
    items: [
      'Product catalog with real inventory from a Patna hardware shop',
      'End-to-end ordering flow — browse, cart, confirm',
      'Real stock data sourced from the founder, not synthetic demo data',
    ],
  },
  {
    status: 'inprogress',
    label: 'Phase 2 — Scaling Up',
    items: [
      'Real-time order notifications',
      'Multi-shop onboarding — expand beyond the first shop so more inventory is searchable',
      'Advanced search across all inventory',
    ],
  },
]

export default function PilotStory() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>()

  return (
    <section
      ref={ref}
      className="bg-stone-50 dark:bg-stone-900 py-24 sm:py-32"
      aria-labelledby="pilot-story-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">

          {/* Left — copy */}
          <div className={`reveal-item ${isVisible ? 'revealed' : ''}`}>
            <p className="text-brand-600 dark:text-brand-500 text-sm font-semibold uppercase tracking-widest mb-3">
              Where we are
            </p>
            <h2
              id="pilot-story-heading"
              className="text-3xl sm:text-4xl font-bold text-stone-900 dark:text-white leading-tight mb-5"
            >
              An honest picture of the pilot.
            </h2>
            <p className="text-stone-600 dark:text-stone-400 leading-relaxed mb-6">
              TezzNirmaan is in active development — not a hypothetical pitch deck.
              The founder sourced real stock data from a local Patna hardware shop to
              prove the model works before scaling. Phase 1 is done and working.
            </p>
            <p className="text-stone-600 dark:text-stone-400 leading-relaxed">
              We're not going to show you fake user numbers or testimonials we don't have yet.
              Instead, here's exactly where the product stands.
            </p>
          </div>

          {/* Right — phase timeline */}
          <div
            className={`reveal-item ${isVisible ? 'revealed' : ''} space-y-6`}
            style={{ transitionDelay: isVisible ? '150ms' : '0ms' }}
          >
            {phases.map((phase) => (
              <div
                key={phase.label}
                className="relative pl-5 border-l-2 border-stone-200 dark:border-stone-700"
              >
                {/* Status dot */}
                <div
                  className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0
                    ${phase.status === 'done'
                      ? 'bg-green-500 border-green-500'
                      : 'bg-stone-900 dark:bg-stone-900 border-brand-500'
                    }`}
                  aria-hidden="true"
                >
                  {phase.status === 'done' ? (
                    <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  ) : (
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-400" />
                  )}
                </div>

                {/* Phase header */}
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-stone-900 dark:text-white font-semibold text-sm">
                    {phase.label}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs font-semibold
                      ${phase.status === 'done'
                        ? 'bg-green-500/15 text-green-600 dark:text-green-400'
                        : 'bg-brand-500/15 text-brand-600 dark:text-brand-400'
                      }`}
                  >
                    {phase.status === 'done' ? 'Complete' : 'In Progress'}
                  </span>
                </div>

                {/* Items */}
                <ul className="space-y-2">
                  {phase.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-stone-600 dark:text-stone-400"
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke={phase.status === 'done' ? '#4ade80' : '#f59e0b'}
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        className="mt-0.5 shrink-0"
                        aria-hidden="true"
                      >
                        {phase.status === 'done' ? (
                          <polyline points="20 6 9 17 4 12" />
                        ) : (
                          <>
                            <circle cx="12" cy="12" r="10" />
                            <path d="M12 6v6l4 2" />
                          </>
                        )}
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
