import { createI18n } from 'vue-i18n'
import zhCN from './locales/zh-CN'
import enUS from './locales/en-US'

export type SupportedLocale = 'zh-CN' | 'en-US'

/**
 * 读取本地缓存的语言偏好，默认返回中文 (zh-CN)
 */
export function getInitialLocale(): SupportedLocale {
  if (typeof window !== 'undefined' && window.localStorage) {
    const saved = window.localStorage.getItem('candy-page-locale')
    if (saved === 'zh-CN' || saved === 'en-US') {
      return saved
    }
  }
  return 'zh-CN'
}

/**
 * 创建全局 vue-i18n 实例
 * legacy: false 以启用 Vue 3 Composition API (useI18n)
 */
export const i18n = createI18n({
  legacy: false,
  locale: getInitialLocale(),
  fallbackLocale: 'zh-CN',
  messages: {
    'zh-CN': zhCN,
    'en-US': enUS,
  },
})
