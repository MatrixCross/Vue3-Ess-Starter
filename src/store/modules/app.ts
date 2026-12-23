import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
import { SetupStoreId } from '@/const'
import { setLocale } from '@/locales'
import { setDayjsLocale } from '@/locales/dayjs'
import { router } from '@/router'
import { updateDocumentTitle } from '@/router/guard/title'

export const useAppStore = defineStore(SetupStoreId.App, () => {
  const locale = ref<I18n.LangType>('zh-CN')
  const localeOptions: I18n.LangOption[] = [
    {
      label: '中文',
      key: 'zh-CN',
    },
    {
      label: 'English',
      key: 'en-US',
    },
  ]

  function changeLocale(lang: I18n.LangType) {
    locale.value = lang
  }

  watch(
    locale,
    (lang) => {
      setLocale(lang)
      setDayjsLocale(lang)
      updateDocumentTitle(router.currentRoute.value.meta)
    },
    { immediate: true },
  )

  return {
    locale,
    localeOptions,
    changeLocale,
  }
}, {
  persist: true,
})
