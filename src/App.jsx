import { useEffect, useMemo, useState } from 'react'
import { BrowserRouter, Routes, Route, useNavigate, useLocation, Link } from 'react-router-dom'
import './App.css'
import BrandLogo from './components/BrandLogo'
import GoogleIcon from './components/GoogleIcon'
import Seo from './components/Seo'
import './company.css'
import Home from './pages/Home'
import EditorialPage, { DhioraAiPage } from './pages/EditorialPage'
import { editorialPages } from './data/editorial'
import Careers from './pages/Careers'
import Apply from './pages/Apply'
import ServiceDetail from './pages/ServiceDetail'

const navLinks = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'how-we-work', label: 'How we work', icon: 'account_tree', path: '/how-we-work' },
  { id: 'dhiora-ai', label: 'Dhiora AI', icon: 'auto_awesome', path: '/dhiora-ai' },
  { id: 'services', label: 'Services', icon: 'design_services' },
  { id: 'projects', label: 'Projects', icon: 'folder_open' },
  { id: 'careers', label: 'Careers', icon: 'work' },
  { id: 'contact', label: 'Contact', icon: 'mail' },
]

function SunIcon() {
  return <GoogleIcon name="light_mode" size={20} />
}

function MoonIcon() {
  return <GoogleIcon name="dark_mode" size={20} />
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
      if (window.innerWidth > 1024) {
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

  useEffect(() => {
    document.body.style.overflow = isNavOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isNavOpen])

  const handleNavClick = (id) => {
    const target = navLinks.find(link => link.id === id)?.path
    if (target) { navigate(target); setIsNavOpen(false); return }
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
      <Seo />
      <a href="#main-content" className="skip-link">Skip to content</a>
      <header className={`site-header ${isScrolled ? 'site-header--scrolled' : ''} ${isNavOpen ? 'site-header--menu-open' : ''}`}>
        <div className="container navbar">
          <Link to="/" className="navbar-brand" onClick={() => setIsNavOpen(false)}>
            <BrandLogo />
          </Link>

          <nav className="navbar-nav" aria-label="Main navigation">
            <ul className="navbar-nav-list">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <Link className="navbar-link" to={link.path || (link.id === 'careers' ? '/careers' : `/#${link.id}`)}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="navbar-actions">
            <button type="button" className="btn btn-primary navbar-cta" onClick={() => handleNavClick('contact')}>
              Start a project
            </button>
            <button type="button" className="navbar-icon-btn theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
              {ThemeIcon}
            </button>
            <button
              type="button"
              className={`navbar-icon-btn navbar-menu-btn ${isNavOpen ? 'is-open' : ''}`}
              onClick={() => setIsNavOpen((prev) => !prev)}
              aria-label={isNavOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isNavOpen}
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </header>

      <div className={`navbar-mobile ${isNavOpen ? 'navbar-mobile--open' : ''}`} aria-hidden={!isNavOpen}>
        <button type="button" className="navbar-mobile-backdrop" aria-label="Close menu" onClick={() => setIsNavOpen(false)} tabIndex={isNavOpen ? 0 : -1} />
        <aside className="navbar-mobile-panel">
          <div className="navbar-mobile-head">
            <BrandLogo />
            <span className="navbar-mobile-title">Menu</span>
          </div>
          <nav className="navbar-mobile-nav" aria-label="Mobile navigation">
            <ul>
              {navLinks.map((link) => (
                <li key={link.id}>
                  <button type="button" className="navbar-mobile-link" onClick={() => handleNavClick(link.id)} tabIndex={isNavOpen ? 0 : -1}>
                    <GoogleIcon name={link.icon} size={20} filled />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
          <div className="navbar-mobile-foot">
            <button type="button" className="navbar-mobile-theme" onClick={toggleTheme} tabIndex={isNavOpen ? 0 : -1}>
              {ThemeIcon}
              <span>{theme === 'light' ? 'Dark mode' : 'Light mode'}</span>
            </button>
            <button type="button" className="btn btn-primary btn-glow navbar-mobile-cta" onClick={() => handleNavClick('contact')} tabIndex={isNavOpen ? 0 : -1}>
              Start a project
            </button>
          </div>
        </aside>
      </div>

      <div id="main-content" tabIndex={-1} style={{display: 'contents'}}>{children}</div>
    </div>
  )
}

export function SiteRoutes() {
  return (
      <Routes>
        {editorialPages.map(page => <Route key={page.path} path={page.path} element={<Layout><EditorialPage /></Layout>} />)}
        <Route path="/dhiora-ai" element={<Layout><DhioraAiPage /></Layout>} />
        <Route path="*" element={<Layout><main className="company-section container"><h1>Page not found</h1><p>Let’s get you back to Dhiora.</p><Link to="/">Back to home</Link></main></Layout>} />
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
          path="/services/:slug"
          element={
            <Layout>
              <ServiceDetail />
            </Layout>
          }
        />
      </Routes>
  )
}

function App() {
  return <BrowserRouter><SiteRoutes /></BrowserRouter>
}

export default App
