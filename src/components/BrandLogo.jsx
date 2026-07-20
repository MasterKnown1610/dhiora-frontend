import dhioraLogoLight from '../assets/dhiora-light-logo.png'
import dhioraLogoDark from '../assets/dhiora-dark-logo.png'

export default function BrandLogo({ className = 'brand-logo', footer = false, alt = 'Dhiora' }) {
  if (footer) {
    return (
      <img
        src={dhioraLogoDark}
        alt={alt}
        className={`${className} brand-logo--footer`}
      />
    )
  }

  return (
    <>
      <img
        src={dhioraLogoLight}
        alt={alt}
        className={`${className} brand-logo--theme brand-logo--light-theme`}
      />
      <img
        src={dhioraLogoDark}
        alt={alt}
        className={`${className} brand-logo--theme brand-logo--dark-theme`}
      />
    </>
  )
}
