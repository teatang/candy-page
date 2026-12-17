import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { i18n, type SupportedLocale } from '@/i18n'

export type ThemeMode = 'light' | 'dark'

export interface ToastMessage {
  id: number
  text: string
  type: 'success' | 'info' | 'error'
}

/**
 * 全局应用状态仓库 (Pinia)
 * 负责管理日夜模式 (light/dark)、国际化语言 (zh-CN/en-US) 以及轻量级全局提示 (Toast)
 */
export const useAppStore = defineStore('app', () => {
  /** 从 localStorage 读取初始主题，默认日间模式 */
  const getInitialTheme = (): ThemeMode => {
    if (typeof window !== 'undefined' && window.localStorage) {
      const saved = window.localStorage.getItem('candy-page-theme')
      if (saved === 'light' || saved === 'dark') {
        return saved
      }
      if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
        return 'dark'
      }
    }
    return 'light'
  }

  const theme = ref<ThemeMode>(getInitialTheme())
  const locale = ref<SupportedLocale>(i18n.global.locale.value as SupportedLocale)
  const toasts = ref<ToastMessage[]>([])

  /** 是否处于夜间模式 */
  const isDark = computed(() => theme.value === 'dark')

  /** 是否处于中文环境 */
  const isZh = computed(() => locale.value === 'zh-CN')

  /**
   * 将当前主题类名同步到根节点 <html> 上，驱动 Tailwind dark: 变体生效
   */
  const applyThemeToDom = (mode: ThemeMode) => {
    if (typeof document !== 'undefined') {
      const root = document.documentElement
      if (mode === 'dark') {
        root.classList.add('dark')
      } else {
        root.classList.remove('dark')
      }
    }
  }

  /**
   * 设置日夜模式并持久化到 localStorage
   */
  const setTheme = (mode: ThemeMode) => {
    theme.value = mode
    applyThemeToDom(mode)
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem('candy-page-theme', mode)
    }
  }

  /**
   * 切换日夜模式
   */
  const toggleTheme = () => {
    setTheme(theme.value === 'dark' ? 'light' : 'dark')
  }

  /**
   * 设置国际化语言并同步至 vue-i18n 与 <html lang>
   */
  const setLocale = (nextLocale: SupportedLocale) => {
    locale.value = nextLocale
    i18n.global.locale.value = nextLocale
    if (typeof document !== 'undefined') {
      document.documentElement.lang = nextLocale
    }
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem('candy-page-locale', nextLocale)
    }
  }

  /**
   * 在中文和英文之间切换
   */
  const toggleLocale = () => {
    setLocale(locale.value === 'zh-CN' ? 'en-US' : 'zh-CN')
  }

  /**
   * 触发全局 Toast 提示，默认 2.8 秒后自动消失
   */
  let toastSeed = 1
  const showToast = (text: string, type: ToastMessage['type'] = 'success', duration = 2800) => {
    const id = toastSeed++
    toasts.value.push({ id, text, type })
    if (typeof window !== 'undefined') {
      window.setTimeout(() => {
        dismissToast(id)
      }, duration)
    }
  }

  /**
   * 关闭指定 Toast 提示
   */
  const dismissToast = (id: number) => {
    toasts.value = toasts.value.filter((item) => item.id !== id)
  }

  // 初始化时立即同步一次 DOM 主题状态
  applyThemeToDom(theme.value)

  return {
    theme,
    locale,
    toasts,
    isDark,
    isZh,
    setTheme,
    toggleTheme,
    setLocale,
    toggleLocale,
    showToast,
    dismissToast,
  }
})
