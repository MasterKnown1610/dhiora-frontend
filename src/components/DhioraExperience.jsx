import { useEffect, useRef, useState } from 'react'
import Hero3D from './Hero3D'
import GoogleIcon from './GoogleIcon'

export default function DhioraExperience() {
  const scene = useRef(null)
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const animations = new Set()
    let frame = 0
    const progress = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const height = document.documentElement.scrollHeight - window.innerHeight
        document.documentElement.style.setProperty('--page-progress', height > 0 ? Math.min(window.scrollY / height, 1) : 0)
      })
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return
        observer.unobserve(entry.target)
        if (paused || media.matches) return
        const animation = entry.target.animate([{ opacity: 0, transform: 'translateY(24px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 650, easing: 'cubic-bezier(.2,.7,.2,1)' })
        animations.add(animation)
        animation.onfinish = () => animations.delete(animation)
      })
    }, { threshold: 0.08 })
    document.querySelectorAll('.company-section-heading, .company-service, .company-project, .company-process-grid article, .company-about, .company-contact, .company-faq').forEach(el => observer.observe(el))
    const onPreference = () => { if (media.matches) animations.forEach(animation => animation.cancel()) }
    document.documentElement.dataset.motion = paused ? 'paused' : 'active'
    media.addEventListener('change', onPreference)
    window.addEventListener('scroll', progress, { passive: true })
    window.addEventListener('resize', progress)
    progress()
    return () => {
      observer.disconnect()
      animations.forEach(animation => animation.cancel())
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', progress)
      window.removeEventListener('resize', progress)
      media.removeEventListener('change', onPreference)
      delete document.documentElement.dataset.motion
    }
  }, [paused])
  const reset = () => {
    scene.current?.style.setProperty('--tilt-x', '0deg')
    scene.current?.style.setProperty('--tilt-y', '0deg')
  }
  const tilt = event => {
    if (paused || event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = event.currentTarget.getBoundingClientRect()
    scene.current.style.setProperty('--tilt-x', `${-((event.clientY - rect.top) / rect.height - 0.5) * 14}deg`)
    scene.current.style.setProperty('--tilt-y', `${((event.clientX - rect.left) / rect.width - 0.5) * 18}deg`)
  }
  return <div className="experience-shell" ref={scene} onPointerMove={tilt} onPointerLeave={reset}>
    <div className="experience-top"><span>YOUR NEXT BIG THING STARTS HERE</span><button type="button" aria-pressed={paused} onClick={() => { reset(); setPaused(value => !value) }}>{paused ? 'Resume motion' : 'Pause motion'}</button></div>
    <div className="experience-depth">
      <Hero3D />
      <a href="/services/prototyping-mvp" className="experience-card experience-card-design"><GoogleIcon name="view_in_ar" size={25}/><div><span>01 / IMAGINE</span><strong>Prototype the possibility.</strong></div></a>
      <a href="/services/saas-development" className="experience-card experience-card-build"><GoogleIcon name="code" size={25}/><div><span>02 / CREATE</span><strong>Engineer what’s next.</strong></div></a>
      <a href="/services/ai-chat-bots" className="experience-card experience-card-ai"><GoogleIcon name="auto_awesome" size={25}/><div><span>03 / EVOLVE</span><strong>Make it intelligent.</strong></div></a>
    </div>
    <div className="experience-bottom"><span>STRATEGY → DESIGN → ENGINEERING</span><a href="#contact">Build with Dhiora ↗</a></div>
  </div>
}
