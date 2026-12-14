export interface NavLink {
  label: string
  to: string
  folio: string
}

export interface RouteMetaConfig {
  path: string
  title: string
  description: string
  noindex?: boolean
}

export type RouteMetaKey =
  | 'home'
  | 'services'
  | 'products'
  | 'about'
  | 'contact'
  | 'not-found'

export interface SiteConfig {
  name: string
  legalName: string
  wordmarkPrimary: string
  wordmarkSecondary: string
  descriptor: string
  tagline: string
  email: string
  establishedYear: string
  location: string
  responseWindow: string
  navLinks: readonly NavLink[]
  routeMeta: Record<RouteMetaKey, RouteMetaConfig>
}

export const SITE_CONFIG: SiteConfig = {
  name: 'Speedwagon Labs',
  legalName: 'Speedwagon Labs',
  wordmarkPrimary: 'SPEEDWAGON',
  wordmarkSecondary: 'LABS',
  descriptor: 'Software development agency',
  tagline: 'A software development agency building web apps, mobile apps, and APIs for startups and growing businesses.',
  email: 'speedwagonsupport@gmail.com',
  establishedYear: '2026',
  location: 'Remote-first · Local & global clients',
  responseWindow: 'Immediately to 2 business days',
  navLinks: [
    { label: 'Services', to: '/services', folio: '01' },
    { label: 'Products', to: '/products', folio: '02' },
    { label: 'About', to: '/about', folio: '03' },
    { label: 'Contact', to: '/contact', folio: '04' },
  ],
  routeMeta: {
    home: {
      path: '/',
      title: 'Speedwagon Labs | Software Development Agency',
      description:
        'Speedwagon Labs designs and builds custom software, web and mobile apps, APIs, and in-house SaaS products for startups and growing businesses.',
    },
    services: {
      path: '/services',
      title: 'Services | Speedwagon Labs',
      description:
        'Custom web and mobile apps, SaaS product builds, APIs and integrations, dedicated engineering support, and technical advisory from Speedwagon Labs.',
    },
    products: {
      path: '/products',
      title: 'Products | Speedwagon Labs',
      description:
        'Software we are building in-house at Speedwagon Labs: Levo for everyday local nutrition tracking, Property Management, and Expense Tracking.',
    },
    about: {
      path: '/about',
      title: 'About | Speedwagon Labs',
      description:
        'How Speedwagon Labs works: our engineering approach, four-step delivery process, and the founders, teams, and organizations we partner with.',
    },
    contact: {
      path: '/contact',
      title: 'Contact | Speedwagon Labs',
      description:
        'Tell us what you are building. Start a project brief for custom software, dedicated engineering, technical advisory, or product inquiries.',
    },
    'not-found': {
      path: '/404',
      title: 'Page Not Found | Speedwagon Labs',
      description:
        'This page does not exist on Speedwagon Labs. Return home to browse our services, products, or get in touch.',
      noindex: true,
    },
  },
}
