import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import BrandLogo from '../components/BrandLogo'
import GoogleIcon from '../components/GoogleIcon'
import Hero3D from '../components/Hero3D'
import SectionHeader from '../components/SectionHeader'
import TechMarquee from '../components/TechMarquee'
import { serviceItems } from '../data/services'
import '../App.css'

const projectItems = [
  {
    title: 'Karthiwini Solutions',
    description: 'Global team of architects, engineers, and strategists delivering mission-ready software — blending design thinking, modular architecture, and rigorous delivery to de-risk transformation and accelerate innovation.',
    tags: ['Enterprise Software', 'Digital Transformation', 'Strategy & Engineering'],
    link: 'https://karthiwini.in/',
    live: true,
  },
  {
    title: 'manaHRMS',
    description: 'All-in-one AI-enabled HRMS platform that streamlines payroll, leaves, attendance, performance reviews, and workforce analytics in a single secure workspace designed for distributed teams.',
    tags: ['Payroll & Compliance', 'Leave Management', 'Workforce Analytics'],
    link: 'https://manahrms.com/',
    live: true,
  },
  {
    title: 'Dhiora School Management',
    description: 'AI-powered school platform that listens to live classes, converts lectures into smart notes, and gives students 24/7 doubt support — with a complete ERP for fees, attendance, exams, and parent engagement.',
    tags: ['AI Education', 'School ERP', 'Smart Classrooms'],
    link: 'https://management.dhiora.com/',
    live: true,
  },
  {
    title: 'Dhiora AI Compiler',
    description: 'Free, open-source browser IDE that helps students build a working AI chatbot in minutes — a classroom-ready learning tool where real AI answers the questions your code asks, with no signup or install required.',
    tags: ['Browser IDE', 'AI Chatbot', 'Open Source'],
    link: 'https://compiler.dhiora.com/',
    live: true,
  },
]

const valueItems = [
  { number: '01', title: 'Strategy First', desc: 'Every engagement begins with deep discovery and measurable goals.' },
  { number: '02', title: 'Engineering Excellence', desc: 'Clean architecture, rigorous testing, and scalable code from day one.' },
  { number: '03', title: 'Human-Centered Design', desc: 'Interfaces that feel intuitive, accessible, and delightful to use.' },
  { number: '04', title: 'Continuous Delivery', desc: 'Agile sprints with transparent progress and rapid iteration cycles.' },
]

