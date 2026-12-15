<script setup lang="ts">
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-vue-next'
import { computed, nextTick, reactive, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import PageMasthead from '@/components/PageMasthead.vue'
import { usePageSeo } from '@/composables/usePageSeo'
import { PRODUCTS } from '@/data/products'
import { SITE_CONFIG } from '@/data/site'
import {
  buildMailtoHref,
  ENGAGEMENT_OPTIONS,
  formatBriefText,
  isEngagementOption,
  TIMELINE_OPTIONS,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
  type EngagementOptionValue,
} from '@/lib/contactForm'

type SubmissionStatus = 'idle' | 'submitting' | 'success' | 'error'
type DeliveryMode = 'webhook' | 'mailto'

const meta = SITE_CONFIG.routeMeta.contact

usePageSeo({
  title: meta.title,
  description: meta.description,
  path: meta.path,
  jsonLd: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ContactPage',
        name: meta.title,
        description: meta.description,
        url: meta.path,
        mainEntity: {
          '@type': 'Organization',
          name: SITE_CONFIG.legalName,
          email: SITE_CONFIG.email,
          contactPoint: {
            '@type': 'ContactPoint',
            email: SITE_CONFIG.email,
            contactType: 'project inquiries',
          },
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: '/' },
          { '@type': 'ListItem', position: 2, name: 'Contact', item: '/contact' },
        ],
      },
    ],
  },
})

const nextSteps = [
  {
    index: '01',
    title: 'Direct engineering review',
    detail: 'Your note is read directly by an engineer, never routed through a generic sales queue.',
  },
  {
    index: '02',
    title: 'Fast response',
    detail: 'We reply immediately to within 2 business days with clarifying questions or a proposed call.',
  },
  {
    index: '03',
    title: 'Clear scope & next steps',
    detail: 'You get a practical outline covering architecture, milestones, and how we can work together.',
  },
] as const

const route = useRoute()
const contactEndpoint = (import.meta.env.VITE_CONTACT_ENDPOINT || '').trim()
const hasWebhookEndpoint = contactEndpoint.length > 0

function resolveProductParam(raw: unknown): string {
  if (typeof raw !== 'string' || !raw.trim()) return ''
  const matched = PRODUCTS.find((p) => p.slug === raw.trim())
  return matched ? matched.name : raw.trim()
}

function resolveEngagementParam(raw: unknown): EngagementOptionValue | '' {
  if (typeof raw === 'string' && isEngagementOption(raw)) {
    return raw
  }
  return ''
}

const form = reactive<ContactFormValues>({
  name: '',
  email: '',
  organization: '',
  engagement: resolveEngagementParam(route.query.engagement),
  timeline: TIMELINE_OPTIONS[1] ?? '',
  productInterest: resolveProductParam(route.query.product),
  brief: '',
})

watch(
  () => [route.query.engagement, route.query.product] as const,
  ([engagementParam, productParam]) => {
    const resolvedEngagement = resolveEngagementParam(engagementParam)
    if (resolvedEngagement) {
      form.engagement = resolvedEngagement
    }
    const resolvedProduct = resolveProductParam(productParam)
    if (resolvedProduct) {
      form.productInterest = resolvedProduct
    }
  },
)

const errors = ref<ContactFormErrors>({})
const submitAttempted = ref(false)
const status = ref<SubmissionStatus>('idle')
const deliveryMode = ref<DeliveryMode>(hasWebhookEndpoint ? 'webhook' : 'mailto')
const errorMessage = ref('')
const submittedSnapshot = ref<ContactFormValues | null>(null)
const copiedBrief = ref(false)
const copiedEmail = ref(false)

const nameInputRef = ref<HTMLInputElement | null>(null)
const emailInputRef = ref<HTMLInputElement | null>(null)
const engagementSelectRef = ref<HTMLSelectElement | null>(null)
const briefTextareaRef = ref<HTMLTextAreaElement | null>(null)

const showProductField = computed(
  () => form.engagement === 'saas-product' || Boolean(form.productInterest?.trim()),
)

const briefCharCount = computed(() => form.brief.length)

const activeSnapshot = computed<ContactFormValues>(() => submittedSnapshot.value ?? { ...form })

const mailtoHref = computed(() => buildMailtoHref(activeSnapshot.value, SITE_CONFIG.email))

function runValidation(): boolean {
  const result = validateContactForm(form)
  errors.value = result.errors
  return result.valid
}

