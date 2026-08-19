import { useScrollReveal } from '../hooks/useScrollReveal'

/* ── Sub-components for mock app screens ─────────────────────────────────
   These are hand-coded UI mockups — NOT screenshots of the live product.
   Labeled clearly to be transparent per the brief.
   ─────────────────────────────────────────────────────────────────────── */

function PhoneShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative bg-stone-900 rounded-[28px] border border-stone-700/60 shadow-2xl shadow-black/50 w-full max-w-[220px] mx-auto overflow-hidden flex flex-col">
      {/* Status bar */}
      <div className="flex items-center justify-between px-5 pt-3.5 pb-1 shrink-0">
        <span className="text-[10px] font-semibold text-stone-400">9:41</span>
        <div className="flex items-center gap-1.5" aria-hidden="true">
          {/* Signal bars */}
          <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
            <rect x="0" y="5" width="2" height="3" rx="0.5" fill="#6b7280" />
            <rect x="3.5" y="3" width="2" height="5" rx="0.5" fill="#6b7280" />
            <rect x="7" y="1" width="2" height="7" rx="0.5" fill="#6b7280" />
            <rect x="10.5" y="0" width="1.5" height="8" rx="0.5" fill="#9ca3af" />
          </svg>
          {/* Battery */}
          <svg width="16" height="8" viewBox="0 0 16 8" fill="none">
            <rect x="0.5" y="0.5" width="13" height="7" rx="1.5" stroke="#6b7280" />
            <rect x="13.5" y="2.5" width="2" height="3" rx="0.5" fill="#6b7280" />
            <rect x="1.5" y="1.5" width="9" height="5" rx="1" fill="#f59e0b" />
          </svg>
        </div>
      </div>

      {/* Screen content */}
      <div className="flex-1 overflow-hidden px-3 pb-3">
        {children}
      </div>

      {/* Home indicator */}
      <div className="flex justify-center pb-2.5 pt-1 shrink-0" aria-hidden="true">
        <div className="w-20 h-1 rounded-full bg-stone-600/60" />
      </div>
    </div>
  )
}

