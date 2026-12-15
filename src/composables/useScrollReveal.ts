import type { Directive, DirectiveBinding } from 'vue'

export interface RevealOptions {
  delay?: number
  variant?: 'up' | 'left' | 'right' | 'line'
}

type RevealBindingValue = number | RevealOptions | undefined

let sharedObserver: IntersectionObserver | null = null

function getObserver(): IntersectionObserver | null {
  if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
    return null
  }
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            sharedObserver?.unobserve(entry.target)
          }
        }
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -6% 0px',
      },
    )
  }
  return sharedObserver
}

function normalizeOptions(value: RevealBindingValue): Required<RevealOptions> {
  if (typeof value === 'number') {
    return { delay: value, variant: 'up' }
  }
  return {
    delay: value?.delay ?? 0,
    variant: value?.variant ?? 'up',
  }
}

export const vReveal: Directive<HTMLElement, RevealBindingValue> = {
  getSSRProps() {
    return {}
  },
  mounted(el: HTMLElement, binding: DirectiveBinding<RevealBindingValue>) {
    if (typeof window === 'undefined') return

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const { delay, variant } = normalizeOptions(binding.value)
    if (delay > 0) {
      el.style.setProperty('--reveal-delay', `${delay}ms`)
    }

    el.classList.add('reveal-item', `reveal-item--${variant}`)

    if (prefersReduced) {
      el.classList.add('is-visible')
      return
    }

    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight * 0.94) {
      requestAnimationFrame(() => {
        el.classList.add('is-visible')
      })
      return
    }

    const observer = getObserver()
    if (!observer) {
      el.classList.add('is-visible')
      return
    }
    observer.observe(el)
  },
  beforeUnmount(el: HTMLElement) {
    sharedObserver?.unobserve(el)
  },
}