function handleFieldBlur(): void {
  if (submitAttempted.value) {
    runValidation()
  }
}

async function focusFirstInvalidField(currentErrors: ContactFormErrors): Promise<void> {
  await nextTick()
  if (currentErrors.name) {
    nameInputRef.value?.focus()
  } else if (currentErrors.email) {
    emailInputRef.value?.focus()
  } else if (currentErrors.engagement) {
    engagementSelectRef.value?.focus()
  } else if (currentErrors.brief) {
    briefTextareaRef.value?.focus()
  }
}

async function copyText(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      return false
    }
  }
  return false
}

async function handleCopyEmail(): Promise<void> {
  const ok = await copyText(SITE_CONFIG.email)
  if (ok) {
    copiedEmail.value = true
    window.setTimeout(() => {
      copiedEmail.value = false
    }, 2400)
  }
}

async function handleCopyBrief(): Promise<void> {
  const text = formatBriefText(activeSnapshot.value)
  const ok = await copyText(text)
  if (ok) {
    copiedBrief.value = true
    window.setTimeout(() => {
      copiedBrief.value = false
    }, 2400)
  }
}

async function handleSubmit(): Promise<void> {
  submitAttempted.value = true
  errorMessage.value = ''

  const valid = runValidation()
  if (!valid) {
    await focusFirstInvalidField(errors.value)
    return
  }

  const snapshot: ContactFormValues = {
    name: form.name.trim(),
    email: form.email.trim(),
    organization: form.organization.trim(),
    engagement: form.engagement,
    timeline: form.timeline,
    productInterest: form.productInterest?.trim() || '',
    brief: form.brief.trim(),
  }

  if (!hasWebhookEndpoint) {
    deliveryMode.value = 'mailto'
    submittedSnapshot.value = snapshot
    status.value = 'success'
    if (typeof window !== 'undefined') {
      window.location.href = buildMailtoHref(snapshot, SITE_CONFIG.email)
    }
    return
  }

  deliveryMode.value = 'webhook'
  status.value = 'submitting'

  try {
    const response = await fetch(contactEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        ...snapshot,
        formattedBrief: formatBriefText(snapshot),
      }),
    })

    if (!response.ok) {
      throw new Error(`Request returned status ${response.status}`)
    }

    submittedSnapshot.value = snapshot
    status.value = 'success'
  } catch {
    status.value = 'error'
    errorMessage.value =
      'We could not deliver your brief to the submission endpoint right now. Your inputs are still here: you can retry, open a pre-filled email draft, or copy the formatted brief.'
  }
}

function resetForm(): void {
  form.name = ''
  form.email = ''
  form.organization = ''
  form.engagement = ''
  form.timeline = TIMELINE_OPTIONS[1] ?? ''
  form.productInterest = ''
  form.brief = ''
  errors.value = {}
  submitAttempted.value = false
  status.value = 'idle'
  errorMessage.value = ''
  submittedSnapshot.value = null
  copiedBrief.value = false
}
</script>

