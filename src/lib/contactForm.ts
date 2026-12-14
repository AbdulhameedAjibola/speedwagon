export type EngagementOptionValue =
  | 'custom-software'
  | 'saas-product'
  | 'api-integration'
  | 'dedicated-team'
  | 'advisory'
  | 'partnership'

export interface EngagementOption {
  value: EngagementOptionValue
  label: string
  description: string
}

export interface ContactFormValues {
  name: string
  email: string
  organization: string
  engagement: EngagementOptionValue | ''
  timeline: string
  productInterest?: string
  brief: string
}

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>

export interface ContactValidationResult {
  valid: boolean
  errors: ContactFormErrors
}

export const DEFAULT_CONTACT_EMAIL = 'speedwagonsupport@gmail.com'

export const ENGAGEMENT_OPTIONS: readonly EngagementOption[] = [
  {
    value: 'custom-software',
    label: 'Custom software & apps',
    description: 'Web apps, mobile apps, or internal tools built around your workflow.',
  },
  {
    value: 'saas-product',
    label: 'Product inquiry (Levo, Property, Expense)',
    description: 'Early access, feedback, or partnership around one of our in-house products.',
  },
  {
    value: 'api-integration',
    label: 'APIs, databases & integrations',
    description: 'Backend systems, payment or third-party integrations, and data migrations.',
  },
  {
    value: 'dedicated-team',
    label: 'Dedicated engineering & support',
    description: 'Ongoing remote engineering capacity or post-launch maintenance.',
  },
  {
    value: 'advisory',
    label: 'Technical advisory & audit',
    description: 'Architecture review, performance troubleshooting, or pre-build planning.',
  },
  {
    value: 'partnership',
    label: 'Partnership & co-building',
    description: 'Long-term collaboration with startups, companies, or institutions.',
  },
]

export const TIMELINE_OPTIONS: readonly string[] = [
  'Immediate (within 2 weeks)',
  'Near term (1–2 months)',
  'Next quarter (3+ months)',
  'Flexible / exploratory',
]

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function isEngagementOption(value: string): value is EngagementOptionValue {
  return ENGAGEMENT_OPTIONS.some((option) => option.value === value)
}

export function getEngagementLabel(value: EngagementOptionValue | ''): string {
  const match = ENGAGEMENT_OPTIONS.find((option) => option.value === value)
  return match ? match.label : 'General inquiry'
}

export function validateContactForm(values: ContactFormValues): ContactValidationResult {
  const errors: ContactFormErrors = {}

  const trimmedName = values.name.trim()
  if (trimmedName.length < 2) {
    errors.name = 'Enter your full name (at least 2 characters).'
  }

  const trimmedEmail = values.email.trim()
  if (!trimmedEmail) {
    errors.email = 'Enter a work or personal email address so we can reply.'
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Enter a valid email address (for example, name@company.com).'
  }

  if (!values.engagement || !isEngagementOption(values.engagement)) {
    errors.engagement = 'Select the type of project or inquiry.'
  }

  const trimmedBrief = values.brief.trim()
  if (trimmedBrief.length < 20) {
    errors.brief = 'Tell us a bit about your project in at least 20 characters.'
  } else if (trimmedBrief.length > 4000) {
    errors.brief = 'Keep the initial note under 4,000 characters; we can review docs after reply.'
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  }
}

export function formatBriefText(values: ContactFormValues): string {
  const lines: string[] = [
    'SPEEDWAGON LABS: PROJECT INQUIRY',
    '----------------------------------',
    `Name: ${values.name.trim() || 'Not provided'}`,
    `Email: ${values.email.trim() || 'Not provided'}`,
    `Organization: ${values.organization.trim() || 'Independent / Not specified'}`,
    `Topic: ${getEngagementLabel(values.engagement)}`,
    `Target timeline: ${values.timeline.trim() || 'Not specified'}`,
  ]

  if (values.productInterest && values.productInterest.trim().length > 0) {
    lines.push(`Product: ${values.productInterest.trim()}`)
  }

  lines.push('', 'Details:', values.brief.trim())

  return lines.join('\n')
}

export function buildMailtoHref(
  values: ContactFormValues,
  recipient: string = DEFAULT_CONTACT_EMAIL,
): string {
  const engagementLabel = getEngagementLabel(values.engagement)
  const senderLabel = values.organization.trim() || values.name.trim() || 'New inquiry'
  const subject = `[Speedwagon Labs] ${engagementLabel} (${senderLabel})`
  const body = formatBriefText(values)

  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
