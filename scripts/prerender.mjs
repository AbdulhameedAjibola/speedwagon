import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const distDir = path.resolve(rootDir, 'dist')
const ssrDir = path.resolve(rootDir, 'dist-ssr')

const ROUTES = ['/', '/services', '/products', '/about', '/contact', '/404']

function getSiteUrl() {
  const raw = process.env.VITE_SITE_URL || 'https://speedwagonlabs.com'
  return raw.endsWith('/') ? raw.slice(0, -1) : raw
}

async function resolveSsrEntry() {
  const candidates = ['entry-server.js', 'entry-server.mjs']
  for (const file of candidates) {
    const fullPath = path.join(ssrDir, file)
    try {
      await fs.access(fullPath)
      return fullPath
    } catch {
      // Try next candidate
    }
  }
  throw new Error(`Could not locate SSR entry in ${ssrDir}`)
}

async function prerender() {
  const templatePath = path.join(distDir, 'index.html')
  const template = await fs.readFile(templatePath, 'utf-8')
  const ssrEntryPath = await resolveSsrEntry()
  const { render } = await import(pathToFileURL(ssrEntryPath).href)
  const siteUrl = getSiteUrl()

  for (const route of ROUTES) {
    const { html, head } = await render(route, siteUrl)
    const rendered = template
      .replace('<!--app-head-->', head)
      .replace(
        '<div id="app"><!--app-html--></div>',
        `<div id="app" data-prerendered-route="${route}">${html}</div>`,
      )

    let outFile
    if (route === '/') {
      outFile = path.join(distDir, 'index.html')
    } else if (route === '/404') {
      outFile = path.join(distDir, '404.html')
    } else {
      const routeDir = path.join(distDir, route.replace(/^\//, ''))
      await fs.mkdir(routeDir, { recursive: true })
      outFile = path.join(routeDir, 'index.html')
    }

    await fs.writeFile(outFile, rendered, 'utf-8')
    console.log(`Prerendered ${route} -> ${path.relative(rootDir, outFile)}`)
  }

  // Update robots.txt and sitemap.xml if a custom VITE_SITE_URL was supplied
  if (siteUrl !== 'https://speedwagonlabs.com') {
    const robotsPath = path.join(distDir, 'robots.txt')
    const sitemapPath = path.join(distDir, 'sitemap.xml')
    for (const filePath of [robotsPath, sitemapPath]) {
      try {
        const content = await fs.readFile(filePath, 'utf-8')
        await fs.writeFile(
          filePath,
          content.replaceAll('https://speedwagonlabs.com', siteUrl),
          'utf-8',
        )
      } catch {
        // Skip if not present
      }
    }
  }

  await fs.rm(ssrDir, { recursive: true, force: true })
  console.log('Removed temporary dist-ssr build output.')
}

prerender().catch((error) => {
  console.error('Prerender failed:', error)
  process.exit(1)
})
