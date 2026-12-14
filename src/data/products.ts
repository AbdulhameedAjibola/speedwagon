/**
 * In-house software products built by Speedwagon Labs.
 *
 * Each entry renders on `/` and `/products`. Edit the copy here as products evolve.
 */

export type ProductSlug = 'levo' | 'property-management' | 'expense-tracking'

export interface ProductModuleSpec {
  name: string
  detail: string
}

export interface ProductSlot {
  slug: ProductSlug
  code: string
  name: string
  category: string
  tagline: string
  summary: string
  problemStatement: string
  targetUsers: string
  targetPlatforms: readonly string[]
  plannedModules: readonly ProductModuleSpec[]
  inquiryHref: string
}

export const PRODUCTS: readonly ProductSlot[] = [
  {
    slug: 'levo',
    code: '01',
    name: 'Levo',
    category: 'Nutrition & meal tracking',
    tagline:
      'A way for you to track your day to day nutrition, without giving up your loved local meals.',
    summary:
      'Most nutrition apps fall apart the moment you eat a home-cooked local dish. Levo is built around real regional foods and everyday portions, so keeping an eye on what you eat fits the way you already live.',
    problemStatement:
      'Popular calorie trackers are built around packaged groceries and barcode scans. Anyone eating local staples is left guessing the numbers or giving up altogether.',
    targetUsers:
      'People who want to understand their daily nutrition without dropping the food they grew up with.',
    targetPlatforms: ['Web app', 'iOS & Android', 'Works offline'],
    plannedModules: [
      {
        name: 'Local dish library',
        detail: 'Nutrition profiles for real local meals, soups, grains, and everyday home preparations.',
      },
      {
        name: 'Everyday portion logging',
        detail: 'Log meals with familiar servings like bowls, wraps, and plates. No kitchen scale needed.',
      },
      {
        name: 'Clear daily totals',
        detail: 'Calories, macros, and weekly consistency at a glance, without noisy charts.',
      },
      {
        name: 'Saved home recipes',
        detail: 'Save how your household cooks a meal once, then log repeat servings in a tap.',
      },
    ],
    inquiryHref: '/contact?engagement=saas-product&product=levo',
  },
  {
    slug: 'property-management',
    code: '02',
    name: 'Property Management',
    category: 'Real estate operations',
    tagline:
      'One workspace for units, leases, rent records, and maintenance, without the spreadsheet chaos.',
    summary:
      'For landlords and property managers who are tired of tracking rent in chat threads and lease renewals in scattered folders.',
    problemStatement:
      'Running several units across messaging apps, paper receipts, and disconnected spreadsheets makes it easy to miss renewals, overdue rent, or repair costs.',
    targetUsers:
      'Landlords, property managers, and estate teams looking after residential or commercial units.',
    targetPlatforms: ['Web dashboard', 'Tenant & manager portal', 'CSV & PDF statements'],
    plannedModules: [
      {
        name: 'Unit & lease directory',
        detail: 'Occupancy, lease dates, renewal reminders, and tenant records for every unit in one place.',
      },
      {
        name: 'Rent & balance tracking',
        detail: 'Rent schedules, partial payments, receipts, and overdue balances with a clear history.',
      },
      {
        name: 'Maintenance requests',
        detail: 'Follow repairs from report to resolution, assign technicians, and tie costs to each unit.',
      },
      {
        name: 'Monthly owner summaries',
        detail: 'Straightforward income, occupancy, and expense statements for each property.',
      },
    ],
    inquiryHref: '/contact?engagement=saas-product&product=property-management',
  },
  {
    slug: 'expense-tracking',
    code: '03',
    name: 'Expense Tracking Software',
    category: 'Personal & team finance',
    tagline:
      'Daily expense logging, bank statement analysis, and clear monthly summaries for individuals and small teams.',
    summary:
      'Record where money goes each day or upload bank statements for an automatic, comprehensive overview of your spending, category budgets, and clean exports.',
    problemStatement:
      'Small expenses go unrecorded, bank statements are hard to scan line by line, and month-end reconciliation turns into guesswork.',
    targetUsers:
      'Small businesses, project teams, and individuals who want a clear picture of their spending.',
    targetPlatforms: ['Web workspace', 'Mobile capture', 'CSV & summary exports'],
    plannedModules: [
      {
        name: 'Bank statement analysis',
        detail: 'Upload bank statements to categorize transactions automatically and see a comprehensive breakdown of where your money went.',
      },
      {
        name: 'Fast expense & receipt entry',
        detail: 'Log spend in seconds with amount, category, payment method, notes, and a receipt photo.',
      },
      {
        name: 'Monthly category budgets',
        detail: 'Set simple limits per category and see where you stand before the month gets away from you.',
      },
      {
        name: 'Clean exports',
        detail: 'Filter by date or category and export tidy CSV files or printable summaries.',
      },
    ],
    inquiryHref: '/contact?engagement=saas-product&product=expense-tracking',
  },
]
