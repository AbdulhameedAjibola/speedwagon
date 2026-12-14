export type ServiceCategory = 'Product Engineering' | 'Systems' | 'Advisory & Teams'

export interface ServiceItem {
  id: string
  index: string
  title: string
  shortTitle: string
  summary: string
  deliverables: readonly string[]
  technicalDomains: readonly string[]
  category: ServiceCategory
}

export interface EngagementModel {
  id: string
  index: string
  title: string
  cadence: string
  summary: string
  bestFor: string
  includes: readonly string[]
}

export const SERVICES: readonly ServiceItem[] = [
  {
    id: 'custom-software',
    index: '01',
    title: 'Custom software & applications',
    shortTitle: 'Custom software',
    summary:
      'Web apps, mobile apps, and internal tools shaped around how your team actually works. We build them, launch them, and keep improving them after release.',
    deliverables: [
      'Production web, desktop, and mobile applications',
      'Clear system architecture and a well-structured database',
      'Automated tests and a dependable release process',
      'Post-launch fixes, maintenance, and new features',
    ],
    technicalDomains: ['TypeScript', 'Vue & React', 'Node.js & Go', 'Mobile apps', 'PostgreSQL'],
    category: 'Product Engineering',
  },
  {
    id: 'saas-products',
    index: '02',
    title: 'SaaS & digital product builds',
    shortTitle: 'SaaS products',
    summary:
      'Have a product idea? We take it from first prototype to a working SaaS platform with accounts, billing, and the reliability paying customers expect.',
    deliverables: [
      'Multi-tenant architecture with role-based permissions',
      'Subscription billing, onboarding, and account management',
      'Responsive interfaces that feel quick on any device',
      'Usage analytics, monitoring, and a steady release rhythm',
    ],
    technicalDomains: ['Multi-tenant SaaS', 'Auth & roles', 'Billing', 'Web & mobile'],
    category: 'Product Engineering',
  },
  {
    id: 'apis-integrations',
    index: '03',
    title: 'APIs, databases & integrations',
    shortTitle: 'APIs & integrations',
    summary:
      'We build dependable APIs, speed up slow databases, and connect payment gateways, CRMs, and third-party tools so your data moves where it needs to.',
    deliverables: [
      'Versioned REST and GraphQL APIs with clear documentation',
      'Payment, identity, CRM, and webhook integrations',
      'Schema cleanups, indexing, and query optimization',
      'Safe migrations from legacy systems and spreadsheets',
    ],
    technicalDomains: ['REST & GraphQL', 'OpenAPI', 'Webhooks', 'Database tuning', 'Migrations'],
    category: 'Systems',
  },
  {
    id: 'dedicated-engineering',
    index: '04',
    title: 'Dedicated engineering & ongoing support',
    shortTitle: 'Dedicated engineering',
    summary:
      'Experienced engineers who join your workflow, locally or remotely, to ship roadmap features and keep production healthy week after week.',
    deliverables: [
      'Engineers working directly in your repos and issue tracker',
      'Async-friendly delivery with weekly progress updates',
      'Ongoing maintenance, security patches, and incident response',
      'Thoughtful code reviews and clean handover notes',
    ],
    technicalDomains: ['Remote delivery', 'Maintenance', 'Incident response', 'Code reviews'],
    category: 'Advisory & Teams',
  },
  {
    id: 'technical-advisory',
    index: '05',
    title: 'Technical advisory & partnerships',
    shortTitle: 'Advisory & partnerships',
    summary:
      'An honest technical opinion before you commit budget. We review architecture, plan builds with you, and co-build products with startups, companies, and institutions.',
    deliverables: [
      'Codebase, architecture, and infrastructure reviews',
      'Realistic technical roadmaps and build-or-buy advice',
      'Quick prototypes to test risky ideas early',
      'Long-term partnerships on shared product ventures',
    ],
    technicalDomains: ['Architecture reviews', 'Prototyping', 'Roadmaps', 'Co-building'],
    category: 'Advisory & Teams',
  },
]

export const ENGAGEMENT_MODELS: readonly EngagementModel[] = [
  {
    id: 'fixed-scope',
    index: '01',
    title: 'Project-based build',
    cadence: 'Milestones · 4 to 16 weeks',
    summary:
      'For when you know what you want to ship. We agree on scope and milestones upfront, then build and hand over a clean, tested codebase.',
    bestFor: 'New web or mobile apps, first SaaS launches, and focused rebuilds.',
    includes: [
      'A written scope before any code is written',
      'Weekly staging links so you can test real progress',
      'Full ownership of the source code and documentation',
    ],
  },
  {
    id: 'dedicated-team',
    index: '02',
    title: 'Ongoing engineering partner',
    cadence: 'Monthly retainer',
    summary:
      'Consistent engineering capacity inside your team to keep shipping features, clear technical debt, and support your users.',
    bestFor: 'Growing startups and remote teams that need to move faster.',
    includes: [
      'Day-to-day collaboration in Slack, GitHub, and your sprint board',
      'Predictable monthly capacity without hiring overhead',
      'Architecture input alongside everyday delivery',
    ],
  },
  {
    id: 'technical-advisory',
    index: '03',
    title: 'Advisory & technical audit',
    cadence: 'Short sprint · 1 to 3 weeks',
    summary:
      'A close look at your codebase, database, or architecture, followed by a concrete plan before you invest in a major build.',
    bestFor: 'Teams facing slow systems, tricky integrations, or growing pains.',
    includes: [
      'A plain-English report on architecture, speed, and security',
      'A prioritized list of fixes with realistic estimates',
      'Working sessions with your developers',
    ],
  },
  {
    id: 'sla-maintenance',
    index: '04',
    title: 'Maintenance & support',
    cadence: 'Quarterly or annual',
    summary:
      'Steady care after launch: security patches, dependency updates, uptime checks, and small improvements so your software stays current.',
    bestFor: 'Live products that need someone reliable looking after them.',
    includes: [
      'Agreed response times for production issues',
      'Regular security and framework updates',
      'A monthly health and performance summary',
    ],
  },
]