<template>
  <div class="contact-page">
    <div class="swiss-container">
      <PageMasthead
        folio="04 / CONTACT"
        title="Tell us what you are building"
        accent-word="building"
        lead="Share your idea, project scope, or product question below. Every message goes directly to our engineering team."
      />

      <div class="swiss-grid contact-spread">
        <!-- Left 4 columns: Direct channel & response details -->
        <aside class="contact-rail" aria-label="Direct contact information">
          <section class="rail-block hairline-b">
            <h2 class="folio-label rail-block__heading">Direct email</h2>
            <a :href="`mailto:${SITE_CONFIG.email}`" class="direct-email-link">
              <Mail :size="16" :stroke-width="1.75" aria-hidden="true" />
              <span>{{ SITE_CONFIG.email }}</span>
            </a>
            <div class="rail-block__meta-row">
              <button type="button" class="text-action-btn" @click="handleCopyEmail">
                <Check v-if="copiedEmail" :size="14" :stroke-width="2" aria-hidden="true" />
                <Copy v-else :size="14" :stroke-width="1.75" aria-hidden="true" />
                <span>{{ copiedEmail ? 'Email address copied' : 'Copy email address' }}</span>
              </button>
              <span class="sr-only" aria-live="polite">
                {{ copiedEmail ? 'Email address copied to clipboard.' : '' }}
              </span>
            </div>
          </section>

          <section class="rail-block">
            <h2 class="folio-label rail-block__heading">Availability</h2>
            <p class="rail-note">
              We work remotely with founders, companies, and institutions locally and abroad. Expect
              a reply immediately to within 2 business days.
            </p>
          </section>
        </aside>

        <!-- Right 8 columns: Project Brief Form -->
        <section v-reveal class="contact-form-col" aria-labelledby="brief-form-heading">
          <div class="form-plate hairline-box">
            <div class="form-plate__header hairline-b">
              <div>
                <h2 id="brief-form-heading" class="form-plate__title">Project brief</h2>
                <p class="form-plate__subtitle">
                  Fields marked with an asterisk (*) are required.
                </p>
              </div>
            </div>

            <!-- Success state -->
            <div v-if="status === 'success'" class="status-panel status-panel--success" role="status">
              <p class="folio-label status-panel__eyebrow">
                {{ deliveryMode === 'webhook' ? 'Brief received' : 'Email draft prepared' }}
              </p>
              <h3 class="status-panel__title">
                {{
                  deliveryMode === 'webhook'
                    ? 'Your project brief has been sent.'
                    : 'Your project brief is ready to send.'
                }}
              </h3>
              <p class="status-panel__body">
                <template v-if="deliveryMode === 'webhook'">
                  We have recorded your inquiry for {{ activeSnapshot.name }} and will reply to
                  <strong>{{ activeSnapshot.email }}</strong> immediately to within 2 business days.
                </template>
                <template v-else>
                  Your default email application should open with a pre-filled draft addressed to
                  <strong>{{ SITE_CONFIG.email }}</strong
                  >. If it did not open automatically, use the link or copy the formatted brief
                  below.
                </template>
              </p>

              <pre class="brief-preview">{{ formatBriefText(activeSnapshot) }}</pre>

              <div class="status-panel__actions">
                <a
                  v-if="deliveryMode === 'mailto'"
                  :href="mailtoHref"
                  class="editorial-btn editorial-btn--primary"
                >
                  <span>Open email draft</span>
                  <ArrowUpRight :size="16" :stroke-width="1.75" aria-hidden="true" />
                </a>
                <button type="button" class="editorial-btn editorial-btn--secondary" @click="handleCopyBrief">
                  <Check v-if="copiedBrief" :size="16" :stroke-width="2" aria-hidden="true" />
                  <Copy v-else :size="16" :stroke-width="1.75" aria-hidden="true" />
                  <span>{{ copiedBrief ? 'Brief copied' : 'Copy project brief' }}</span>
                </button>
                <button type="button" class="text-action-btn" @click="resetForm">
                  Send another brief
                </button>
              </div>
            </div>

            <!-- Active Form (idle, submitting, error) -->
            <form v-else class="brief-form" novalidate @submit.prevent="handleSubmit">
              <!-- Error recovery banner -->
              <div
                v-if="status === 'error'"
                class="status-panel status-panel--error"
                role="alert"
              >
                <p class="status-panel__title">Submission failed</p>
                <p class="status-panel__body">{{ errorMessage }}</p>
                <div class="status-panel__actions">
                  <a :href="mailtoHref" class="editorial-btn editorial-btn--secondary">
                    <span>Open in email client</span>
                    <ArrowUpRight :size="15" :stroke-width="1.75" aria-hidden="true" />
                  </a>
                  <button type="button" class="editorial-btn editorial-btn--secondary" @click="handleCopyBrief">
                    <Check v-if="copiedBrief" :size="15" :stroke-width="2" aria-hidden="true" />
                    <Copy v-else :size="15" :stroke-width="1.75" aria-hidden="true" />
                    <span>{{ copiedBrief ? 'Brief copied' : 'Copy project brief' }}</span>
                  </button>
                </div>
              </div>

              <!-- Validation summary -->
              <div
                v-if="submitAttempted && Object.keys(errors).length > 0"
                class="status-panel status-panel--error"
                role="alert"
              >
                <p class="status-panel__title">Check the highlighted fields before continuing.</p>
                <p class="status-panel__body">
                  {{ Object.keys(errors).length }}
                  {{ Object.keys(errors).length === 1 ? 'field needs' : 'fields need' }} attention.
                </p>
              </div>

              <div class="form-grid">
                <!-- Name -->
                <div class="form-field">
                  <label for="contact-name" class="form-label">Full name *</label>
                  <input
                    id="contact-name"
                    ref="nameInputRef"
                    v-model="form.name"
                    type="text"
                    name="name"
                    autocomplete="name"
                    required
                    placeholder="Adaeze Okafor"
                    class="form-control"
                    :class="{ 'form-control--error': Boolean(errors.name) }"
                    :aria-invalid="Boolean(errors.name)"
                    :aria-describedby="errors.name ? 'contact-name-error' : undefined"
                    @blur="handleFieldBlur"
                  />
                  <p v-if="errors.name" id="contact-name-error" class="form-error">
                    {{ errors.name }}
                  </p>
                </div>

                <!-- Email -->
                <div class="form-field">
                  <label for="contact-email" class="form-label">Email address *</label>
                  <input
                    id="contact-email"
                    ref="emailInputRef"
                    v-model="form.email"
                    type="email"
                    name="email"
                    autocomplete="email"
                    required
                    placeholder="adaeze@northgate.org"
                    class="form-control"
                    :class="{ 'form-control--error': Boolean(errors.email) }"
                    :aria-invalid="Boolean(errors.email)"
                    :aria-describedby="errors.email ? 'contact-email-error' : undefined"
                    @blur="handleFieldBlur"
                  />
                  <p v-if="errors.email" id="contact-email-error" class="form-error">
                    {{ errors.email }}
                  </p>
                </div>

                <!-- Organization -->
                <div class="form-field">
                  <label for="contact-organization" class="form-label">
                    Organization <span class="form-label__optional">(optional)</span>
                  </label>
                  <input
                    id="contact-organization"
                    v-model="form.organization"
                    type="text"
                    name="organization"
                    autocomplete="organization"
                    placeholder="Company, startup, or institution"
                    class="form-control"
                  />
                </div>

                <!-- Timeline -->
                <div class="form-field">
                  <label for="contact-timeline" class="form-label">Target timeline</label>
                  <select
                    id="contact-timeline"
                    v-model="form.timeline"
                    name="timeline"
                    class="form-control"
                  >
                    <option v-for="option in TIMELINE_OPTIONS" :key="option" :value="option">
                      {{ option }}
                    </option>
                  </select>
                </div>

                <!-- Engagement type -->
                <div class="form-field form-field--full">
                  <label for="contact-engagement" class="form-label">Engagement type *</label>
                  <select
                    id="contact-engagement"
                    ref="engagementSelectRef"
                    v-model="form.engagement"
                    name="engagement"
                    required
                    class="form-control"
                    :class="{ 'form-control--error': Boolean(errors.engagement) }"
                    :aria-invalid="Boolean(errors.engagement)"
                    :aria-describedby="errors.engagement ? 'contact-engagement-error' : undefined"
                    @change="handleFieldBlur"
                  >
                    <option value="">Select an engagement type</option>
                    <option
                      v-for="option in ENGAGEMENT_OPTIONS"
                      :key="option.value"
                      :value="option.value"
                    >
                      {{ option.label }}
                    </option>
                  </select>
                  <p v-if="errors.engagement" id="contact-engagement-error" class="form-error">
                    {{ errors.engagement }}
                  </p>
                </div>

                <!-- Optional Product reference -->
                <div v-if="showProductField" class="form-field form-field--full">
                  <label for="contact-product" class="form-label">
                    Product reference <span class="form-label__optional">(optional)</span>
                  </label>
                  <select
                    id="contact-product"
                    v-model="form.productInterest"
                    name="productInterest"
                    class="form-control"
                  >
                    <option value="">General product inquiry</option>
                    <option
                      v-for="product in PRODUCTS"
                      :key="product.slug"
                      :value="product.name"
                    >
                      {{ product.name }}
                    </option>
                  </select>
                </div>

                <!-- Project brief -->
                <div class="form-field form-field--full">
                  <div class="form-label-row">
                    <label for="contact-brief" class="form-label">Project brief *</label>
                    <span class="font-mono-tech form-counter">{{ briefCharCount }} / 4,000</span>
                  </div>
                  <textarea
                    id="contact-brief"
                    ref="briefTextareaRef"
                    v-model="form.brief"
                    name="brief"
                    rows="6"
                    required
                    placeholder="Outline what you are building, key technical requirements, integrations, or licensing questions."
                    class="form-control form-control--textarea"
                    :class="{ 'form-control--error': Boolean(errors.brief) }"
                    :aria-invalid="Boolean(errors.brief)"
                    :aria-describedby="
                      errors.brief ? 'contact-brief-error contact-brief-hint' : 'contact-brief-hint'
                    "
                    @blur="handleFieldBlur"
                  />
                  <p id="contact-brief-hint" class="form-hint">
                    Minimum 20 characters. Include target users, platform scope, or existing system
                    constraints where relevant.
                  </p>
                  <p v-if="errors.brief" id="contact-brief-error" class="form-error">
                    {{ errors.brief }}
                  </p>
                </div>
              </div>

              <div class="form-footer hairline-t">
                <div class="form-footer__actions">
                  <button
                    type="submit"
                    class="editorial-btn editorial-btn--primary"
                    :disabled="status === 'submitting'"
                    :aria-busy="status === 'submitting'"
                  >
                    <span v-if="status === 'submitting'">Sending project brief…</span>
                    <span v-else-if="hasWebhookEndpoint">Send project brief</span>
                    <span v-else>Prepare email brief</span>
                    <ArrowUpRight
                      v-if="status !== 'submitting'"
                      :size="16"
                      :stroke-width="1.75"
                      aria-hidden="true"
                    />
                  </button>

                  <button
                    type="button"
                    class="editorial-btn editorial-btn--secondary"
                    :disabled="status === 'submitting'"
                    @click="handleCopyBrief"
                  >
                    <Check v-if="copiedBrief" :size="15" :stroke-width="2" aria-hidden="true" />
                    <Copy v-else :size="15" :stroke-width="1.75" aria-hidden="true" />
                    <span>{{ copiedBrief ? 'Brief copied' : 'Copy brief text' }}</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </section>
      </div>

      <!-- Horizontal What Happens Next strip below the contact form -->
      <section class="next-steps-band" aria-labelledby="next-steps-heading">
        <div class="next-steps-band__header">
          <h2 id="next-steps-heading" class="folio-label">What happens next</h2>
        </div>
        <ol class="next-steps-row">
          <li
            v-for="(step, idx) in nextSteps"
            :key="step.index"
            v-reveal="idx * 80"
            class="next-step-card"
          >
            <span class="font-mono-tech next-step-card__index">{{ step.index }}</span>
            <h3 class="next-step-card__title">{{ step.title }}</h3>
            <p class="next-step-card__detail">{{ step.detail }}</p>
          </li>
        </ol>
      </section>
    </div>
  </div>