/* Screen 1 — Browse */
function BrowseScreen() {
  const categories = [
    { label: 'Cement',    bg: 'bg-orange-900/40', text: '🏗️' },
    { label: 'Steel',     bg: 'bg-blue-900/40',   text: '🔩' },
    { label: 'Bricks',   bg: 'bg-red-900/40',    text: '🧱' },
    { label: 'Sand',     bg: 'bg-yellow-900/40', text: '⛏️' },
    { label: 'Plumbing', bg: 'bg-cyan-900/40',   text: '🔧' },
    { label: 'Wiring',   bg: 'bg-purple-900/40', text: '⚡' },
  ]
  return (
    <div>
      {/* App header */}
      <div className="bg-brand-600 rounded-xl px-3 py-2 mb-2.5 flex items-center justify-between">
        <div>
          <div className="text-white text-xs font-bold">TezzNirmaan</div>
          <div className="text-brand-200 text-[9px]">📍 Patna, Bihar</div>
        </div>
        <div className="relative">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
            <line x1="3" y1="6" x2="21" y2="6" />
          </svg>
          <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 rounded-full bg-white text-brand-600 text-[7px] font-bold flex items-center justify-center">2</span>
        </div>
      </div>
      {/* Search */}
      <div className="bg-stone-800 rounded-lg px-2.5 py-1.5 mb-2.5 flex items-center gap-1.5">
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
          <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
        </svg>
        <span className="text-stone-500 text-[9px]">Search materials…</span>
      </div>
      {/* Categories label */}
      <div className="text-stone-500 text-[8px] font-semibold uppercase tracking-wider mb-1.5">Categories</div>
      {/* Grid */}
      <div className="grid grid-cols-3 gap-1.5">
        {categories.map((c) => (
          <div key={c.label} className={`${c.bg} rounded-lg p-1.5 text-center`}>
            <div className="text-sm mb-0.5" role="img" aria-label={c.label}>{c.text}</div>
            <div className="text-white text-[8px] font-medium leading-tight">{c.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* Screen 2 — Cart */
function CartScreen() {
  return (
    <div>
      {/* Header */}
      <div className="flex items-center gap-1.5 mb-2.5">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
          <path d="M19 12H5M12 19l-7-7 7-7" />
        </svg>
        <span className="text-stone-300 text-[10px] font-semibold">Cart</span>
        <span className="ml-auto w-4 h-4 rounded-full bg-brand-500 text-white text-[7px] font-bold flex items-center justify-center">2</span>
      </div>
      {/* Items */}
      <div className="space-y-1.5 mb-3">
        {/* Item 1 */}
        <div className="bg-stone-800/70 rounded-lg p-2">
          <div className="text-white text-[9px] font-semibold">Portland Cement 50kg</div>
          <div className="text-stone-500 text-[8px] mb-1.5">Ultratech · 1 bag</div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <button className="w-4 h-4 rounded bg-stone-700 text-stone-300 text-[9px] flex items-center justify-center" aria-label="decrease">−</button>
              <span className="text-white text-[9px] font-semibold w-3 text-center">5</span>
              <button className="w-4 h-4 rounded bg-stone-700 text-stone-300 text-[9px] flex items-center justify-center" aria-label="increase">+</button>
            </div>
            <span className="text-brand-400 text-[9px] font-bold">₹2,750</span>
          </div>
        </div>
        {/* Item 2 */}
        <div className="bg-stone-800/70 rounded-lg p-2">
          <div className="text-white text-[9px] font-semibold">Red Bricks (Standard)</div>
          <div className="text-stone-500 text-[8px] mb-1.5">Local kiln · per 100</div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <button className="w-4 h-4 rounded bg-stone-700 text-stone-300 text-[9px] flex items-center justify-center" aria-label="decrease">−</button>
              <span className="text-white text-[9px] font-semibold w-5 text-center">200</span>
              <button className="w-4 h-4 rounded bg-stone-700 text-stone-300 text-[9px] flex items-center justify-center" aria-label="increase">+</button>
            </div>
            <span className="text-brand-400 text-[9px] font-bold">₹800</span>
          </div>
        </div>
      </div>
      {/* Summary */}
      <div className="border-t border-stone-700/50 pt-2 mb-2 space-y-1">
        <div className="flex justify-between text-[8px] text-stone-500">
          <span>Subtotal</span><span>₹3,550</span>
        </div>
        <div className="flex justify-between text-[8px] text-stone-500">
          <span>Delivery</span><span className="text-green-400">Free</span>
        </div>
        <div className="flex justify-between text-[9px] font-bold text-white">
          <span>Total</span><span>₹3,550</span>
        </div>
      </div>
      {/* ETA */}
      <div className="flex items-center gap-1 mb-2 text-[8px] text-stone-400">
        <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" />
        </svg>
        <span>Estimated delivery: <strong className="text-stone-300">Today, 4:30 PM</strong></span>
      </div>
      {/* Place order button */}
      <button className="w-full bg-brand-500 rounded-lg py-2 text-white text-[9px] font-bold flex items-center justify-center gap-1" tabIndex={-1} aria-label="Place order">
        Place Order
        <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  )
}

/* Screen 3 — Confirmed */
function ConfirmedScreen() {
  return (
    <div className="h-full flex flex-col items-center justify-center text-center py-4">
      {/* Checkmark */}
      <div className="w-12 h-12 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center mb-3">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </div>
      <div className="text-white text-[11px] font-bold mb-0.5">Order Confirmed!</div>
      <div className="text-stone-500 text-[8px] mb-4">Order #TZ-0042</div>

      <div className="w-full bg-stone-800/60 rounded-xl p-3 mb-3 text-left">
        <div className="text-stone-500 text-[7px] uppercase tracking-wider font-semibold mb-1.5">Delivery details</div>
        <div className="flex items-start gap-1.5">
          <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" className="mt-0.5 shrink-0" aria-hidden="true">
            <circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" />
          </svg>
          <div>
            <div className="text-stone-300 text-[8px] font-semibold">Today, 4:30 PM</div>
            <div className="text-stone-500 text-[7px]">Estimated arrival</div>
          </div>
        </div>
        <div className="mt-1.5 flex items-start gap-1.5">
          <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2.5" strokeLinecap="round" className="mt-0.5 shrink-0" aria-hidden="true">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" />
          </svg>
          <div>
            <div className="text-stone-300 text-[8px] font-semibold">Patna, Bihar</div>
            <div className="text-stone-500 text-[7px]">Your delivery address</div>
          </div>
        </div>
      </div>

      <button className="w-full border border-stone-700 rounded-lg py-1.5 text-stone-400 text-[8px] font-semibold" tabIndex={-1} aria-label="Track order">
        Track your order →
      </button>
    </div>
  )
}

/* ── Arrow connector between phones ──────────────────────────────────── */
function StepArrow({ label }: { label: string }) {
  return (
    <div className="hidden sm:flex flex-col items-center justify-center gap-1 shrink-0 pt-8" aria-hidden="true">
      <div className="text-[9px] font-semibold text-stone-500 uppercase tracking-wider whitespace-nowrap">{label}</div>
      <svg width="32" height="16" viewBox="0 0 32 16" fill="none" className="text-stone-600">
        <path d="M0 8h28M22 2l8 6-8 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  )
}

/* ── Main section ─────────────────────────────────────────────────────── */
export default function ProductVisual() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>()

  return (
    <section
      ref={ref}
      className="bg-stone-950 dark:bg-stone-950 py-24 sm:py-32 overflow-hidden"
      aria-labelledby="product-visual-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`reveal-item ${isVisible ? 'revealed' : ''} text-center max-w-2xl mx-auto mb-16`}>
          {/* Mock UI badge — transparent label */}
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-stone-800 border border-stone-700 text-stone-400 text-xs font-medium mb-5">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            Mock UI — illustrates the actual ordering flow
          </div>
          <h2
            id="product-visual-heading"
            className="text-3xl sm:text-4xl font-bold text-white mb-4"
          >
            Built. Working. Ready to scale.
          </h2>
          <p className="text-stone-400 text-base leading-relaxed">
            Phase 1 is complete — the catalog is live, the ordering flow is end-to-end,
            and the inventory is sourced from a real hardware shop in Patna. This is what
            the ordering experience looks like.
          </p>
        </div>

        {/* Phone mockups */}
        <div
          className={`reveal-item ${isVisible ? 'revealed' : ''} flex flex-col sm:flex-row items-center sm:items-start justify-center gap-6 sm:gap-4`}
          style={{ transitionDelay: isVisible ? '150ms' : '0ms' }}
        >
          {/* Screen 1 */}
          <div className="w-full sm:w-auto flex flex-col items-center gap-2">
            <div className="text-[10px] font-semibold text-stone-500 uppercase tracking-widest">1 · Browse</div>
            <PhoneShell>
              <BrowseScreen />
            </PhoneShell>
          </div>

          <StepArrow label="order" />

          {/* Screen 2 */}
          <div className="w-full sm:w-auto flex flex-col items-center gap-2">
            <div className="text-[10px] font-semibold text-stone-500 uppercase tracking-widest">2 · Cart</div>
            <PhoneShell>
              <CartScreen />
            </PhoneShell>
          </div>

          <StepArrow label="confirm" />

          {/* Screen 3 */}
          <div className="w-full sm:w-auto flex flex-col items-center gap-2">
            <div className="text-[10px] font-semibold text-stone-500 uppercase tracking-widest">3 · Confirmed</div>
            <PhoneShell>
              <ConfirmedScreen />
            </PhoneShell>
          </div>
        </div>

        {/* Bottom note */}
        <p
          className={`reveal-item ${isVisible ? 'revealed' : ''} text-center text-stone-600 text-xs mt-12`}
          style={{ transitionDelay: isVisible ? '300ms' : '0ms' }}
        >
          Mock UI only. Inventory sourced from a real Patna hardware shop; not synthetic demo data.
        </p>
      </div>
    </section>
  )
}
