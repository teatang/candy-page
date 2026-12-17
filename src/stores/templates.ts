import { defineStore } from 'pinia'
import { computed, ref, shallowRef, watch } from 'vue'
import { TEMPLATES_CATALOG } from '@/data/templates'
import type {
  PreviewViewport,
  TemplateCategory,
  TemplateIndustry,
  WebTemplate,
} from '@/types/template'

/**
 * 模版管理全局状态仓库 (Pinia)
 * 管理 33 套网页模版的分类筛选、行业筛选、关键词检索、每页 9 个的分页逻辑、收藏夹及预览视口状态
 */
export const useTemplateStore = defineStore('templates', () => {
  const templates = shallowRef<WebTemplate[]>(TEMPLATES_CATALOG)
  const selectedCategory = ref<TemplateCategory>('all')
  const selectedIndustry = ref<TemplateIndustry>('all')
  const searchQuery = ref('')
  const onlyFavorites = ref(false)
  const previewViewport = ref<PreviewViewport>('desktop')

  /** 每页固定展示 9 套模版 */
  const pageSize = 9
  const currentPage = ref(1)

  /** 从 localStorage 读取用户收藏的模版 ID 集合 */
  const loadFavorites = (): string[] => {
    if (typeof window !== 'undefined' && window.localStorage) {
      try {
        const raw = window.localStorage.getItem('candy-page-favorites')
        if (raw) {
          const parsed = JSON.parse(raw)
          if (Array.isArray(parsed)) {
            return parsed.filter((item): item is string => typeof item === 'string')
          }
        }
      } catch {
        // 解析异常时回退为空数组
      }
    }
    return []
  }

  const favoriteIds = ref<string[]>(loadFavorites())

  /**
   * 持久化收藏列表到 localStorage
   */
  const persistFavorites = () => {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem('candy-page-favorites', JSON.stringify(favoriteIds.value))
    }
  }

  /**
   * 判断某模版是否已收藏
   */
  const isFavorite = (id: string): boolean => favoriteIds.value.includes(id)

  /**
   * 切换模版收藏状态
   */
  const toggleFavorite = (id: string) => {
    if (isFavorite(id)) {
      favoriteIds.value = favoriteIds.value.filter((item) => item !== id)
    } else {
      favoriteIds.value = [...favoriteIds.value, id]
    }
    persistFavorites()
  }

  /**
   * 根据分类、行业、收藏开关与搜索关键词综合过滤模版列表
   */
  const filteredTemplates = computed(() => {
    const query = searchQuery.value.trim().toLowerCase()

    return templates.value.filter((tpl) => {
      if (selectedCategory.value !== 'all' && tpl.category !== selectedCategory.value) {
        return false
      }
      if (selectedIndustry.value !== 'all' && tpl.industry !== selectedIndustry.value) {
        return false
      }
      if (onlyFavorites.value && !favoriteIds.value.includes(tpl.id)) {
        return false
      }
      if (!query) {
        return true
      }

      // 检索中英文名称、风格流派、描述、标签以及提示词关键词
      const searchableFields = [
        tpl.id,
        tpl.name.zh,
        tpl.name.en,
        tpl.styleName.zh,
        tpl.styleName.en,
        tpl.description.zh,
        tpl.description.en,
        tpl.category,
        tpl.industry,
        ...tpl.tags.zh,
        ...tpl.tags.en,
      ]

      return searchableFields.some((field) => field.toLowerCase().includes(query))
    })
  })

  /** 总页数（至少为 1 页） */
  const totalPages = computed(() => Math.max(1, Math.ceil(filteredTemplates.value.length / pageSize)))

  /** 当前页应当展示的 9 套（或不足 9 套）模版切片 */
  const paginatedTemplates = computed(() => {
    const safePage = Math.min(Math.max(1, currentPage.value), totalPages.value)
    const start = (safePage - 1) * pageSize
    return filteredTemplates.value.slice(start, start + pageSize)
  })

  /** 筛选或搜索条件变化时自动回到第 1 页 */
  watch([selectedCategory, selectedIndustry, searchQuery, onlyFavorites], () => {
    currentPage.value = 1
  })

  /** 若总页数缩减导致当前页越界，自动修正至最后一页 */
  watch(totalPages, (nextTotal) => {
    if (currentPage.value > nextTotal) {
      currentPage.value = nextTotal
    }
  })

  /**
   * 跳转到指定页码
   */
  const setPage = (page: number) => {
    const clamped = Math.min(Math.max(1, page), totalPages.value)
    currentPage.value = clamped
  }

  /**
   * 上一页
   */
  const prevPage = () => {
    if (currentPage.value > 1) {
      currentPage.value -= 1
    }
  }

  /**
   * 下一页
   */
  const nextPage = () => {
    if (currentPage.value < totalPages.value) {
      currentPage.value += 1
    }
  }

  /**
   * 所有可用的网页分类列表（含 'all'）
   */
  const availableCategories = computed<TemplateCategory[]>(() => {
    const set = new Set<TemplateCategory>(['all'])
    templates.value.forEach((t) => set.add(t.category))
    return Array.from(set)
  })

  /**
   * 所有可用的行业列表（含 'all'）
   */
  const availableIndustries = computed<TemplateIndustry[]>(() => {
    const set = new Set<TemplateIndustry>(['all'])
    templates.value.forEach((t) => set.add(t.industry))
    return Array.from(set)
  })

  /**
   * 按 ID 获取单个模版详情
   */
  const getTemplateById = (id: string): WebTemplate | undefined => {
    return templates.value.find((tpl) => tpl.id === id)
  }

  /**
   * 获取当前模版的上一套与下一套模版，用于预览页连续浏览
   */
  const getAdjacentTemplates = (id: string) => {
    const index = templates.value.findIndex((tpl) => tpl.id === id)
    if (index === -1) return { prev: undefined, next: undefined }
    const total = templates.value.length
    const prev = templates.value[(index - 1 + total) % total]
    const next = templates.value[(index + 1) % total]
    return { prev, next }
  }

  /**
   * 重置所有筛选条件并回到第 1 页
   */
  const resetFilters = () => {
    selectedCategory.value = 'all'
    selectedIndustry.value = 'all'
    searchQuery.value = ''
    onlyFavorites.value = false
    currentPage.value = 1
  }

  return {
    templates,
    selectedCategory,
    selectedIndustry,
    searchQuery,
    onlyFavorites,
    favoriteIds,
    previewViewport,
    pageSize,
    currentPage,
    totalPages,
    filteredTemplates,
    paginatedTemplates,
    availableCategories,
    availableIndustries,
    isFavorite,
    toggleFavorite,
    setPage,
    prevPage,
    nextPage,
    getTemplateById,
    getAdjacentTemplates,
    resetFilters,
  }
})
