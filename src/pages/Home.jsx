import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../App.css'

const serviceItems = [
  {
    title: 'Mobile Application',
    description: 'Native and cross-platform apps crafted for performance, usability, and scale.',
    icon: 'APP',
  },
  {
    title: 'Web Application',
    description: 'Responsive web experiences engineered for reliability, accessibility, and speed.',
    icon: 'WEB',
  },
  {
    title: 'Backend Services',
    description: 'Robust APIs and microservices powering secure, modular digital ecosystems.',
    icon: 'API',
  },
  {
    title: 'AWS Deployment',
    description: 'Cloud-native architectures on AWS with automated provisioning and monitoring.',
    icon: 'AWS',
  },
  {
    title: 'AI Chat-Bots',
    description: 'Intelligent conversational agents delivering instant support and lead capture.',
    icon: 'BOT',
  },
  {
    title: 'Digital Marketing',
    description: 'Full-funnel growth strategies spanning SEO, paid media, and performance analytics.',
    icon: 'DM',
  },
  {
    title: 'Hosting Services',
    description: 'Managed hosting with proactive security, backups, and 24/7 infrastructure care.',
    icon: 'HOST',
  },
]

const projectItems = [
  {
    title: 'Karthiwini Solutions',
    description: 'IT  platform providing comprehensive technology services and innovative digital solutions.',
    tags: ['IT Solutions', 'Technology', 'Digital Services'],
    link: 'https://karthiwini.in/',
  },
  {
    title: 'manaHRMS',
    description: 'HR management system streamlining human resources operations, employee management, and organizational workflows.',
    tags: ['HR Management', 'System', 'Workflow'],
    link: 'https://manahrms.com/',
  },
  {
    title: 'manaKart',
    description: 'Smart kart for food - A modern food ordering and delivery platform with intelligent cart management.',
    tags: ['Food Delivery', 'E-commerce', 'Smart Cart'],
    link: null,
  },
  {
    title: 'manaHMS',
    description: 'Hospital management system for comprehensive healthcare facility management, patient care, and medical operations.',
    tags: ['Hospital Management', 'Healthcare', 'Medical'],
    link: null,
  },
]

const countryDialCodes = [
  { code: 'IN', dial: '+91' },
  { code: 'US', dial: '+1' },
  { code: 'UK', dial: '+44' },
  { code: 'CA', dial: '+1' },
  { code: 'AU', dial: '+61' },
  { code: 'DE', dial: '+49' },
  { code: 'FR', dial: '+33' },
  { code: 'JP', dial: '+81' },
  { code: 'CN', dial: '+86' },
  { code: 'BR', dial: '+55' },
]

const contactInitialState = {
  name: '',
  email: '',
  countryCode: '+91', // Default to India
  phone: '',
  message: '',
}

function CursorBlur({ mousePosition }) {
  return (
    <div 
      className="cursor-blur"
      style={{
        left: `${mousePosition.x}px`,
        top: `${mousePosition.y}px`,
        opacity: mousePosition.x && mousePosition.y ? 1 : 0,
      }}
    />
  )
}

