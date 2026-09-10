import { createServer } from 'vite'
import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises'
const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' })
const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
try {
  const { renderPage, pages } = await server.ssrLoadModule('/src/prerender.jsx')
  const template = await readFile('dist/index.html', 'utf8')
  const assets = await readdir('dist/assets')
  for (const page of pages) {
    let markup = renderPage(page.path).replaceAll(/\/src\/assets\/([^"\s]+)/g, (_, raw) => {
      const name = decodeURIComponent(raw)
      const stem = name.slice(0, name.lastIndexOf('.'))
      const extension = name.slice(name.lastIndexOf('.'))
      const asset = assets.find(file => file.startsWith(stem + '-') && file.endsWith(extension))
      if (!asset) throw new Error('Missing prerender asset: ' + name)
      return '/assets/' + asset
    })
    let html = template.replace('<div id="root"></div>', () => '<div id="root">' + markup + '</div>')
    html = html.replace(/<title>.*?<\/title>/, '<title>' + escape(page.title) + '</title>')
    for (const key of ['description', 'og:description', 'twitter:description']) html = html.replace(new RegExp('(<meta (?:name|property)="' + key + '" content=")[^"]*'), '$1' + escape(page.description))
    for (const key of ['og:title', 'twitter:title']) html = html.replace(new RegExp('(<meta (?:name|property)="' + key + '" content=")[^"]*'), '$1' + escape(page.title))
    html = html.replace(/(<link rel="canonical" href=")[^"]*/, '$1https://www.dhiora.com' + page.path).replace(/(<meta property="og:url" content=")[^"]*/, '$1https://www.dhiora.com' + page.path)
    const directory = 'dist' + (page.path === '/' ? '' : page.path)
    await mkdir(directory, { recursive: true })
    await writeFile(directory + '/index.html', html)
  }
  await writeFile('dist/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + pages.map(page => '<url><loc>https://www.dhiora.com' + page.path + '</loc></url>').join('') + '</urlset>')
  console.log('Prerendered ' + pages.length + ' pages with readable HTML and route metadata.')
} finally { await server.close() }
