import { useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import Home from './pages/Home'
import NotFound from './components/NotFound'

const THEME_STORAGE_KEY = 'lu-portfolio-theme'

function getInitialTheme() {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY)
    return saved === 'light' ? 'light' : 'dark'
  } catch {
    return 'dark'
  }
}

function isKnownRootPath() {
  if (typeof window === 'undefined') return true
  const base = import.meta.env.BASE_URL || '/'
  const normalizedBase = base.endsWith('/') ? base : `${base}/`
  const baseWithoutSlash = normalizedBase.length > 1 ? normalizedBase.slice(0, -1) : '/'
  const path = window.location.pathname
  return (
    path === normalizedBase ||
    path === baseWithoutSlash ||
    path === `${normalizedBase}index.html`
  )
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme)
  const [isNotFound, setIsNotFound] = useState(() => !isKnownRootPath())

  useEffect(() => {
    const root = document.documentElement
    root.classList.remove('dark', 'light')
    root.classList.add(theme)

    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme)
    } catch {
      // Ignore storage failures in restricted environments
    }

    const themeColorMeta = document.querySelector('meta[name="theme-color"]')
    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', theme === 'dark' ? '#050816' : '#f8fafc')
    }
  }, [theme])

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  const handleGoHome = (event) => {
    if (event) event.preventDefault()
    window.history.pushState({}, '', import.meta.env.BASE_URL || '/')
    setIsNotFound(false)
  }

  return (
    <MotionConfig reducedMotion="user">
      {isNotFound ? (
        <NotFound onGoHome={handleGoHome} />
      ) : (
        <Home theme={theme} onToggleTheme={handleToggleTheme} />
      )}
    </MotionConfig>
  )
}