function ContactForm() {
  const [values, setValues] = useState(contactInitialState)
  const [errors, setErrors] = useState({})
  const [successState, setSuccessState] = useState('hidden')
  const timeoutsRef = useRef([])

  useEffect(() => {
    return () => {
      timeoutsRef.current.forEach((id) => window.clearTimeout(id))
    }
  }, [])

  const setWithTimeout = (callback, timeout) => {
    const id = window.setTimeout(callback, timeout)
    timeoutsRef.current.push(id)
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((prev) => ({
      ...prev,
      [name]: value,
    }))
    setErrors((prev) => ({
      ...prev,
      [name]: '',
    }))
  }

  const validate = () => {
    const newErrors = {}
    if (!values.name.trim()) {
      newErrors.name = 'Name is required.'
    } else if (/\d/.test(values.name)) {
      newErrors.name = 'Name cannot contain numbers.'
    }
    if (!values.email.trim()) {
      newErrors.email = 'Email is required.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      newErrors.email = 'Enter a valid email address.'
    }
    if (!values.phone.trim()) {
      newErrors.phone = 'Mobile number is required.'
    }
    if (!values.countryCode) {
      newErrors.countryCode = 'Please select a dialing code.'
    }
    if (!values.message.trim()) {
      newErrors.message = 'Message is required.'
    }
    return newErrors
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    timeoutsRef.current.forEach((id) => window.clearTimeout(id))
    timeoutsRef.current = []

    const validationErrors = validate()
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length === 0) {
      const formData = new FormData()
      formData.append('entry.2068835301', values.name)
      formData.append('entry.1890183986', values.email)
      formData.append('entry.1728924946', `${values.countryCode} ${values.phone}`.trim())
      formData.append('entry.1863781912', values.message)

      fetch(
        'https://docs.google.com/forms/d/e/1FAIpQLSfS7cskCAKef2zoq46QtTghL0UBzKGQkKr9Wynx3Pa6A6xw3Q/formResponse',
        {
          method: 'POST',
          mode: 'no-cors',
          body: formData,
        }
      ).catch(() => {
        // Google Forms responds with an opaque response in no-cors mode; ignore errors.
      })

      setSuccessState('visible')
      setValues(contactInitialState)
      setWithTimeout(() => {
        setSuccessState('hidden')
      }, 4000)
    }
  }

  const getInputClass = (field) =>
    errors[field] ? 'input-control input-control--error' : 'input-control'

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="form-row">
        <label htmlFor="name">
          Your Name <span className="required-star" aria-hidden="true">*</span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          className={getInputClass('name')}
          value={values.name}
          onChange={handleChange}
          placeholder="Enter your full name"
        />
        {errors.name && <span className="form-error">{errors.name}</span>}
      </div>
      <div className="form-row">
        <label htmlFor="email">
          Your Email <span className="required-star" aria-hidden="true">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          className={getInputClass('email')}
          value={values.email}
          onChange={handleChange}
          placeholder="name@company.com"
        />
        {errors.email && <span className="form-error">{errors.email}</span>}
      </div>
      <div className="form-row">
        <label htmlFor="phone">
          Your Mobile Number <span className="required-star" aria-hidden="true">*</span>
        </label>
        <div className="phone-input-wrapper">
          <select
            id="countryCode"
            name="countryCode"
            className={errors.countryCode ? 'input-control input-control--error phone-select' : 'input-control phone-select'}
            value={values.countryCode}
            onChange={(event) => {
              setValues((prev) => ({
                ...prev,
                countryCode: event.target.value,
              }))
              setErrors((prev) => ({
                ...prev,
                countryCode: '',
              }))
            }}
          >
            {countryDialCodes.map((country) => (
              <option key={country.code} value={country.dial}>
                {`${country.dial} ${country.code}`}
              </option>
            ))}
          </select>
          <input
            id="phone"
            name="phone"
            type="tel"
            className={getInputClass('phone')}
            value={values.phone}
            onChange={handleChange}
            placeholder="90000 00000"
          />
        </div>
        {errors.countryCode && <span className="form-error">{errors.countryCode}</span>}
        {errors.phone && <span className="form-error">{errors.phone}</span>}
      </div>
      <div className="form-row">
        <label htmlFor="message">
          Message <span className="required-star" aria-hidden="true">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows="4"
          className={getInputClass('message')}
          value={values.message}
          onChange={handleChange}
          placeholder="Tell us about your project or challenge"
        />
        {errors.message && <span className="form-error">{errors.message}</span>}
      </div>
      <button type="submit" className="btn btn-primary form-submit">
        Submit
      </button>
      {successState !== 'hidden' && (
        <div className={`form-status form-status--success ${successState === 'visible' ? 'is-visible' : ''}`}>
          Submitted Successfully
        </div>
      )}
    </form>
  )
}