</template>

<style scoped>
.contact-page {
  padding-bottom: var(--section-space);
}

.contact-spread {
  margin-top: clamp(1.5rem, 3vw, 2.5rem);
  align-items: start;
}

.contact-rail {
  grid-column: 1 / -1;
  display: flex;
  flex-direction: column;
}

.contact-form-col {
  grid-column: 1 / -1;
}

@media (min-width: 64rem) {
  .contact-rail {
    grid-column: 1 / span 4;
  }

  .contact-form-col {
    grid-column: 5 / span 8;
  }
}

/* Left rail */
.rail-block {
  padding-block: 1.5rem;
}

.rail-block:first-child {
  padding-top: 0;
}

.rail-block__heading {
  margin: 0 0 0.875rem;
}

.direct-email-link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 2.75rem;
  font-family: var(--font-mono);
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--accent-primary);
  word-break: break-all;
}

.direct-email-link:hover {
  color: var(--accent-primary-hover);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.rail-block__meta-row {
  margin-top: 0.35rem;
}

.text-action-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  min-height: 2.75rem;
  padding: 0;
  background: none;
  border: none;
  cursor: pointer;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--text-muted);
  transition: color var(--duration-fast) var(--ease-standard);
}

.text-action-btn:hover {
  color: var(--accent-primary);
}

