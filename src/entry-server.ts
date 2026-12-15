import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import App from './App.vue'
import { vReveal } from './composables/useScrollReveal'
import {
  renderSeoHeadTags,
  SEO_COLLECTOR_KEY,
  type PageSeoOptions,
  type SsrSeoCollector,
} from './composables/usePageSeo'
import { createAppRouter } from './router'

const FALLBACK_SEO: PageSeoOptions = {
  title: 'Speedwagon Labs — Software Engineering & SaaS Studio',
  description:
    'Software engineering agency and proprietary SaaS product studio building reliable applications, systems integrations, and digital platforms.',
  path: '/',
}

export async function render(url: string, siteUrl?: string) {
  const app = createSSRApp(App)
  const router = createAppRouter(true)
  const seoCollector: SsrSeoCollector = { seo: null }

  app.directive('reveal', vReveal)
  app.provide(SEO_COLLECTOR_KEY, seoCollector)
  app.use(router)

  await router.push(url)
  await router.isReady()

  const html = await renderToString(app)
  const seo = seoCollector.seo ?? { ...FALLBACK_SEO, path: url }
  const head = renderSeoHeadTags(seo, siteUrl)

  return { html, head, seo }
}
