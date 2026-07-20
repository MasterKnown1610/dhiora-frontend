import { useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import GoogleIcon from '../components/GoogleIcon'
import { getServiceBySlug, serviceItems } from '../data/services'
import '../App.css'

export default function ServiceDetail() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const service = getServiceBySlug(slug)

  useEffect(() => {
    window.scrollTo(0, 0)
    setTimeout(() => {
      document.querySelectorAll('[data-animate]').forEach((el) => {
        const rect = el.getBoundingClientRect()
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          el.classList.add('animate-in')
        }
      })
    }, 150)
  }, [slug])

  if (!service) {
    return (
      <main className="service-detail-page">
        <div className="container service-not-found" data-animate>
          <GoogleIcon name="error_outline" size={48} />
          <h1>Service Not Found</h1>
          <p>The service you are looking for does not exist.</p>
          <Link to="/#services" className="btn btn-primary">
            Back to Services
          </Link>
        </div>
      </main>
    )
  }

  const relatedServices = serviceItems.filter((item) => item.slug !== service.slug).slice(0, 3)

  return (
    <main className="service-detail-page">
      <section className="service-detail-hero" data-animate>
        <div className="service-detail-hero-bg" aria-hidden="true" />
        <div className="container service-detail-hero-content">
          <Link to="/#services" className="service-detail-back">
            <GoogleIcon name="arrow_back" size={18} />
            <span>All Services</span>
          </Link>
          <div className="service-detail-hero-main">
            <span className={`service-detail-icon service-detail-icon--${service.gradient}`}>
              <GoogleIcon name={service.icon} size={32} filled />
            </span>
            <div>
              <p className="service-detail-kicker">Dhiora Groups · Services</p>
              <h1>{service.title}</h1>
              <p className="service-detail-lead">{service.description}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section service-detail-overview" data-animate>
        <div className="container service-detail-layout">
          <div className="service-detail-main">
            <div className="service-detail-block glass-card">
              <h2>Overview</h2>
              <p>{service.overview}</p>
            </div>

            <div className="service-detail-block">
              <h2>What We Deliver</h2>
              <div className="service-highlights-grid">
                {service.highlights.map((item) => (
                  <article key={item.title} className="service-highlight-card glass-card">
                    <GoogleIcon name={item.icon} size={24} filled className="service-highlight-icon" />
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="service-detail-block glass-card">
              <h2>Core Capabilities</h2>
              <ul className="service-capabilities-list">
                {service.capabilities.map((item) => (
                  <li key={item}>
                    <GoogleIcon name="check_circle" size={20} filled />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="service-detail-block glass-card">
              <h2>Deliverables</h2>
              <ul className="service-deliverables-list">
                {service.deliverables.map((item, index) => (
                  <li key={item}>
                    <span className="service-deliverable-num">{String(index + 1).padStart(2, '0')}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="service-detail-sidebar">
            <div className="service-sidebar-card glass-card">
              <h3>Technologies</h3>
              <div className="service-tech-tags">
                {service.technologies.map((tech) => (
                  <span key={tech} className="service-tech-tag">{tech}</span>
                ))}
              </div>
            </div>

            <div className="service-sidebar-card glass-card service-sidebar-cta">
              <GoogleIcon name="rocket_launch" size={28} filled className="service-cta-icon" />
              <h3>Ready to get started?</h3>
              <p>Let&apos;s discuss how {service.title.toLowerCase()} can accelerate your next initiative.</p>
              <button
                type="button"
                className="btn btn-primary btn-glow"
                onClick={() => {
                  navigate('/')
                  setTimeout(() => {
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }, 200)
                }}
              >
                Book a Discovery Call
                <GoogleIcon name="arrow_forward" size={18} />
              </button>
            </div>
          </aside>
        </div>
      </section>

      <section className="section section-alt service-related" data-animate>
        <div className="container">
          <h2 className="service-related-title">Explore More Services</h2>
          <div className="service-related-grid">
            {relatedServices.map((item) => (
              <Link key={item.slug} to={`/services/${item.slug}`} className="service-related-card glass-card">
                <GoogleIcon name={item.icon} size={22} filled />
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
                <GoogleIcon name="arrow_forward" size={18} className="service-related-arrow" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
