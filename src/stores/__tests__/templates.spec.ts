import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useTemplateStore } from '@/stores/templates'

/**
 * 模版管理状态仓库 (useTemplateStore) 单元测试
 * 验证 10 套模版完整性、分类/行业/关键词筛选、收藏持久化与上下套导航逻辑
 */
describe('useTemplateStore', () => {
  beforeEach(() => {
    localStorage.clear()
    setActivePinia(createPinia())
  })

  it('包含正好 10 套不同风格的模版，且每套模版具备完整双语提示词与色板', () => {
    const store = useTemplateStore()
    expect(store.templates).toHaveLength(10)

    const ids = new Set(store.templates.map((t) => t.id))
    expect(ids.size).toBe(10)

    for (const tpl of store.templates) {
      expect(tpl.name.zh.length).toBeGreaterThan(0)
      expect(tpl.name.en.length).toBeGreaterThan(0)
      expect(tpl.prompt.fullPrompt.zh.length).toBeGreaterThan(20)
      expect(tpl.prompt.fullPrompt.en.length).toBeGreaterThan(20)
      expect(tpl.prompt.colorPalette.length).toBeGreaterThanOrEqual(3)
    }
  })

  it('支持按网页分类和适用行业组合筛选模版', () => {
    const store = useTemplateStore()
    expect(store.filteredTemplates).toHaveLength(10)

    // 按分类筛选电商类模版
    store.selectedCategory = 'ecommerce'
    expect(store.filteredTemplates.map((t) => t.id)).toEqual(['quiet-luxury', 'warm-artisan'])

    // 再叠加行业筛选餐饮美食
    store.selectedIndustry = 'food'
    expect(store.filteredTemplates.map((t) => t.id)).toEqual(['warm-artisan'])

    // 重置筛选条件
    store.resetFilters()
    expect(store.filteredTemplates).toHaveLength(10)
  })

  it('支持中英文关键词搜索', () => {
    const store = useTemplateStore()

    store.searchQuery = '包豪斯'
    expect(store.filteredTemplates).toHaveLength(1)
    expect(store.filteredTemplates[0].id).toBe('swiss-bauhaus')

    store.searchQuery = 'Cyberpunk'
    expect(store.filteredTemplates).toHaveLength(1)
    expect(store.filteredTemplates[0].id).toBe('cyber-neon')
  })

  it('支持收藏切换、仅看收藏筛选及 localStorage 持久化', () => {
    const store = useTemplateStore()
    expect(store.isFavorite('cyber-neon')).toBe(false)

    store.toggleFavorite('cyber-neon')
    expect(store.isFavorite('cyber-neon')).toBe(true)
    expect(JSON.parse(localStorage.getItem('candy-page-favorites') || '[]')).toContain('cyber-neon')

    store.onlyFavorites = true
    expect(store.filteredTemplates).toHaveLength(1)
    expect(store.filteredTemplates[0].id).toBe('cyber-neon')

    store.toggleFavorite('cyber-neon')
    expect(store.filteredTemplates).toHaveLength(0)
  })

  it('能够按 ID 查找模版并返回相邻模版', () => {
    const store = useTemplateStore()
    const target = store.getTemplateById('glass-bento')
    expect(target?.name.en).toBe('Glassmorphism Bento Engine')

    const { prev, next } = store.getAdjacentTemplates('cyber-neon')
    expect(prev?.id).toBe('spatial-arch')
    expect(next?.id).toBe('swiss-bauhaus')

    expect(store.getTemplateById('non-existent')).toBeUndefined()
  })
})
