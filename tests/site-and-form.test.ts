import { describe, expect, it } from 'vitest'
import { ENGAGEMENT_MODELS, SERVICES } from '@/data/capabilities'
import { PRODUCTS } from '@/data/products'
import { SITE_CONFIG } from '@/data/site'
import {
  buildMailtoHref,
  DEFAULT_CONTACT_EMAIL,
  formatBriefText,
  validateContactForm,
  type ContactFormValues,
} from '@/lib/contactForm'

describe('Services data integrity', () => {
  it('defines all 5 core agency services with sequential indices 01..05', () => {
    expect(SERVICES).toHaveLength(5)

    const expectedIndices = ['01', '02', '03', '04', '05']
    expect(SERVICES.map((s) => s.index)).toEqual(expectedIndices)

    const ids = new Set(SERVICES.map((s) => s.id))
    expect(ids.size).toBe(5)

    for (const item of SERVICES) {
      expect(item.title.trim().length).toBeGreaterThan(5)
      expect(item.summary.trim().length).toBeGreaterThan(20)
      expect(item.deliverables.length).toBeGreaterThanOrEqual(3)
      expect(item.technicalDomains.length).toBeGreaterThanOrEqual(3)
    }
  })

  it('defines structured engagement models', () => {
    expect(ENGAGEMENT_MODELS.length).toBeGreaterThanOrEqual(4)
  })
})

describe('In-house SaaS product slots', () => {
  it('defines exactly 3 product slots with expected slugs and codes', () => {
    expect(PRODUCTS).toHaveLength(3)
    expect(PRODUCTS.map((p) => p.slug)).toEqual([
      'levo',
      'property-management',
      'expense-tracking',
    ])
    expect(PRODUCTS.map((p) => p.code)).toEqual(['01', '02', '03'])
  })

  it('preserves the confirmed Levo nutrition tagline and scope', () => {
    const levo = PRODUCTS.find((p) => p.slug === 'levo')
    expect(levo).toBeDefined()
    expect(levo?.name).toBe('Levo')
    expect(levo?.tagline).toBe(
      'A way for you to track your day to day nutrition, without giving up your loved local meals.',
    )
    expect(levo?.plannedModules.length).toBeGreaterThanOrEqual(3)
  })

  it('provides complete structured specs for Property Management and Expense Tracking', () => {
    const property = PRODUCTS.find((p) => p.slug === 'property-management')
    const expense = PRODUCTS.find((p) => p.slug === 'expense-tracking')

    expect(property).toBeDefined()
    expect(property?.name).toBe('Property Management')
    expect(property?.plannedModules.length).toBeGreaterThanOrEqual(3)

    expect(expense).toBeDefined()
    expect(expense?.name).toBe('Expense Tracking Software')
    expect(expense?.plannedModules.length).toBeGreaterThanOrEqual(3)
  })
})

describe('Site configuration and SEO metadata', () => {
  it('wires the confirmed contact email and unique per-route metadata', () => {
    expect(SITE_CONFIG.email).toBe('speedwagonsupport@gmail.com')

    const entries = Object.values(SITE_CONFIG.routeMeta)
    expect(entries).toHaveLength(6)

    const titles = new Set(entries.map((entry) => entry.title))
    const descriptions = new Set(entries.map((entry) => entry.description))
    expect(titles.size).toBe(6)
    expect(descriptions.size).toBe(6)
    expect(SITE_CONFIG.routeMeta['not-found'].noindex).toBe(true)
  })
})

describe('Contact form validation and brief formatting', () => {
  const emptyValues: ContactFormValues = {
    name: '',
    email: '',
    organization: '',
    engagement: '',
    timeline: '',
    brief: '',
  }

  const validValues: ContactFormValues = {
    name: 'Tunde Adeyemi',
    email: 'tunde@kestrelops.ng',
    organization: 'Kestrel Operations',
    engagement: 'custom-software',
    timeline: 'Near term (1–2 months)',
    productInterest: 'levo',
    brief: 'We need a web operations portal and REST API integration for our regional logistics team.',
  }

  it('rejects empty payloads with clear field-level errors', () => {
    const result = validateContactForm(emptyValues)
    expect(result.valid).toBe(false)
    expect(result.errors.name).toBeTruthy()
    expect(result.errors.email).toBeTruthy()
    expect(result.errors.engagement).toBeTruthy()
    expect(result.errors.brief).toBeTruthy()
  })

  it('rejects malformed email addresses and short briefs', () => {
    const result = validateContactForm({
      ...validValues,
      email: 'not-an-email',
      brief: 'Too short',
    })
    expect(result.valid).toBe(false)
    expect(result.errors.email).toContain('valid email')
    expect(result.errors.brief).toContain('20 characters')
    expect(result.errors.name).toBeUndefined()
    expect(result.errors.engagement).toBeUndefined()
  })

  it('accepts a valid project brief payload cleanly', () => {
    const result = validateContactForm(validValues)
    expect(result.valid).toBe(true)
    expect(result.errors).toEqual({})
  })

  it('formats a readable plain-text project brief with fallbacks for optional fields', () => {
    const formattedValid = formatBriefText(validValues)
    expect(formattedValid).toContain('SPEEDWAGON LABS')
    expect(formattedValid).toContain('Name: Tunde Adeyemi')
    expect(formattedValid).toContain('Email: tunde@kestrelops.ng')
    expect(formattedValid).toContain('Organization: Kestrel Operations')
    expect(formattedValid).toContain('Topic: Custom software & apps')
    expect(formattedValid).toContain('Product: levo')
    expect(formattedValid).toContain(validValues.brief)

    const formattedEmpty = formatBriefText(emptyValues)
    expect(formattedEmpty).toContain('Name: Not provided')
    expect(formattedEmpty).toContain('Organization: Independent / Not specified')
    expect(formattedEmpty).toContain('Topic: General inquiry')
  })

  it('builds a properly encoded mailto: href targeting the default contact email', () => {
    const href = buildMailtoHref(validValues)
    expect(href.startsWith(`mailto:${DEFAULT_CONTACT_EMAIL}?subject=`)).toBe(true)
    expect(href).toContain('&body=')

    const url = new URL(href)
    expect(url.pathname).toBe('speedwagonsupport@gmail.com')
    expect(url.searchParams.get('subject')).toContain('Custom software & apps')
    expect(url.searchParams.get('subject')).toContain('Kestrel Operations')
    expect(url.searchParams.get('body')).toContain('Tunde Adeyemi')
  })
})
