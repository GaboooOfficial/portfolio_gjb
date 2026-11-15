import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { TechMarquee } from './components/TechMarquee'
import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { Projects } from './sections/Projects'
import { Skills } from './sections/Skills'
import { Contact } from './sections/Contact'

function App() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-white font-sans text-slate-900 antialiased">
      {/* framed column + paper noise, like a printed page */}
      <div aria-hidden className="pointer-events-none absolute inset-x-3.5 inset-y-0 z-0 mx-auto max-w-6xl border-x border-gray-200 md:inset-x-5 lg:inset-x-8" />
      <div aria-hidden className="noise pointer-events-none fixed inset-0 z-[60] opacity-[0.035]" />

      <Navbar />
      <main className="relative z-10">
        <Hero />
        <TechMarquee />
        <Projects />
        <About />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
