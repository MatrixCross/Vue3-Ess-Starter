import { $t } from '@/locales'
import type { RouteMeta, Router } from 'vue-router'

export function updateDocumentTitle(meta?: Partial<RouteMeta>) {
  if (!meta) {
    return
  }

  const { i18nKey, title } = meta
  const documentTitle = i18nKey
    ? $t(i18nKey)
    : title

  if (documentTitle) {
    document.title = documentTitle
  }
}

export function createDocumentTitleGuard(router: Router) {
  router.afterEach((to) => {
    updateDocumentTitle(to.meta)
  })
}
