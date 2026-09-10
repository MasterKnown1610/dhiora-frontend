import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { editorialPages, aiMetadata } from '../data/editorial'
import { getServiceBySlug } from '../data/services'

const description = 'Software and product development for Hyderabad businesses. Dhiora builds SaaS, websites, mobile apps, AI chatbots, and MVPs, with digital marketing support.'
export default function Seo() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const service = pathname.startsWith('/services/') ? getServiceBySlug(pathname.split('/')[2]) : null
    const titles = { '/': 'Software & Product Development Company in Hyderabad | Dhiora', '/careers': 'Careers at Dhiora | Build Meaningful Software', '/apply': 'Apply to Dhiora | Careers' }
    const editorial = pathname === aiMetadata.path ? aiMetadata : editorialPages.find(page => page.path === pathname)
    const title = editorial ? editorial.seoTitle || editorial.title : service ? `${service.title} in Hyderabad | Dhiora` : titles[pathname] || 'Page Not Found | Dhiora'
    const desc = editorial?.description || service?.description || (pathname === '/careers' ? 'Explore career opportunities at Dhiora and help build software, digital products, and AI experiences.' : pathname === '/apply' ? 'Apply for an opportunity with the Dhiora team.' : description)
    document.title = title
    const meta = (key, value, property = false) => {
      const attr = property ? 'property' : 'name'
      let el = document.head.querySelector(`meta[${attr}="${key}"]`)
      if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el) }
      el.content = value
    }
    meta('description', desc)
    meta('og:title', title, true); meta('og:description', desc, true)
    meta('og:url', `https://www.dhiora.com${pathname}`, true)
    meta('twitter:title', title); meta('twitter:description', desc)
    meta('robots', pathname === '/apply' || (!titles[pathname] && !service && !editorial) ? 'noindex, follow' : 'index, follow')
    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.appendChild(canonical) }
    canonical.href = `https://www.dhiora.com${pathname}`
  }, [pathname])
  useEffect(() => {
    if (!hash) { window.scrollTo(0, 0); return }
    const id = window.requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView({ block: 'start' }))
    return () => window.cancelAnimationFrame(id)
  }, [pathname, hash])
  return null
}
