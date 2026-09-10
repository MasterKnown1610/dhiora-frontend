import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { processPaths } from '../data/editorial'
import BrandLogo from '../components/BrandLogo'
import GoogleIcon from '../components/GoogleIcon'
import { serviceItems } from '../data/services'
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
  const [searchParams] = useSearchParams()
  const [values, setValues] = useState(contactInitialState)
  const [errors, setErrors] = useState({})
  const [selectedServices, setSelectedServices] = useState(() => searchParams.get('interest') === 'dhiora-ai' ? ['Dhiora AI early access'] : [])
  const [successState, setSuccessState] = useState('hidden')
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

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (successState === 'sending') return

    const validationErrors = validate()
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length === 0) {
      const formData = new FormData()
      formData.append('entry.2068835301', values.name)
      formData.append('entry.1890183986', values.email)
      formData.append('entry.1728924946', `${values.countryCode} ${values.phone}`.trim())
      formData.append('entry.1863781912', `Services: ${selectedServices.join(', ') || 'To be discussed'}\n\n${values.message}`)

      setSuccessState('sending')
      try {
      await fetch(
        'https://docs.google.com/forms/d/e/1FAIpQLSfS7cskCAKef2zoq46QtTghL0UBzKGQkKr9Wynx3Pa6A6xw3Q/formResponse',
        { method: 'POST', mode: 'no-cors', body: formData }
      )
      } catch {
        setSuccessState('error')
        return
      }

      setSuccessState('visible')
      // Preserve the enquiry because an opaque Google Forms response cannot confirm receipt.
    }
  }

  const getInputClass = (field) =>
    errors[field] ? 'input-control input-control--error' : 'input-control'

  return (
    <form className="contact-form glass-card" onSubmit={handleSubmit} noValidate>
      <fieldset className="company-service-picker"><legend>What can we help you build?</legend><div className="company-service-options">{['Dhiora AI early access', 'SaaS product', 'Prototype / MVP', 'AI chatbot', 'Web application', 'Mobile app', 'Digital marketing', 'Something else'].map(service => <button key={service} type="button" aria-pressed={selectedServices.includes(service)} onClick={() => setSelectedServices(previous => previous.includes(service) ? previous.filter(item => item !== service) : [...previous, service])}>{service}</button>)}</div></fieldset>
      <div className="form-row">
        <label htmlFor="name">
          Your Name <span className="required-star" aria-hidden="true">*</span>
        </label>
        <input
          id="name" name="name" type="text" autoComplete="name"
          className={getInputClass('name')} required aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined}
          value={values.name} onChange={handleChange}
          placeholder="Enter your full name"
        />
        {errors.name && <span id="name-error" className="form-error">{errors.name}</span>}
      </div>
      <div className="form-row">
        <label htmlFor="email">
          Your Email <span className="required-star" aria-hidden="true">*</span>
        </label>
        <input
          id="email" name="email" type="email" autoComplete="email"
          className={getInputClass('email')} required aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined}
          value={values.email} onChange={handleChange}
          placeholder="name@company.com"
        />
        {errors.email && <span id="email-error" className="form-error">{errors.email}</span>}
      </div>
      <div className="form-row">
        <label htmlFor="phone">
          Your Mobile Number <span className="required-star" aria-hidden="true">*</span>
        </label>
        <div className="phone-input-wrapper">
          <select
            id="countryCode" name="countryCode" aria-label="Country dialing code"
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
            id="phone" name="phone" type="tel" autoComplete="tel-national"
            className={getInputClass('phone')} required aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? 'phone-error' : undefined}
            value={values.phone} onChange={handleChange}
            placeholder="90000 00000"
          />
        </div>
        {errors.countryCode && <span className="form-error">{errors.countryCode}</span>}
        {errors.phone && <span id="phone-error" className="form-error">{errors.phone}</span>}
      </div>
      <div className="form-row">
        <label htmlFor="message">
          Message <span className="required-star" aria-hidden="true">*</span>
        </label>
        <textarea
          id="message" name="message" rows="4"
          className={getInputClass('message')} required aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'message-error' : undefined}
          value={values.message} onChange={handleChange}
          placeholder="Tell us about your project or challenge"
        />
        {errors.message && <span id="message-error" className="form-error">{errors.message}</span>}
      </div>
      <button type="submit" className="btn btn-primary form-submit" disabled={successState === 'sending'}>
        <span>{successState === 'sending' ? 'Sending…' : 'Send project enquiry'}</span>
        <GoogleIcon name="arrow_forward" size={20} />
      </button>
      {successState !== 'hidden' && (
        <div role="status" className={`form-status form-status--success is-visible`}>
          {successState === 'sending' ? 'Sending your enquiry…' : successState === 'error' ? 'Could not send. Please try again.' : 'Your enquiry has been forwarded for submission. Receipt is not confirmed here. Your details are kept below so you can retry.'}
        </div>
      )}
    </form>
  )
}


