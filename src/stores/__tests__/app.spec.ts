import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useAppStore } from '@/stores/app'
import { i18n } from '@/i18n'

/**
 * 全局应用状态仓库 (useAppStore) 单元测试
 * 验证日夜模式切换、DOM 同步、i18n 语言切换与 Toast 消息管理
 */
describe('useAppStore', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.className = ''
    document.documentElement.lang = 'zh-CN'
    i18n.global.locale.value = 'zh-CN'
    setActivePinia(createPinia())
  })

  it('默认使用日间模式，并能正确切换日夜模式及同步到 html.dark', () => {
    const store = useAppStore()
    expect(store.theme).toBe('light')
    expect(store.isDark).toBe(false)
    expect(document.documentElement.classList.contains('dark')).toBe(false)

    store.toggleTheme()
    expect(store.theme).toBe('dark')
    expect(store.isDark).toBe(true)
    expect(document.documentElement.classList.contains('dark')).toBe(true)
    expect(localStorage.getItem('candy-page-theme')).toBe('dark')

    store.setTheme('light')
    expect(store.isDark).toBe(false)
    expect(document.documentElement.classList.contains('dark')).toBe(false)
    expect(localStorage.getItem('candy-page-theme')).toBe('light')
  })

  it('能够切换中英文语言并同步至 vue-i18n 与 localStorage', () => {
    const store = useAppStore()
    expect(store.locale).toBe('zh-CN')
    expect(store.isZh).toBe(true)

    store.toggleLocale()
    expect(store.locale).toBe('en-US')
    expect(store.isZh).toBe(false)
    expect(i18n.global.locale.value).toBe('en-US')
    expect(document.documentElement.lang).toBe('en-US')
    expect(localStorage.getItem('candy-page-locale')).toBe('en-US')

    store.setLocale('zh-CN')
    expect(store.locale).toBe('zh-CN')
    expect(i18n.global.locale.value).toBe('zh-CN')
  })

  it('支持触发与关闭 Toast 消息提示', () => {
    const store = useAppStore()
    expect(store.toasts).toHaveLength(0)

    store.showToast('已复制提示词', 'success', 5000)
    expect(store.toasts).toHaveLength(1)
    expect(store.toasts[0].text).toBe('已复制提示词')

    const id = store.toasts[0].id
    store.dismissToast(id)
    expect(store.toasts).toHaveLength(0)
  })
})
