import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../App.css'

const jobRoles = [
  {
    title: 'Frontend Developer Intern',
    description: 'Join our frontend team to build beautiful, responsive user interfaces using React, TypeScript, and modern web technologies. Perfect opportunity to learn and grow.',
    requirements: [
      'Basic knowledge of HTML, CSS, and JavaScript',
      'Interest in React and modern frameworks',
      'Eagerness to learn and collaborate',
    ],
  },
  {
    title: 'Backend Developer Intern',
    description: 'Learn to design and implement scalable APIs and microservices using Python, FastAPI, and cloud technologies. Great opportunity for aspiring backend developers.',
    requirements: [
      'Basic programming knowledge (Python preferred)',
      'Understanding of databases and APIs',
      'Strong problem-solving skills',
    ],
  },
  {
    title: 'UI Designer Intern',
    description: 'Create stunning user interfaces and design experiences that delight users. Work with our design team to bring creative visions to life.',
    requirements: [
      'Basic knowledge of design principles',
      'Familiarity with design tools (Figma, Adobe XD)',
      'Creative mindset and attention to detail',
    ],
  },
  {
    title: 'HR Intern',
    description: 'Support our HR team in recruitment, employee engagement, and organizational development. Learn the fundamentals of human resources management.',
    requirements: [
      'Good communication skills',
      'Interest in human resources',
      'Organizational and multitasking abilities',
    ],
  },
  {
    title: 'Sales and Marketing Intern',
    description: 'Help drive business growth through digital marketing, lead generation, and sales support. Learn marketing strategies and sales techniques.',
    requirements: [
      'Interest in marketing and sales',
      'Good communication and presentation skills',
      'Creative thinking and analytical mindset',
    ],
  },
  {
    title: 'BPO Intern',
    description: 'Support our business process operations team in customer service, data management, and process optimization. Learn the fundamentals of BPO operations.',
    requirements: [
      'Good communication and interpersonal skills',
      'Basic computer knowledge',
      'Ability to work in a fast-paced environment',
    ],
  },
]

export default function Careers() {
  const navigate = useNavigate()
  const [expandedCard, setExpandedCard] = useState(null)

  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0)
    
    // Ensure animations trigger after component mounts
    setTimeout(() => {
      const elements = document.querySelectorAll('[data-animate]')
      elements.forEach((el) => {
        // If element is already in viewport, add animate-in class immediately
        const rect = el.getBoundingClientRect()
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          el.classList.add('animate-in')
        }
      })
    }, 150)
  }, [])

  const handleCardClick = (index) => {
    setExpandedCard(expandedCard === index ? null : index)
  }

  const handleApplyNow = (jobTitle, e) => {
    if (e) {
      e.stopPropagation()
    }
    navigate(`/apply?role=${encodeURIComponent(jobTitle)}`)
  }

  return (
    <main style={{ minHeight: '100vh' }}>
      <section className="section section-alt" data-animate style={{ paddingTop: '2rem' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <h2>Join Our Team</h2>
            <p className="section-intro" style={{ margin: '0 auto 2rem' }}>
              Build the future with us. We're looking for talented individuals who are passionate about technology and innovation.
            </p>
          </div>
          <div className="card-grid">
            {jobRoles.map((job, index) => (
              <article
                key={job.title}
                className={`career-card ${expandedCard === index ? 'expanded' : ''}`}
                onClick={() => handleCardClick(index)}
              >
                <div className="career-card-header">
                  <span className="career-badge">Internship</span>
                  <span className="career-location">Remote / Hybrid</span>
                </div>
                <div className="career-title-header">
                  <h3>{job.title}</h3>
                  <span className="career-status career-status-live">Live</span>
                </div>
                <p>{job.description}</p>
                <ul className="career-requirements">
                  {job.requirements.map((req, reqIndex) => (
                    <li key={reqIndex}>{req}</li>
                  ))}
                </ul>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={(e) => handleApplyNow(job.title, e)}
                >
                  Apply Now
                </button>
              </article>
            ))}
          </div>
          <div className="careers-cta" style={{ marginTop: '4rem', textAlign: 'center', padding: '3rem 2rem', background: 'var(--color-accent-soft)', borderRadius: '16px', border: '1px solid var(--color-card-border)' }}>
            <h3 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>Don't see a role that fits?</h3>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>
              We're always looking for talented individuals. Send us your resume and we'll keep you in mind for future opportunities.
            </p>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => navigate('/apply?role=General Application')}
            >
              Send Your Resume
            </button>
          </div>
        </div>
      </section>
    </main>
  )
}

