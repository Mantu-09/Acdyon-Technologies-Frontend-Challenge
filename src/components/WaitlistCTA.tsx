import { useState } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function WaitlistCTA() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>()
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = email.trim()
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    setSubmitted(true)
    // No backend — UI-only early-access capture
    // In production: POST to waitlist API / Airtable / Google Form
  }

  return (
    <section
      id="waitlist"
      ref={ref}
      className="bg-stone-900 dark:bg-stone-950 py-24 sm:py-32 relative overflow-hidden"
      aria-labelledby="waitlist-heading"
    >
      {/* Amber glow */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        aria-hidden="true"
      >
        <div className="w-[600px] h-[400px] rounded-full bg-brand-600/10 blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className={`reveal-item ${isVisible ? 'revealed' : ''}`}>
          <p className="text-brand-500 text-sm font-semibold uppercase tracking-widest mb-3">
            Early access
          </p>
          <h2
            id="waitlist-heading"
            className="text-3xl sm:text-4xl font-bold text-white mb-4"
          >
            Be among the first to order.
          </h2>
          <p className="text-stone-400 text-base leading-relaxed mb-10">
            We're running a closed pilot in Patna. Leave your email and we'll reach out when
            we're ready to onboard the next wave of early users — no spam, just a heads-up
            when it's your turn.
          </p>
        </div>

        <div
          className={`reveal-item ${isVisible ? 'revealed' : ''}`}
          style={{ transitionDelay: isVisible ? '120ms' : '0ms' }}
        >
          {submitted ? (
            /* Success state */
            <div className="bg-stone-800/60 border border-stone-700/60 rounded-2xl px-6 py-8">
              <div className="w-12 h-12 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center mx-auto mb-4">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#4ade80"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <h3 className="text-white font-bold text-lg mb-2">You're on the list.</h3>
              <p className="text-stone-400 text-sm">
                We'll reach out to <strong className="text-stone-300">{email}</strong> when
                the Patna pilot is ready for your area. Thanks for the interest.
              </p>
            </div>
          ) : (
            /* Form */
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              noValidate
            >
              <div className="flex-1">
                <label htmlFor="waitlist-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="waitlist-email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (error) setError('')
                  }}
                  className={`w-full px-4 py-3.5 rounded-xl bg-stone-800 border text-white placeholder-stone-500 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/60 transition-colors duration-200
                    ${error ? 'border-red-500/70' : 'border-stone-700 focus:border-brand-500/50'}`}
                />
                {error && (
                  <p className="mt-1.5 text-left text-red-400 text-xs" role="alert">
                    {error}
                  </p>
                )}
              </div>
              <button
                type="submit"
                className="px-6 py-3.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-semibold text-sm transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                Join Pilot
              </button>
            </form>
          )}

          <p className="mt-5 text-stone-600 text-xs">
            Patna pilot · No spam · Unsubscribe any time
          </p>
        </div>
      </div>
    </section>
  )
}
