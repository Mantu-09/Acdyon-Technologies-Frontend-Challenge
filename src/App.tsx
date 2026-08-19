import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import HowItWorks from './components/HowItWorks'
import ProductVisual from './components/ProductVisual'
import PilotStory from './components/PilotStory'
import WaitlistCTA from './components/WaitlistCTA'
import Footer from './components/Footer'

function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    // Default to system preference; fall back to dark
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches
    }
    return true
  })

  useEffect(() => {
    const root = document.documentElement
    if (isDark) {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }, [isDark])

  const toggleDark = () => setIsDark((prev) => !prev)

  return (
    <div className="bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-50 font-sans">
      <Navbar isDark={isDark} onToggle={toggleDark} />
      <main>
        <Hero />
        <HowItWorks />
        <ProductVisual />
        <PilotStory />
        <WaitlistCTA />
      </main>
      <Footer />
    </div>
  )
}

export default App
