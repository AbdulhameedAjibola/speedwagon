import { createApp, createSSRApp } from 'vue'
import App from './App.vue'
import { vReveal } from './composables/useScrollReveal'
import { createAppRouter } from './router'
import './styles/base.css'

function normalizeRoutePath(pathname: string, baseUrl: string): string {
  let path = pathname || '/'
  const cleanBase = baseUrl && baseUrl !== '/' ? baseUrl.replace(/\/$/, '') : ''
  if (cleanBase && path.startsWith(cleanBase)) {
    path = path.slice(cleanBase.length) || '/'
  }
  if (!path.startsWith('/')) {
    path = `/${path}`
  }
  if (path.length > 1 && path.endsWith('/')) {
    path = path.slice(0, -1)
  }
  return path
}

const mountEl = document.getElementById('app')
const hasPrerenderedHtml = Boolean(
  mountEl && mountEl.innerHTML.trim() && !mountEl.innerHTML.includes('<!--app-html-->'),
)
const prerenderedRoute = mountEl?.getAttribute('data-prerendered-route')
const currentRoute = normalizeRoutePath(window.location.pathname, import.meta.env.BASE_URL)
const canHydrate = Boolean(
  hasPrerenderedHtml &&
    prerenderedRoute &&
    normalizeRoutePath(prerenderedRoute, '/') === currentRoute,
)

if (mountEl && hasPrerenderedHtml && !canHydrate) {
  mountEl.innerHTML = ''
}

const app = canHydrate ? createSSRApp(App) : createApp(App)
const router = createAppRouter(false)

app.directive('reveal', vReveal)
app.use(router)

router.isReady().then(() => {
  app.mount('#app')
})
