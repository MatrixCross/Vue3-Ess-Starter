import './styles'
import { createApp } from 'vue'
import { setupAppErrorHandle, setupAppVersionNotification, setupDayjs, setupLoading, setupNProgress } from '@/plugins'
import { setupStore } from '@/store'
import { useAppStore } from '@/store/modules'
import { setupRouter } from '@/router'
import { setupI18n } from '@/locales'
import App from './App.vue'

async function setupApp() {
  setupLoading()
  setupNProgress()

  const app = createApp(App)

  setupAppErrorHandle(app)
  setupStore(app)
  setupI18n(app)

  const appStore = useAppStore()
  setupDayjs(appStore.locale)

  await setupRouter(app)
  setupAppVersionNotification()

  app.mount('#app')
}

setupApp()
