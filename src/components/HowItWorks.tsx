import { useScrollReveal } from '../hooks/useScrollReveal'

interface Step {
  id: number
  icon: React.ReactNode
  title: string
  description: string
}

const steps: Step[] = [
  {
    id: 1,
    icon: <BrowseIcon />,
    title: 'Browse real inventory',
    description:
      'Search verified stock from local hardware shops in Patna — cement bags, steel bars, bricks, sand, plumbing supplies, and more. What you see is actually available.',
  },
  {
    id: 2,
    icon: <CartIcon />,
    title: 'Order in seconds',
    description:
      'Add to cart, set your delivery address, confirm. No phone calls, no back-and-forth, no surprise pricing. The whole flow is under a minute.',
  },
  {
    id: 3,
    icon: <TruckIcon />,
    title: 'Get it delivered with a real ETA',
    description:
      'Your materials arrive with a confirmed delivery window. No guessing, no waiting for a callback. You know exactly when to expect your order.',
  },
]

export default function HowItWorks() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>()

  return (
    <section
      ref={ref}
      className="bg-stone-900 dark:bg-stone-900 py-24 sm:py-32"
      aria-labelledby="how-it-works-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div
          className={`reveal-item ${isVisible ? 'revealed' : ''} max-w-xl mb-16`}
        >
          <p className="text-brand-500 text-sm font-semibold uppercase tracking-widest mb-3">
            How it works
          </p>
          <h2
            id="how-it-works-heading"
            className="text-3xl sm:text-4xl font-bold text-white leading-tight"
          >
            Three steps from phone to job site.
          </h2>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, i) => (
            <div
              key={step.id}
              className={`reveal-item ${isVisible ? 'revealed' : ''}`}
              style={{ transitionDelay: isVisible ? `${i * 120}ms` : '0ms' }}
            >
              {/* Step number + icon */}
              <div className="flex items-center gap-4 mb-5">
                <div
                  className="w-12 h-12 rounded-xl bg-brand-500/15 border border-brand-500/20 flex items-center justify-center text-brand-400 shrink-0"
                  aria-hidden="true"
                >
                  {step.icon}
                </div>
                <span className="text-4xl font-black text-stone-700 select-none">
                  0{step.id}
                </span>
              </div>

              <h3 className="text-lg font-semibold text-white mb-2">
                {step.title}
              </h3>
              <p className="text-stone-400 text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Icon components (inline SVGs, no library dependency) ─────────────── */

function BrowseIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  )
}

function CartIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 01-8 0" />
    </svg>
  )
}

function TruckIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="1" y="3" width="15" height="13" rx="1" />
      <path d="M16 8h4l3 5v3h-7V8z" />
      <circle cx="5.5" cy="18.5" r="2.5" />
      <circle cx="18.5" cy="18.5" r="2.5" />
    </svg>
  )
}
