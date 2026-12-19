import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useTemplateStore } from '@/stores/templates'
import { getTemplateMotionProfile, MOTION_PROFILE_META } from '@/data/motionProfiles'

/**
 * 模版管理状态仓库 (useTemplateStore) 单元测试
 * 验证 10 套模版完整性、分类/行业/关键词筛选、收藏持久化与上下套导航逻辑
 */
describe('useTemplateStore', () => {
  beforeEach(() => {
    localStorage.clear()
    setActivePinia(createPinia())
  })

  it('包含正好 84 套不同风格的模版，且每套模版具备完整双语提示词与色板', () => {
    const store = useTemplateStore()
    expect(store.templates).toHaveLength(84)

    const ids = new Set(store.templates.map((t) => t.id))
    expect(ids.size).toBe(84)

    for (const tpl of store.templates) {
      expect(tpl.name.zh.length).toBeGreaterThan(0)
      expect(tpl.name.en.length).toBeGreaterThan(0)
      expect(tpl.prompt.fullPrompt.zh.length).toBeGreaterThan(350)
      expect(tpl.prompt.fullPrompt.en.length).toBeGreaterThan(350)
      expect(tpl.prompt.fullPrompt.zh).toContain('【一、定位与核心视觉系统】')
      expect(tpl.prompt.fullPrompt.zh).toContain('@container')
      expect(tpl.prompt.fullPrompt.en).toContain('[1. Visual Identity & Exact Color Tokens]')
      expect(tpl.prompt.fullPrompt.en).toContain('@container')
      expect(tpl.prompt.colorPalette.length).toBeGreaterThanOrEqual(3)

      // 确认提示词内包含该模版的色板令牌和全部 4 个子页面定义
      for (const hex of tpl.prompt.colorPalette) {
        expect(tpl.prompt.fullPrompt.zh).toContain(hex)
        expect(tpl.prompt.fullPrompt.en).toContain(hex)
      }
      for (const sub of tpl.pages) {
        expect(tpl.prompt.fullPrompt.zh).toContain(sub.label.zh)
        expect(tpl.prompt.fullPrompt.en).toContain(sub.label.en)
      }
    }
  })

  it('支持按网页分类和适用行业组合筛选模版', () => {
    const store = useTemplateStore()
    expect(store.filteredTemplates).toHaveLength(84)

    // 按新分类筛选「单页长卷 (one-page)」应包含 24 套单路由模版
    store.selectedCategory = 'one-page'
    expect(store.filteredTemplates).toHaveLength(24)
    for (const onePageTpl of store.filteredTemplates) {
      expect(onePageTpl.pages).toHaveLength(1)
    }

    // 按分类筛选电商类模版
    store.selectedCategory = 'ecommerce'
    expect(store.filteredTemplates.map((t) => t.id)).toEqual([
      'quiet-luxury',
      'warm-artisan',
      'nordic-furniture',
      'vinyl-hifi',
      'matcha-tea',
      'boutique-hotel',
      'perfume-atelier',
      'sushi-omakase',
      'real-estate-luxury',
      'glamping-camp',
    ])

    // 再叠加行业筛选餐饮美食
    store.selectedIndustry = 'food'
    expect(store.filteredTemplates.map((t) => t.id)).toEqual([
      'warm-artisan',
      'matcha-tea',
      'sushi-omakase',
    ])

    // 筛选求职简历行业应包含 16 套求职自我介绍模版（含 5 套单页长卷简历）
    store.resetFilters()
    store.selectedIndustry = 'career'
    expect(store.filteredTemplates.map((t) => t.id)).toEqual([
      'resume-engineer',
      'resume-designer',
      'resume-graduate',
      'resume-pm',
      'resume-backend-arch',
      'resume-ai-eng',
      'resume-mobile-eng',
      'resume-cli-terminal',
      'resume-git-profile',
      'resume-neovim-buffer',
      'resume-openapi-swagger',
      'onepage-fullstack-scroll',
      'onepage-cli-manpage',
      'onepage-vscode-scroll',
      'onepage-htop-telemetry',
      'onepage-tmux-devtools',
    ])

    // 重置筛选条件
    store.resetFilters()
    expect(store.filteredTemplates).toHaveLength(84)
  })

  it('支持每页 9 个模版的分页计算与筛选自动回到第 1 页', async () => {
    const store = useTemplateStore()
    expect(store.pageSize).toBe(9)
    expect(store.totalPages).toBe(10)
    expect(store.currentPage).toBe(1)
    expect(store.paginatedTemplates).toHaveLength(9)

    store.nextPage()
    expect(store.currentPage).toBe(2)
    expect(store.paginatedTemplates).toHaveLength(9)

    store.setPage(10)
    expect(store.currentPage).toBe(10)
    expect(store.paginatedTemplates).toHaveLength(3)

    store.prevPage()
    expect(store.currentPage).toBe(9)

    // 切换分类后应自动重置回第 1 页
    store.selectedCategory = 'ecommerce'
    await Promise.resolve()
    expect(store.currentPage).toBe(1)
    expect(store.totalPages).toBe(2)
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
    expect(prev?.id).toBe('onepage-tmux-devtools')
    expect(next?.id).toBe('swiss-bauhaus')

    expect(store.getTemplateById('non-existent')).toBeUndefined()
  })

  it('全部 84 套模版均显式映射到有效的风格动效预设', () => {
    const store = useTemplateStore()
    const validProfiles = new Set(Object.keys(MOTION_PROFILE_META))
    expect(validProfiles.size).toBe(6)

    const usedProfiles = new Set<string>()
    for (const tpl of store.templates) {
      const profile = getTemplateMotionProfile(tpl.id)
      expect(validProfiles.has(profile)).toBe(true)
      usedProfiles.add(profile)
    }
    // 6 套动效风格体系均应被覆盖到
    expect(usedProfiles.size).toBe(6)
  })
})
