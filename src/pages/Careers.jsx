import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import SectionHeader from '../components/SectionHeader'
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
    window.scrollTo(0, 0)
    setTimeout(() => {
      document.querySelectorAll('[data-animate]').forEach((el) => {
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
    if (e) e.stopPropagation()
    navigate(`/apply?role=${encodeURIComponent(jobTitle)}`)
  }

  return (
    <main className="careers-page">
      <section className="careers-hero" data-animate>
        <div className="container">
          <span className="section-kicker">Careers</span>
          <h1>Join Our Team</h1>
          <p>
            Build the future with us. We're looking for talented individuals who are
            passionate about technology and innovation.
          </p>
        </div>
      </section>

      <section className="section" data-animate>
        <div className="container">
          <SectionHeader
            kicker="Open Roles"
            title="Internship Opportunities"
            subtitle="Click on a role to see full details and apply."
          />
          <div className="card-grid">
            {jobRoles.map((job, index) => (
              <article
                key={job.title}
                className={`career-card glass-card ${expandedCard === index ? 'expanded' : ''}`}
                onClick={() => handleCardClick(index)}
              >
                <div className="career-card-header">
                  <span className="career-badge">Internship</span>
                  <span className="career-location">Remote / Hybrid</span>
                </div>
                <div className="career-title-header">
                  <h3>{job.title}</h3>
                  <span className="career-status-live">Live</span>
                </div>
                <p>{job.description}</p>
                <ul className="career-requirements">
                  {job.requirements.map((req, reqIndex) => (
                    <li key={reqIndex}>{req}</li>
                  ))}
                </ul>
                <button
                  type="button"
                  className="btn btn-primary btn-glow"
                  onClick={(e) => handleApplyNow(job.title, e)}
                >
                  Apply Now
                </button>
              </article>
            ))}
          </div>

          <div className="careers-cta" style={{ marginTop: '4rem' }}>
            <h3>Don't see a role that fits?</h3>
            <p>
              We're always looking for talented individuals. Send us your resume and we'll
              keep you in mind for future opportunities.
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