const processSteps = [
  { step: '01', title: 'Discover', desc: 'Workshops & requirements mapping' },
  { step: '02', title: 'Design', desc: 'Architecture & UX blueprints' },
  { step: '03', title: 'Develop', desc: 'Agile build with weekly demos' },
  { step: '04', title: 'Deploy', desc: 'Launch, monitor & optimize' },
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
  countryCode: '+91',
  phone: '',
  message: '',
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
    setValues((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const validate = () => {
    const newErrors = {}
    if (!values.name.trim()) newErrors.name = 'Name is required.'
    else if (/\d/.test(values.name)) newErrors.name = 'Name cannot contain numbers.'
    if (!values.email.trim()) newErrors.email = 'Email is required.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) newErrors.email = 'Enter a valid email address.'
    if (!values.phone.trim()) newErrors.phone = 'Mobile number is required.'
    if (!values.countryCode) newErrors.countryCode = 'Please select a dialing code.'
    if (!values.message.trim()) newErrors.message = 'Message is required.'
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
        { method: 'POST', mode: 'no-cors', body: formData }
      ).catch(() => {})

      setSuccessState('visible')
      setValues(contactInitialState)
      setWithTimeout(() => setSuccessState('hidden'), 4000)
    }
  }

  const getInputClass = (field) =>
    errors[field] ? 'input-control input-control--error' : 'input-control'

  return (
    <form className="contact-form glass-card" onSubmit={handleSubmit} noValidate>
      <div className="form-row">
        <label htmlFor="name">
          Your Name <span className="required-star" aria-hidden="true">*</span>
        </label>
        <input
          id="name" name="name" type="text"
          className={getInputClass('name')}
          value={values.name} onChange={handleChange}
          placeholder="Enter your full name"
        />
        {errors.name && <span className="form-error">{errors.name}</span>}
      </div>
      <div className="form-row">
        <label htmlFor="email">
          Your Email <span className="required-star" aria-hidden="true">*</span>
        </label>
        <input
          id="email" name="email" type="email"
          className={getInputClass('email')}
          value={values.email} onChange={handleChange}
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
            id="countryCode" name="countryCode"
            className={errors.countryCode ? 'input-control input-control--error phone-select' : 'input-control phone-select'}
            value={values.countryCode}
            onChange={(event) => {
              setValues((prev) => ({ ...prev, countryCode: event.target.value }))
              setErrors((prev) => ({ ...prev, countryCode: '' }))
            }}
          >
            {countryDialCodes.map((country) => (
              <option key={country.code} value={country.dial}>
                {`${country.dial} ${country.code}`}
              </option>
            ))}
          </select>
          <input
            id="phone" name="phone" type="tel"
            className={getInputClass('phone')}
            value={values.phone} onChange={handleChange}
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
          id="message" name="message" rows="4"
          className={getInputClass('message')}
          value={values.message} onChange={handleChange}
          placeholder="Tell us about your project or challenge"
        />
        {errors.message && <span className="form-error">{errors.message}</span>}
      </div>
      <button type="submit" className="btn btn-primary btn-glow form-submit">
        <span>Send Message</span>
        <GoogleIcon name="arrow_forward" size={20} />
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
    if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <main>
        {/* Hero */}
        <section
          id="home"
          className="hero-section"
          data-animate
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect()
            setMousePosition({ x: e.clientX - rect.left, y: e.clientY - rect.top })
          }}
          onMouseLeave={() => setMousePosition({ x: 0, y: 0 })}
        >
          <div className="container hero-content">
            <div className="hero-grid">
              <div className="hero-copy">
                <div className="hero-eyebrow">
                  <GoogleIcon name="verified" size={18} filled className="hero-verified-icon" />
                  <span>Trusted IT Transformation Partner</span>
                </div>

                <h1 className="hero-headline">
                  Building{' '}
                  <span className="hero-highlight">Intelligent</span>
                  <br />
                  Digital Platforms
                  <span className="hero-subline">for the Modern Enterprise</span>
                </h1>

                <p className="hero-lead">
                  Dhiora Groups helps visionaries accelerate innovation with resilient
                  engineering, human-centered experiences, and measurable outcomes.
                </p>

                <div className="hero-actions">
                  <button type="button" className="btn btn-primary btn-glow hero-cta-primary" onClick={() => handleNavClick('projects')}>
                    <span>Explore Our Projects</span>
                    <GoogleIcon name="arrow_forward" size={20} />
                  </button>
                  <button type="button" className="btn btn-ghost hero-cta-secondary" onClick={() => handleNavClick('contact')}>
                    Book a Discovery Call
                  </button>
                </div>

                <ul className="hero-features">
                  <li>
                    <GoogleIcon name="auto_awesome" size={18} filled />
                    AI-Ready Solutions
                  </li>
                  <li>
                    <GoogleIcon name="cloud" size={18} filled />
                    Cloud Native
                  </li>
                  <li>
                    <GoogleIcon name="shield" size={18} filled />
                    Enterprise Security
                  </li>
                </ul>
              </div>

              <Hero3D mousePosition={mousePosition} />
            </div>

            {/* <div className="hero-metrics">
              <div className="hero-metrics-inner glass-card">
                <div className="hero-metric-card">
                  <GoogleIcon name="history" size={22} filled className="hero-metric-icon" />
                  <div className="hero-metric-text">
                    <div className="hero-metric-value">1+</div>
                    <div className="hero-metric-label">Years Experience</div>
                  </div>
                </div>
                <div className="hero-metric-card">
                  <GoogleIcon name="rocket_launch" size={22} filled className="hero-metric-icon" />
                  <div className="hero-metric-text">
                    <div className="hero-metric-value">10+</div>
                    <div className="hero-metric-label">Projects Delivered</div>
                  </div>
                </div>
                <div className="hero-metric-card">
                  <GoogleIcon name="groups" size={22} filled className="hero-metric-icon" />
                  <div className="hero-metric-text">
                    <div className="hero-metric-value">15+</div>
                    <div className="hero-metric-label">Happy Clients</div>
                  </div>
                </div>
              </div>
            </div> */}
          </div>
        </section>

        <TechMarquee />

        {/* About */}
        <section id="about" className="section" data-animate>
          <div className="container">
            <SectionHeader
              kicker="Who We Are"
              title="About Dhiora Groups"
              subtitle="We are a global team of architects, engineers, and strategists who partner with organisations to deliver mission-ready software."
            />
            <div className="about-grid">
              <div className="about-content glass-card">
                <p className="about-lead">
                  Our approach blends design thinking, modular architecture, and rigorous
                  delivery practices to de-risk transformation initiatives and move with velocity.
                </p>
                <div className="about-pillars">
                  {valueItems.map((item) => (
                    <div key={item.number} className="about-pillar">
                      <span className="about-pillar-number">{item.number}</span>
                      <div>
                        <h4>{item.title}</h4>
                        <p>{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="about-visual-3d">
                <div className="about-3d-card">
                  <div className="about-3d-card-inner">
                    <div className="about-3d-stat">
                      <span className="about-3d-stat-value">99%</span>
                      <span className="about-3d-stat-label">Client Satisfaction</span>
                    </div>
                    <div className="about-3d-divider" />
                    <div className="about-3d-stat">
                      <span className="about-3d-stat-value">24/7</span>
                      <span className="about-3d-stat-label">Support Available</span>
                    </div>
                    <div className="about-3d-divider" />
                    <div className="about-3d-stat">
                      <span className="about-3d-stat-value">100%</span>
                      <span className="about-3d-stat-label">On-Time Delivery</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="section section-alt process-section" data-animate>
          <div className="container">
            <SectionHeader
              kicker="How We Work"
              title="Our Proven Process"
              subtitle="A structured approach that transforms ideas into production-ready solutions."
            />
            <div className="process-grid">
              {processSteps.map((item, index) => (
                <div key={item.step} className="process-step glass-card">
                  <div className="process-step-number">{item.step}</div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                  {index < processSteps.length - 1 && <div className="process-connector" aria-hidden="true" />}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="section services-section" data-animate>
          <div className="container">
            <SectionHeader
              kicker="What We Do"
              title="Explore Our Services"
              subtitle="We align expertise across strategy, engineering, cloud, and security to unlock sustainable growth."
            />
            <div className="services-grid">
              {serviceItems.map((service) => (
                <article key={service.slug} className={`service-card glass-card service-card--${service.gradient}`}>
                  <span className="service-icon" aria-hidden="true">
                    <GoogleIcon name={service.icon} size={26} filled />
                  </span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <Link to={`/services/${service.slug}`} className="service-learn-more">
                    <span>Learn More</span>
                    <GoogleIcon name="arrow_forward" size={18} />
                  </Link>
                  <div className="service-card-shine" aria-hidden="true" />
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="section section-alt" data-animate>
          <div className="container">
            <SectionHeader
              kicker="Our Work"
              title="Featured Projects"
              subtitle="Partnering with industry leaders to convert ambitious roadmaps into resilient, scalable platforms."
            />
            <div className="card-grid projects-grid">
              {projectItems.map((project) => (
                <article
                  key={project.title}
                  className={`project-card glass-card ${project.link ? 'project-card-clickable' : ''}`}
                  onClick={() => project.link && window.open(project.link, '_blank', 'noopener,noreferrer')}
                  style={project.link ? { cursor: 'pointer' } : {}}
                >
                  <div className="project-header">
                    <h3>{project.title}</h3>
                    <span className={`project-status ${project.live ? 'project-status-live' : 'project-status-ud'}`}>
                      {project.live ? 'Live' : 'UD'}
                    </span>
                  </div>
                  <p>{project.description}</p>
                  <ul className="project-tags">
                    {project.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                  {project.link && (
                    <span className="project-link-hint">
                      Visit Project →
                    </span>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section contact-section" data-animate>
          <div className="container contact-layout">
            <div className="contact-info">
              <SectionHeader
                kicker="Contact Us"
                title="Let's Design Your Next Advantage"
                subtitle="Share your vision and we'll orchestrate the delivery roadmap—from strategy to launch and beyond."
                align="left"
              />
              <ul className="contact-highlights">
                <li>
                  <div className="contact-highlight-icon">
                    <GoogleIcon name="lightbulb" size={22} filled />
                  </div>
                  <div>
                    <strong>Discovery Workshops</strong>
                    <span>Insight-driven sessions to baseline requirements.</span>
                  </div>
                </li>
                <li>
                  <div className="contact-highlight-icon">
                    <GoogleIcon name="architecture" size={22} filled />
                  </div>
                  <div>
                    <strong>Solution Blueprints</strong>
                    <span>Architecture, timeline, and investment clarity.</span>
                  </div>
                </li>
                <li>
                  <div className="contact-highlight-icon">
                    <GoogleIcon name="groups" size={22} filled />
                  </div>
                  <div>
                    <strong>Dedicated Squads</strong>
                    <span>Cross-functional teams aligned to outcomes.</span>
                  </div>
                </li>
              </ul>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-glow" aria-hidden="true" />
        <div className="container footer-grid">
          <div className="footer-brand">
            <div className="brand brand--footer">
              <BrandLogo footer />
            </div>
            <p className="footer-tagline">Smart Solutions, Stronger Futures.</p>
            <p className="footer-url">www.dhiora.com</p>
          </div>
          <div>
            <h3>Quick Links</h3>
            <ul className="footer-links">
              <li><button type="button" className="footer-link" onClick={() => handleNavClick('about')}>About Us</button></li>
              <li><button type="button" className="footer-link" onClick={() => handleNavClick('services')}>Services</button></li>
              <li><button type="button" className="footer-link" onClick={() => handleNavClick('projects')}>Projects</button></li>
              <li><button type="button" className="footer-link" onClick={() => navigate('/careers')}>Careers</button></li>
            </ul>
          </div>
          <div>
            <h3>Contact</h3>
            <ul className="footer-links">
              <li><button type="button" className="footer-link" onClick={() => handleNavClick('contact')}>Get in Touch</button></li>
            </ul>
          </div>
        </div>
        <div className="container footer-meta">
          <p>© {new Date().getFullYear()} Dhiora. All rights reserved.</p>
        </div>
      </footer>
    </>
  )
}