.rail-note {
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.6;
  color: var(--text-secondary);
}

/* Horizontal What Happens Next strip */
.next-steps-band {
  margin-top: clamp(2.5rem, 5vw, 4rem);
}

.next-steps-band__header {
  margin-bottom: 1.25rem;
}

.next-steps-row {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  border-top: 1px solid var(--border-subtle);
  border-left: 1px solid var(--border-subtle);
}

@media (min-width: 48rem) {
  .next-steps-row {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.next-step-card {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 1.5rem;
  background-color: var(--bg-surface);
  border-right: 1px solid var(--border-subtle);
  border-bottom: 1px solid var(--border-subtle);
}

.next-step-card__index {
  font-size: 0.75rem;
  font-weight: 500;
  color: var(--accent-primary);
}

.next-step-card__title {
  margin: 0;
  font-size: 1rem;
  font-weight: 600;
  color: var(--text-primary);
}

.next-step-card__detail {
  margin: 0;
  font-size: 0.875rem;
  line-height: 1.55;
  color: var(--text-secondary);
}

/* Form Plate */
.form-plate {
  background-color: var(--bg-surface);
}

.form-plate__header {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 0.75rem;
  padding: clamp(1.25rem, 3vw, 2rem);
  background-color: var(--bg-surface-subtle);
}

.form-plate__title {
  margin: 0 0 0.25rem;
  font-size: 1.375rem;
  font-weight: 600;
}

.form-plate__subtitle {
  margin: 0;
  font-size: 0.875rem;
  color: var(--text-secondary);
}

.brief-form {
  padding: clamp(1.25rem, 3vw, 2rem);
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.25rem 1.5rem;
}

@media (min-width: 48rem) {
  .form-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .form-field--full {
    grid-column: 1 / -1;
  }
}

.form-field {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.form-label-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.75rem;
}

.form-label {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text-primary);
}

.form-label__optional {
  font-weight: 400;
  color: var(--text-muted);
}

.form-counter {
  font-size: 0.75rem;
  color: var(--text-muted);
}

.form-control {
  width: 100%;
  min-height: 2.75rem;
  padding: 0.625rem 0.875rem;
  background-color: var(--bg-canvas);
  color: var(--text-primary);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-none);
  font-size: 0.9375rem;
  line-height: 1.45;
  transition: border-color var(--duration-fast) var(--ease-standard);
}

