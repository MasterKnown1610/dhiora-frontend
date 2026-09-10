import { renderToString } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { SiteRoutes } from './App'
import { editorialPages, aiMetadata } from './data/editorial'
import { serviceItems } from './data/services'
export function renderPage(pathname) {
  return renderToString(<MemoryRouter initialEntries={[pathname]}><SiteRoutes /></MemoryRouter>)
}
export const pages = [aiMetadata, ...editorialPages.map(page => ({ path: page.path, title: page.seoTitle, description: page.description })), { path: '/', title: 'Software & Product Development Company in Hyderabad | Dhiora', description: 'Software and product development for Hyderabad businesses. Dhiora builds SaaS, websites, mobile apps, AI chatbots, and MVPs, with digital marketing support.' }, { path: '/careers', title: 'Careers at Dhiora | Build Meaningful Software', description: 'Explore career opportunities at Dhiora and help build software, digital products, and AI experiences.' }, ...serviceItems.map(service => ({ path: '/services/' + service.slug, title: service.title + ' in Hyderabad | Dhiora', description: service.description }))]
