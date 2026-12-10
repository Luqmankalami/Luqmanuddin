import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import About from '../components/About'
import Skills from '../components/Skills'
import Experience from '../components/Experience'
import Projects from '../components/Projects'
import Services from '../components/Services'
import Education from '../components/Education'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

export default function Home({ theme, onToggleTheme }) {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      {/* Ambient Background Layers */}
      <div
        className="ambient-grid pointer-events-none fixed inset-0 -z-20"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed -top-40 -left-40 -z-10 h-[520px] w-[520px] rounded-full bg-blue-600/15 blur-[130px] dark:bg-blue-600/20"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed top-1/3 -right-40 -z-10 h-[520px] w-[520px] rounded-full bg-purple-600/12 blur-[140px] dark:bg-purple-600/18"
        aria-hidden="true"
      />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-xl focus:bg-indigo-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar theme={theme} onToggleTheme={onToggleTheme} />

      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Services />
        <Education />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}
