import { inject, toValue, watchEffect, type InjectionKey, type MaybeRefOrGetter } from 'vue'

export interface PageSeoOptions {
  title: string
  description: string
  path: string
  ogType?: 'website' | 'article'
  noindex?: boolean
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>
}

export interface SsrSeoCollector {
  seo: PageSeoOptions | null
}

export const SEO_COLLECTOR_KEY: InjectionKey<SsrSeoCollector> = Symbol('speedwagon-seo')

const SITE_NAME = 'Speedwagon Labs'
const DEFAULT_SITE_URL = 'https://speedwagonlabs.com'

function normalizeSiteUrl(rawUrl?: string): string {
  const value = (rawUrl || DEFAULT_SITE_URL).trim()
  return value.endsWith('/') ? value.slice(0, -1) : value
}

function normalizePath(path: string): string {
  if (!path || path === '/') return '/'
  const withLeading = path.startsWith('/') ? path : `/${path}`
  return withLeading.endsWith('/') ? withLeading.slice(0, -1) : withLeading
}

export function buildCanonicalUrl(path: string, siteUrl?: string): string {
  const origin = normalizeSiteUrl(siteUrl)
  const cleanPath = normalizePath(path)
  return cleanPath === '/' ? `${origin}/` : `${origin}${cleanPath}`
}

export function buildOgImageUrl(siteUrl?: string): string {
  const origin = normalizeSiteUrl(siteUrl)
  return `${origin}/og-image.jpg`
}

function escapeAttr(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

export function renderSeoHeadTags(options: PageSeoOptions, siteUrl?: string): string {
  const canonical = buildCanonicalUrl(options.path, siteUrl)
  const ogImage = buildOgImageUrl(siteUrl)
  const ogType = options.ogType || 'website'
  const robots = options.noindex ? 'noindex, nofollow' : 'index, follow'

  const lines: string[] = [
    `<title>${escapeHtml(options.title)}</title>`,
    `<meta name="description" content="${escapeAttr(options.description)}" />`,
    `<meta name="robots" content="${robots}" />`,
    `<link rel="canonical" href="${escapeAttr(canonical)}" />`,
    `<meta property="og:site_name" content="${escapeAttr(SITE_NAME)}" />`,
    `<meta property="og:type" content="${escapeAttr(ogType)}" />`,
    `<meta property="og:title" content="${escapeAttr(options.title)}" />`,
    `<meta property="og:description" content="${escapeAttr(options.description)}" />`,
    `<meta property="og:url" content="${escapeAttr(canonical)}" />`,
    `<meta property="og:image" content="${escapeAttr(ogImage)}" />`,
    `<meta property="og:image:alt" content="Speedwagon Labs: Software Development Agency" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeAttr(options.title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(options.description)}" />`,
    `<meta name="twitter:image" content="${escapeAttr(ogImage)}" />`,
  ]

  if (options.jsonLd) {
    const payload = JSON.stringify(options.jsonLd).replaceAll('</script>', '<\\/script>')
    lines.push(`<script id="speedwagon-jsonld" type="application/ld+json">${payload}</script>`)
  }

  return lines.join('\n    ')
}

function upsertMeta(attrName: 'name' | 'property', attrValue: string, content: string): void {
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attrName, attrValue)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertCanonical(href: string): void {
  let el = document.head.querySelector('link[rel="canonical"]')
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', 'canonical')
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

function upsertJsonLd(jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>): void {
  const existing = document.getElementById('speedwagon-jsonld')
  if (!jsonLd) {
    existing?.remove()
    return
  }
  const script = existing || document.createElement('script')
  script.id = 'speedwagon-jsonld'
  script.setAttribute('type', 'application/ld+json')
  script.textContent = JSON.stringify(jsonLd)
  if (!existing) {
    document.head.appendChild(script)
  }
}

export function usePageSeo(optionsInput: MaybeRefOrGetter<PageSeoOptions>): void {
  const ssrCollector = inject(SEO_COLLECTOR_KEY, null)

  if (ssrCollector) {
    ssrCollector.seo = toValue(optionsInput)
    return
  }

  if (typeof document === 'undefined') return

  watchEffect(() => {
    const options = toValue(optionsInput)
    const siteUrl = import.meta.env.VITE_SITE_URL || DEFAULT_SITE_URL
    const canonical = buildCanonicalUrl(options.path, siteUrl)
    const ogImage = buildOgImageUrl(siteUrl)

    document.title = options.title
    upsertMeta('name', 'description', options.description)
    upsertMeta('name', 'robots', options.noindex ? 'noindex, nofollow' : 'index, follow')
    upsertCanonical(canonical)

    upsertMeta('property', 'og:site_name', SITE_NAME)
    upsertMeta('property', 'og:type', options.ogType || 'website')
    upsertMeta('property', 'og:title', options.title)
    upsertMeta('property', 'og:description', options.description)
    upsertMeta('property', 'og:url', canonical)
    upsertMeta('property', 'og:image', ogImage)
    upsertMeta(
      'property',
      'og:image:alt',
      'Speedwagon Labs: Software Development Agency',
    )

    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', options.title)
    upsertMeta('name', 'twitter:description', options.description)
    upsertMeta('name', 'twitter:image', ogImage)

    upsertJsonLd(options.jsonLd)
  })
}
