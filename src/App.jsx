import { useEffect, useMemo, useState } from 'react'
import { BrowserRouter, Routes, Route, useNavigate, useLocation, Link } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Careers from './pages/Careers'
import Apply from './pages/Apply'
import PrivacyPolicy from './pages/PrivacyPolicy'
import RefundPolicy from './pages/RefundPolicy'

const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'careers', label: 'Careers' },
  { id: 'contact', label: 'Contact' },
]

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="4" stroke="currentColor" fill="none" />
      <line x1="12" y1="1.5" x2="12" y2="4.5" stroke="currentColor" />
      <line x1="12" y1="19.5" x2="12" y2="22.5" stroke="currentColor" />
      <line x1="1.5" y1="12" x2="4.5" y2="12" stroke="currentColor" />
      <line x1="19.5" y1="12" x2="22.5" y2="12" stroke="currentColor" />
      <line x1="4.22" y1="4.22" x2="6.34" y2="6.34" stroke="currentColor" />
      <line x1="17.66" y1="17.66" x2="19.78" y2="19.78" stroke="currentColor" />
      <line x1="4.22" y1="19.78" x2="6.34" y2="17.66" stroke="currentColor" />
      <line x1="17.66" y1="6.34" x2="19.78" y2="4.22" stroke="currentColor" />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M20.5 14.5a8.5 8.5 0 1 1-11-11 8.5 8.5 0 0 0 11 11z"
        stroke="currentColor"
        fill="none"
      />
    </svg>
  )
}

function Layout({ children }) {
  const navigate = useNavigate()
  const location = useLocation()
  const [theme, setTheme] = useState('light')
  const [isNavOpen, setIsNavOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const stored = window.localStorage.getItem('kit-theme')
    if (stored === 'light' || stored === 'dark') {
      setTheme(stored)
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      setTheme(prefersDark ? 'dark' : 'light')
    }
  }, [])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    window.localStorage.setItem('kit-theme', theme)
  }, [theme])

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    const handleResize = () => {
      if (window.innerWidth > 960) {
        setIsNavOpen(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    window.addEventListener('resize', handleResize)
    handleScroll()
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in')
            obs.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15 }
    )

    // Use setTimeout to ensure DOM is ready after route change
    const timeoutId = setTimeout(() => {
      const elements = document.querySelectorAll('[data-animate]')
      elements.forEach((el) => {
        // If element is already visible, add animate-in immediately
        if (el.getBoundingClientRect().top < window.innerHeight) {
          el.classList.add('animate-in')
        } else {
          observer.observe(el)
        }
      })
    }, 100)

    return () => {
      clearTimeout(timeoutId)
      observer.disconnect()
    }
  }, [location.pathname]) // Re-run when route changes

  const handleNavClick = (id) => {
    if (id === 'careers') {
      navigate('/careers')
      setIsNavOpen(false)
      return
    }
    if (location.pathname !== '/') {
      navigate(`/#${id}`)
      setTimeout(() => {
        const section = document.getElementById(id)
        if (section) {
          section.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      }, 100)
    } else {
    const section = document.getElementById(id)
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }
    setIsNavOpen(false)
  }

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }

  const ThemeIcon = useMemo(
    () =>
      theme === 'light' ? (
        <SunIcon />
      ) : (
        <MoonIcon />
      ),
    [theme]
  )

  return (
    <div className="app-shell">
      <header className={`site-header ${isScrolled ? 'site-header--scrolled' : ''}`}>
        <div className="container header-content">
          <Link to="/" className="brand" style={{ textDecoration: 'none', cursor: 'pointer' }}>
            <span className="brand-text">
             <strong>Dhiora</strong>
            </span>
          </Link>
          <nav className={`site-nav ${isNavOpen ? 'site-nav--open' : ''}`}>
            <ul>
              {navLinks.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    className="nav-link"
                    onClick={() => handleNavClick(link.id)}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
          <div className="header-controls">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => handleNavClick('contact')}
              style={{ padding: '0.625rem 1.5rem', fontSize: '0.9375rem' }}
            >
              Get Started
            </button>
            <button
              type="button"
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              {ThemeIcon}
            </button>
            <button
              type="button"
              className={`hamburger ${isNavOpen ? 'is-active' : ''}`}
              onClick={() => setIsNavOpen((prev) => !prev)}
              aria-label="Toggle navigation"
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>
      {children}
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <Layout>
              <Home />
            </Layout>
          }
        />
        <Route
          path="/careers"
          element={
            <Layout>
              <Careers />
            </Layout>
          }
        />
        <Route
          path="/apply"
          element={
            <Layout>
              <Apply />
            </Layout>
          }
        />
        <Route
          path="/privacy-policy"
          element={
            <Layout>
              <PrivacyPolicy />
            </Layout>
          }
        />
        <Route
          path="/refund-policy"
          element={
            <Layout>
              <RefundPolicy />
            </Layout>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
