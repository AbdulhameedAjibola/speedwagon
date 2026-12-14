export interface StudioPrinciple {
  index: string
  title: string
  summary: string
}

export interface DeliveryPhase {
  index: string
  title: string
  duration: string
  summary: string
  outputs: readonly string[]
}

export interface PartnerType {
  index: string
  title: string
  summary: string
}

export const STUDIO_PRINCIPLES: readonly StudioPrinciple[] = [
  {
    index: '01',
    title: 'Clarity before code',
    summary:
      'Before building a feature, we agree on what it needs to do, how the data fits together, and what finished looks like. Less guesswork means fewer expensive surprises.',
  },
  {
    index: '02',
    title: 'Built to be maintained',
    summary:
      'We choose readable code, strict typing, and proven tools over trends. Software should still be easy to understand and update two years after launch.',
  },
  {
    index: '03',
    title: 'We use what we build',
    summary:
      'Running our own products like Levo keeps us close to real users, real performance problems, and the details that make people come back.',
  },
  {
    index: '04',
    title: 'Straight talk',
    summary:
      'You work directly with the engineers writing your software. Expect regular demos, honest estimates, and clean repositories you fully own.',
  },
]

export const DELIVERY_PHASES: readonly DeliveryPhase[] = [
  {
    index: '01',
    title: 'Discovery & scope',
    duration: 'Week 1',
    summary:
      'We dig into the problem, map out user flows, flag integrations, and write a clear plan so everyone agrees before building starts.',
    outputs: ['Written project scope', 'Risks & dependencies', 'Milestone timeline'],
  },
  {
    index: '02',
    title: 'Architecture & design',
    duration: 'Weeks 1–2',
    summary:
      'We design the interface, data model, API contracts, and hosting setup so the foundation is solid before heavy engineering begins.',
    outputs: ['UI layouts & flows', 'Database & API design', 'Technical architecture'],
  },
  {
    index: '03',
    title: 'Build & test',
    duration: 'Weekly sprints',
    summary:
      'Working features land every week, backed by automated tests and staging links you can try on your own devices.',
    outputs: ['Weekly staging builds', 'Automated tests', 'Plain-English progress notes'],
  },
  {
    index: '04',
    title: 'Launch & support',
    duration: 'Release & beyond',
    summary:
      'We handle the production rollout, monitoring, and handover, then stay available for maintenance, support, or the next round of features.',
    outputs: ['Production release', 'Setup & handover docs', 'Optional ongoing support'],
  },
]

export const PARTNER_TYPES: readonly PartnerType[] = [
  {
    index: '01',
    title: 'Startups & founders',
    summary:
      'Founders turning an idea into a working first version, or steadying an early codebase so it can grow.',
  },
  {
    index: '02',
    title: 'Growing businesses',
    summary:
      'Teams outgrowing spreadsheets and manual processes who need dependable custom tools, portals, or integrations.',
  },
  {
    index: '03',
    title: 'Institutions & organizations',
    summary:
      'Organizations that need accessible, reliable web platforms with clear documentation and long-term support.',
  },
  {
    index: '04',
    title: 'Remote teams abroad',
    summary:
      'Engineering leads who need dependable remote developers that write clean code and communicate well across timezones.',
  },
]
