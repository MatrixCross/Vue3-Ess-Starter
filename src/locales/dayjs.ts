import { locale } from 'dayjs'
import 'dayjs/locale/zh-cn'
import 'dayjs/locale/en'

const localeMap: Record<I18n.LangType, string> = {
  'zh-CN': 'zh-cn',
  'en-US': 'en',
}

/**
 * Set dayjs locale
 *
 * @param lang
 */
export function setDayjsLocale(lang: I18n.LangType = 'zh-CN') {
  locale(localeMap[lang])
}
