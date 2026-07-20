import { useMemo } from 'react'
import dhioraLogoLight from '../assets/dhiora-light-logo.png'
import dhioraLogoDark from '../assets/dhiora-dark-logo.png'

const orbitNodes = Array.from({ length: 6 }, (_, i) => i)

export default function Hero3D({ mousePosition = { x: 0, y: 0 }, sceneSize = { width: 480, height: 460 } }) {
  const tilt = useMemo(() => {
    if (!mousePosition.x || !mousePosition.y) {
      return { x: 0, y: 0 }
    }
    const centerX = sceneSize.width / 2
    const centerY = sceneSize.height / 2
    const x = ((mousePosition.x - centerX) / centerX) * 10
    const y = ((mousePosition.y - centerY) / centerY) * -6
    return {
      x: Math.max(-10, Math.min(10, x)),
      y: Math.max(-6, Math.min(6, y)),
    }
  }, [mousePosition.x, mousePosition.y, sceneSize.width, sceneSize.height])

  return (
    <div className="hero-visual">
      <div className="hero-visual-scale">
        <div
          className="hero-visual-stage"
          style={{ transform: `rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)` }}
          aria-hidden="true"
        >
        <div className="hero-visual-glow" />

        <div className="hero-orbit-system">
          <div className="hero-orbit-ring hero-orbit-ring--outer" />
          <div className="hero-orbit-ring hero-orbit-ring--inner" />
          {orbitNodes.map((i) => (
            <span key={i} className="hero-orbit-node" style={{ '--i': i }} />
          ))}
        </div>

        <div className="hero-logo-card">
          <div className="hero-logo-card-inner">
            <img src={dhioraLogoLight} alt="" draggable="false" className="hero-logo-img hero-logo-img--light" />
            <img src={dhioraLogoDark} alt="" draggable="false" className="hero-logo-img hero-logo-img--dark" />
          </div>
          <div className="hero-logo-card-shine" />
        </div>

        <div className="hero-logo-pedestal">
          <div className="hero-logo-pedestal-ring hero-logo-pedestal-ring--1" />
          <div className="hero-logo-pedestal-ring hero-logo-pedestal-ring--2" />
        </div>
        </div>
      </div>
    </div>
  )
}