const steps = [
  ['01', 'Find the right problem.', 'We align on your users, business goals, and the assumptions worth testing.'],
  ['02', 'Make the idea tangible.', 'Interactive prototypes turn conversations into something you can put in front of users.'],
  ['03', 'Build what matters.', 'We develop your MVP in focused increments, with reviews and clear priorities.'],
  ['04', 'Launch. Learn. Improve.', 'Deployment, monitoring, and ongoing iteration help your product move forward.'],
]
export default function Home() {
  return <>
    <main className="company-page">
      <section id="home" className="company-hero">
        <div className="container">
          <div className="company-eyebrow">SOFTWARE & PRODUCT DEVELOPMENT / HYDERABAD</div>
          <div className="company-hero-grid">
            <div><h1>Big ideas.<br />Real software.<br /><em>Built to move you.</em></h1>
              <p className="company-lead">Your idea deserves more than a presentation. We turn ambitious concepts into interactive prototypes, SaaS platforms, AI-powered experiences, and software built for the real world.</p>
              <div className="company-actions"><a className="company-button" href="#contact">Let’s build your idea <span aria-hidden="true">↗</span></a><a className="company-text-link" href="#projects">Explore our work <span aria-hidden="true">↘</span></a></div>
              <p className="company-hero-note">From your first “what if” to your next big launch.</p>
            </div>
            <aside className="build-blueprint" aria-label="Our product development approach">
              <div className="blueprint-top"><span>THE IDEA → PRODUCT PLAYBOOK</span><span>01—04</span></div>
              <h2>A clearer path<br />from zero to one.</h2>
              <div className="blueprint-steps">{['Discover the opportunity', 'Prototype the experience', 'Engineer the product', 'Launch and evolve'].map((s,i)=><Link to={processPaths[i]} key={s}><span>0{i+1}</span><strong>{s}</strong><span aria-hidden="true">↗</span></Link>)}</div>
              <div className="blueprint-bottom"><span>THINK BIG. START FOCUSED.</span><span>Dhiora</span></div>
            </aside>
          </div>
        </div>
      </section>
      <section className="company-ai-feature"><div className="container"><div><p className="ai-launch-badge">INTRODUCING DHIORA AI · COMING SOON</p><h2>Your idea has a next chapter.<br/>Let’s help you write it.</h2><p>Research agents. Product documentation. An MVP development agent. And a human team to help you shape the outcome. Meet our vision for a more connected journey from idea to prototype.</p><Link to="/dhiora-ai" className="company-button">Discover Dhiora AI ↗</Link></div><img src="/images/ai-collaboration.jpg" alt="Concept illustration of collaborating agents and a human reviewing a prototype" width="1672" height="941" loading="lazy"/></div></section>
      <div className="company-band"><div className="container"><span>ONE PARTNER. EVERY STAGE.</span><span>Product strategy</span><span>UI/UX & prototyping</span><span>Software engineering</span><span>Cloud & growth</span></div></div>
      <section id="about" className="company-section container company-about"><div><p className="company-eyebrow">01 / THE COMPANY</p><h2>Small-team focus.<br />Big-picture thinking.</h2></div><div><p className="company-intro">Software and product development for Hyderabad businesses with big ambitions. That’s Dhiora.</p><p>We work with founders, growing businesses, and teams in Hyderabad and beyond, turning complex challenges into useful digital products. Strategy, design, engineering, and launch support come together in one connected process.</p><div className="company-principles"><span>Clarity before code</span><span>Feedback throughout</span><span>Quality at every stage</span></div><Link className="company-text-link" to="/why-dhiora">Why build with Dhiora? ↗</Link></div></section>
      <section className="company-section container editorial-home-feature"><img src="/images/product-discovery.jpg" alt="Concept illustration of hands collaborating on wireframes and product planning" width="1672" height="941" loading="lazy"/><div><p className="company-eyebrow">TURN UNCERTAINTY INTO A NEXT STEP</p><h2>Great products begin<br/>with better questions.</h2><p>Who is this for? What problem matters most? What should the first version do? We help you answer the questions that connect a promising idea to a useful product.</p><Link to="/how-we-work" className="company-text-link">Explore how we work ↗</Link></div></section>
      <section id="services" className="company-section company-services"><div className="container"><div className="company-section-heading"><div><p className="company-eyebrow">02 / WHAT WE DO</p><h2>Everything your<br />next idea needs.</h2></div><p>Start with a prototype. Build a complete platform. Bring us the challenge, and we’ll define the right way forward.</p></div><div className="company-services-grid">{serviceItems.map((s,i)=><Link to={'/services/'+s.slug} className="company-service" key={s.slug}><div className="company-service-top"><span>{String(i+1).padStart(2,'0')}</span><GoogleIcon name={s.icon} size={24}/></div><h3>{s.title}</h3><p>{s.description}</p><span className="company-service-link">Explore service <span aria-hidden="true">↗</span></span></Link>)}</div></div></section>
      <section id="projects" className="company-section container"><div className="company-section-heading"><div><p className="company-eyebrow">03 / OUR PRODUCT ECOSYSTEM</p><h2>Ideas in action.</h2></div><p>Explore the platforms and digital experiences in the Dhiora ecosystem.</p></div><div className="company-projects">{projectItems.map((p,i)=><a href={p.link} target="_blank" rel="noopener noreferrer" className={'company-project project-tone-'+i} key={p.title}><div className="company-project-index"><span>PRODUCT / 0{i+1}</span><span aria-hidden="true">↗</span></div><h3>{p.title}</h3><p>{p.description}</p><div className="company-tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div><span className="company-project-visit">Visit website <span className="sr-only">(opens in a new tab)</span></span></a>)}</div></section>
      <section className="company-section company-process"><div className="container"><p className="company-eyebrow">04 / HOW WE WORK</p><h2>Less uncertainty.<br />More forward motion.</h2><div className="company-process-grid">{steps.map(([n,t,d],i)=><article key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p><Link to={processPaths[i]}>Explore this stage ↗</Link></article>)}</div></div></section>
      <section className="company-section container company-faq"><p className="company-eyebrow">YOUR QUESTIONS, ANSWERED</p><h2>A good start is a clear one.</h2>{[
        ['Do you work with businesses in Hyderabad?', 'Yes. We help Hyderabad businesses with product development, websites, SaaS platforms, AI chatbots, and digital marketing. Share your requirements to discuss how we can work together.'],
        ['Can you take an idea all the way to launch?', 'Yes. We can help with discovery, prototyping, UI/UX design, software development, testing, cloud deployment, and ongoing improvement. We agree the scope and responsibilities with you before work begins.'],
        ['Do you build SaaS platforms and AI chatbots?', 'Yes. We develop SaaS products, web and mobile applications, APIs, and AI chatbot integrations. We choose the approach around your users, data, budget, and operational needs.'],
        ['Can you help us get more leads?', 'We support SEO, landing pages, digital marketing, and conversion improvements. We work with you to define your audience and measure enquiries and campaign performance.'],
        ['How much will my project cost, and how long will it take?', 'Cost and timing depend on the scope, integrations, and complexity. Share your goals through the enquiry form so we can discuss priorities and a realistic delivery plan.'],
      ].map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</section>
      <section id="contact" className="company-section container company-contact"><div><p className="company-eyebrow">05 / START A CONVERSATION</p><h2>What are you<br />ready to build?</h2><p className="company-intro">Your next SaaS product. An AI chatbot that helps your customers. A digital presence that brings your business new opportunities.</p><p>Tell us where you are and where you want to go. We’ll help you understand the scope, priorities, and next steps.</p><a className="company-text-link" href="#services">Find the right service ↗</a><div className="company-location">JNTUH, Hyderabad · <a href="https://www.google.com/maps/search/?api=1&query=JNTUH%20Hyderabad" target="_blank" rel="noopener noreferrer">Explore the area<span className="sr-only"> (opens in a new tab)</span></a></div></div><ContactForm /></section>
    </main>
    <footer className="company-footer"><div className="container company-footer-top"><div><BrandLogo footer/><p>Ambitious ideas. Thoughtfully built.</p><p>JNTUH, Hyderabad</p></div><div><Link to="/why-dhiora">Why Dhiora</Link><Link to="/how-we-work">How we work</Link><Link to="/dhiora-ai">Dhiora AI</Link><Link to="/#services">Services</Link><Link to="/careers">Careers</Link><a href="#contact">Get in touch</a></div></div><div className="container company-footer-bottom"><span>© {new Date().getFullYear()} Dhiora. All rights reserved.</span><span>Software development. Prototyping. Possibility.</span></div></footer>
  </>
}