export default function Home() {
  const navigate = useNavigate()
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  const handleNavClick = (id) => {
    if (id === 'careers') {
      navigate('/careers')
      return
    }
    const section = document.getElementById(id)
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <>
      <main>
        <section 
          id="home" 
          className="hero-section" 
          data-animate
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect()
            setMousePosition({
              x: e.clientX - rect.left,
              y: e.clientY - rect.top
            })
          }}
          onMouseLeave={() => setMousePosition({ x: 0, y: 0 })}
        >
          <div className="hero-background">
            <div className="hero-gradient-orb hero-gradient-orb-1"></div>
            <div className="hero-gradient-orb hero-gradient-orb-2"></div>
            <div className="hero-gradient-orb hero-gradient-orb-3"></div>
            <CursorBlur mousePosition={mousePosition} />
          </div>
          <div className="container hero-content">
            <div className="hero-text">
              <span className="hero-badge">
                <span className="hero-badge-dot"></span>
                Trusted IT Transformation Partner
              </span>
              <h1>
                <span className="hero-title-gradient">Building Intelligent</span>
                <br />
                Digital Platforms for the Modern Enterprise
              </h1>
              <p className="hero-description">
                Dhiora Groups helps visionaries accelerate innovation with resilient
                engineering, human-centered experiences, and measurable outcomes.
              </p>
              <div className="hero-actions">
                <button
                  type="button"
                  className="btn btn-primary hero-cta-primary"
                  onClick={() => handleNavClick('projects')}
                >
                  <span>Explore Our Projects</span>
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
                <button
                  type="button"
                  className="btn btn-ghost hero-cta-secondary"
                  onClick={() => handleNavClick('contact')}
                >
                  Book a Discovery Call
                </button>
              </div>
              <div className="hero-stats" style={{ display: 'none' }}>
                <div className="hero-stat-item">
                  <div className="hero-stat-number">0</div>
                  <div className="hero-stat-label">Years Experience</div>
                </div>
                <div className="hero-stat-divider"></div>
                <div className="hero-stat-item">
                  <div className="hero-stat-number">3</div>
                  <div className="hero-stat-label">Projects Delivered</div>
                </div>
                <div className="hero-stat-divider"></div>
                <div className="hero-stat-item">
                  <div className="hero-stat-number">0</div>
                  <div className="hero-stat-label">Happy Clients</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="section" data-animate>
          <div className="container">
            <div className="section-text" style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
              <h2>About Dhiora Groups</h2>
              <p className="section-intro" style={{ margin: '0 auto' }}>
                We are a global team of architects, engineers, and strategists who
                partner with organisations to deliver mission-ready software. Our
                approach blends design thinking, modular architecture, and rigorous
                delivery practices to de-risk transformation initiatives and move with
                velocity.
              </p>
            </div>
          </div>
        </section>

        <section id="services" className="section section-alt" data-animate>
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
              <h2>Explore Our Services</h2>
              <p className="section-intro" style={{ margin: '0 auto' }}>
                We align expertise across strategy, engineering, cloud, and security to
                unlock sustainable growth.
              </p>
            </div>
            <div className="card-grid services-grid">
              {serviceItems.map((service) => (
                <article key={service.title} className="service-card">
                  <span className="service-icon" aria-hidden="true">
                    {service.icon}
                  </span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="section" data-animate>
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
              <h2>Discover Our Featured Projects</h2>
              <p className="section-intro" style={{ margin: '0 auto' }}>
                Partnering with industry leaders to convert ambitious roadmaps into
                resilient, scalable platforms.
              </p>
            </div>
            <div className="card-grid projects-grid">
              {projectItems.filter(project => project.title !== 'manaKart').map((project) => (
                <article 
                  key={project.title} 
                  className={`project-card ${project.link ? 'project-card-clickable' : ''}`}
                  onClick={() => {
                    if (project.link) {
                      window.open(project.link, '_blank', 'noopener,noreferrer');
                    }
                  }}
                  style={project.link ? { cursor: 'pointer' } : {}}
                >
                  <div className="project-header">
                    <h3>{project.title}</h3>
                    {project.title === 'Karthiwini Solutions' ? (
                      <span className="project-status project-status-live">Live</span>
                    ) : (
                      <span className="project-status project-status-ud" title="Under Development">UD</span>
                    )}
                  </div>
                  <p>{project.description}</p>
                  <ul className="project-tags">
                    {project.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section section-alt" data-animate>
          <div className="container contact-layout">
            <div>
              <span className="section-kicker">Contact Us</span>
              <h2>Let's Design Your Next Advantage</h2>
              <p className="section-intro">
                Share your vision and we'll orchestrate the delivery roadmap—from strategy
                to launch and beyond.
              </p>
              <ul className="contact-highlights">
                <li>
                  <strong>Discovery Workshops:</strong> Insight-driven sessions to baseline
                  requirements.
                </li>
                <li>
                  <strong>Solution Blueprints:</strong> Architecture, timeline, and investment
                  clarity.
                </li>
                <li>
                  <strong>Dedicated Squads:</strong> Cross-functional teams aligned to outcomes.
                </li>
              </ul>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <div className="brand brand--footer">
              <span className="brand-text">
                <strong>Dhiora</strong> Groups
              </span>
            </div>
            <p style={{ marginTop: '1rem' }}>Smart Solutions, Stronger Futures.</p>
            <p style={{ marginTop: '1rem', color: '#9ca3af' }}>
              www.dhiora.com
            </p>
          </div>
          <div>
            <h3>Quick Links</h3>
            <ul className="footer-links">
              <li>
                <button type="button" className="footer-link" onClick={() => handleNavClick('about')}>
                  About Us
                </button>
              </li>
              <li>
                <button type="button" className="footer-link" onClick={() => handleNavClick('services')}>
                  Services
                </button>
              </li>
              <li>
                <button type="button" className="footer-link" onClick={() => handleNavClick('projects')}>
                  Projects
                </button>
              </li>
              <li>
                <button type="button" className="footer-link" onClick={() => navigate('/careers')}>
                  Careers
                </button>
              </li>
            </ul>
          </div>
          <div>
            <h3>Contact</h3>
            <ul className="footer-links">
              <li>
                <button type="button" className="footer-link" onClick={() => handleNavClick('contact')}>
                  Get in Touch
                </button>
              </li>
            </ul>
          </div>
          <div>
            <h3>Legal</h3>
            <ul className="footer-links">
              <li>
                <button type="button" className="footer-link" onClick={() => navigate('/privacy-policy')}>
                  Privacy Policy
                </button>
              </li>
              <li>
                <button type="button" className="footer-link" onClick={() => navigate('/refund-policy')}>
                  Refund Policy
                </button>
              </li>
            </ul>
          </div>
        </div>
        <div className="container" style={{ marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid var(--color-card-border)', textAlign: 'center' }}>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>
            © {new Date().getFullYear()} Dhiora Groups. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  )
}