.form-control::placeholder {
  color: var(--text-muted);
}

.form-control:hover {
  border-color: var(--border-strong);
}

.form-control:focus {
  border-color: var(--focus-ring);
}

.form-control--textarea {
  min-height: 9rem;
  resize: vertical;
}

.form-control--error {
  border-color: var(--status-error);
  background-color: var(--status-error-bg);
}

.form-hint {
  margin: 0;
  font-size: 0.8rem;
  color: var(--text-muted);
}

.form-error {
  margin: 0;
  font-size: 0.84rem;
  font-weight: 500;
  color: var(--status-error);
}

/* Status panels */
.status-panel {
  padding: 1.25rem;
  border: 1px solid var(--border-subtle);
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.status-panel--success {
  margin: clamp(1.25rem, 3vw, 2rem);
  background-color: var(--status-success-bg);
  border-color: var(--status-success);
}

.status-panel--error {
  background-color: var(--status-error-bg);
  border-color: var(--status-error);
}

.status-panel__eyebrow {
  margin: 0;
  color: var(--status-success);
}

.status-panel__title {
  margin: 0;
  font-size: 1.0625rem;
  font-weight: 600;
  color: var(--text-primary);
}

.status-panel__body {
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.55;
  color: var(--text-secondary);
}

.brief-preview {
  margin: 0.25rem 0;
  padding: 1rem;
  background-color: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  font-family: var(--font-mono);
  font-size: 0.8rem;
  line-height: 1.55;
  color: var(--text-primary);
  white-space: pre-wrap;
  overflow-x: auto;
}

.status-panel__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem 1rem;
  margin-top: 0.25rem;
}

/* Form footer */
.form-footer {
  padding-top: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.form-footer__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem 1rem;
}

/* Editorial buttons */
.editorial-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  min-height: 2.75rem;
  padding: 0.625rem 1.25rem;
  font-size: 0.9375rem;
  font-weight: 500;
  border: 1px solid transparent;
  cursor: pointer;
  transition:
    background-color var(--duration-fast) var(--ease-standard),
    border-color var(--duration-fast) var(--ease-standard),
    color var(--duration-fast) var(--ease-standard);
}

.editorial-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.editorial-btn--primary {
  background-color: var(--accent-primary);
  color: var(--accent-primary-fg);
  border-color: var(--accent-primary);
}

.editorial-btn--primary:hover:not(:disabled) {
  background-color: var(--accent-primary-hover);
  border-color: var(--accent-primary-hover);
}

.editorial-btn--secondary {
  background-color: var(--bg-surface);
  color: var(--text-primary);
  border-color: var(--border-strong);
}

.editorial-btn--secondary:hover:not(:disabled) {
  background-color: var(--bg-surface-subtle);
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
</style>
