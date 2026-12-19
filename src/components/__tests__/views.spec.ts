import { beforeEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { createMemoryHistory, createRouter } from 'vue-router'
import { i18n } from '@/i18n'
import { routes } from '@/router'
import { SITE_CONFIG } from '@/config/site'
import SiteHeader from '@/components/layout/SiteHeader.vue'
import HomeView from '@/views/HomeView.vue'
import TemplatePreviewView from '@/views/TemplatePreviewView.vue'
import ContactView from '@/views/ContactView.vue'
import TemplateMotionStage from '@/components/templates/TemplateMotionStage.vue'

/**
 * 创建测试用路由实例
 */
function createTestRouter() {
  return createRouter({
    history: createMemoryHistory(),
    routes,
  })
}

/**
 * 核心页面与交互组件集成测试
 */
describe('Candy Page 核心页面与交互测试', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.className = ''
    i18n.global.locale.value = 'zh-CN'
    setActivePinia(createPinia())
  })

  it('SiteHeader 正确展示品牌名，并支持切换日夜模式与中英文', async () => {
    const router = createTestRouter()
    await router.push('/')
    await router.isReady()

    const wrapper = mount(SiteHeader, {
      global: {
        plugins: [i18n, router],
      },
    })

    expect(wrapper.text()).toContain('糖果网页')

    // 点击切换为夜间模式
    await wrapper.find('[data-testid="theme-toggle"]').trigger('click')
    expect(document.documentElement.classList.contains('dark')).toBe(true)

    // 点击切换为英文
    await wrapper.find('[data-testid="locale-toggle"]').trigger('click')
    expect(i18n.global.locale.value).toBe('en-US')
    expect(wrapper.text()).toContain('Candy Page')

    // 移动端折叠菜单开关交互
    await wrapper.find('[data-testid="mobile-menu-toggle"]').trigger('click')
    expect(wrapper.text()).toContain('Templates')
  })

  it('HomeView 渲染每页 9 套模版分页，并响应分类筛选、行业筛选与搜索过滤', async () => {
    const router = createTestRouter()
    await router.push('/')
    await router.isReady()

    const wrapper = mount(HomeView, {
      global: {
        plugins: [i18n, router],
      },
    })

    expect(wrapper.text()).toContain('共找到 84 套模版')
    expect(wrapper.text()).toContain('第 1 / 10 页 · 每页 9 套')

    // 点击第 10 页展示最后 3 套极客单页全栈求职模版
    await wrapper.find('[data-testid="page-btn-10"]').trigger('click')
    expect(wrapper.text()).toContain('第 10 / 10 页 · 每页 9 套')
    expect(wrapper.text()).toContain('单页・VS Code 代码大纲极客简历')
    expect(wrapper.text()).toContain('单页・Tmux 多窗格全栈工作台简历')

    // 点击「单页长卷」分类筛选（共 24 套，分页为 3 页）
    await wrapper.find('[data-testid="category-pill-one-page"]').trigger('click')
    expect(wrapper.text()).toContain('共找到 24 套模版')
    expect(wrapper.text()).toContain('第 1 / 3 页 · 每页 9 套')

    // 点击求职简历行业筛选（恢复分类全部后共 16 套，自动分页为 2 页）
    await wrapper.find('[data-testid="category-pill-all"]').trigger('click')
    await wrapper.find('[data-testid="industry-pill-career"]').trigger('click')
    expect(wrapper.text()).toContain('共找到 16 套模版')
    expect(wrapper.text()).toContain('第 1 / 2 页 · 每页 9 套')

    // 重置后点击电商分类胶囊
    await wrapper.find('[data-testid="industry-pill-all"]').trigger('click')
    await wrapper.find('[data-testid="category-pill-ecommerce"]').trigger('click')
    expect(wrapper.text()).toContain('共找到 10 套模版')

    // 搜索关键词进一步过滤
    const searchInput = wrapper.find('[data-testid="template-search"]')
    await searchInput.setValue('羊绒')
    expect(wrapper.text()).toContain('共找到 1 套模版')
    expect(wrapper.text()).toContain('静奢高定羊绒品牌馆')
  })

  it('TemplatePreviewView 正常展示预览画布、独立日夜切换与完整 AI 提示词复制', async () => {
    const router = createTestRouter()
    await router.push('/template/cyber-neon')
    await router.isReady()

    // 模拟剪贴板 API
    const writeTextMock = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: writeTextMock },
      configurable: true,
    })

    const wrapper = mount(TemplatePreviewView, {
      props: { id: 'cyber-neon' },
      global: {
        plugins: [i18n, router],
      },
    })

    expect(wrapper.text()).toContain('赛博霓虹 AI 云平台')
    expect(wrapper.find('[data-testid="full-prompt-text"]').text()).toContain('赛博朋克霓虹风格')

    // 校验模版动效舞台挂载及风格切换开关
    const motionStage = wrapper.find('[data-testid="template-motion-stage"]')
    expect(motionStage.exists()).toBe(true)
    expect(motionStage.attributes('data-motion')).toBe('cyber')

    const motionBtn = wrapper.find('[data-testid="template-motion-toggle"]')
    expect(motionBtn.text()).toContain('赛博脉冲')
    await motionBtn.trigger('click')
    expect(motionBtn.text()).toContain('动效关')
    expect(motionStage.classes()).not.toContain('is-animating')
    await motionBtn.trigger('click')
    expect(motionBtn.text()).toContain('赛博脉冲')

    // 点击重播动效按钮应重新激活动效开状态
    await motionBtn.trigger('click')
    expect(motionBtn.text()).toContain('动效关')
    await wrapper.find('[data-testid="template-motion-replay"]').trigger('click')
    expect(motionBtn.text()).toContain('赛博脉冲')

    // 切换预览画布日夜模式
    const themeBtn = wrapper.find('[data-testid="template-theme-toggle"]')
    expect(themeBtn.text()).toContain('日间')
    await themeBtn.trigger('click')
    expect(themeBtn.text()).toContain('夜间')

    // 切换模版内部多页面（矩阵首页 -> 节点拓扑 -> API 文档）
    await wrapper.find('[data-testid="subpage-tab-nodes"]').trigger('click')
    expect(wrapper.text()).toContain('实时 GPU 集群拓扑监控')
    await wrapper.find('[data-testid="subpage-tab-docs"]').trigger('click')
    expect(wrapper.text()).toContain('/v1/neural/inference')

    // 切换预览视口尺寸（PC -> 平板 -> 手机）
    const frame = wrapper.find('[data-testid="preview-frame"]')
    expect(frame.classes()).toContain('max-w-full')
    await wrapper.find('[data-testid="viewport-tablet"]').trigger('click')
    expect(frame.classes()).toContain('max-w-[770px]')
    await wrapper.find('[data-testid="viewport-mobile"]').trigger('click')
    expect(frame.classes()).toContain('max-w-[392px]')
    await wrapper.find('[data-testid="viewport-desktop"]').trigger('click')
    expect(frame.classes()).toContain('max-w-full')

    // 点击复制提示词
    await wrapper.find('[data-testid="copy-prompt-btn"]').trigger('click')
    expect(writeTextMock).toHaveBeenCalledTimes(1)
  })

  it('TemplateMotionStage 根据模版 ID 分配对应的动效风格类名与标记', () => {
    const wrapper = mount(TemplateMotionStage, {
      props: {
        templateId: 'swiss-bauhaus',
        activePage: 'cover',
        enabled: true,
      },
      slots: {
        default: '<div class="mock-tpl">Swiss Content</div>',
      },
    })

    const stage = wrapper.find('[data-testid="template-motion-stage"]')
    expect(stage.attributes('data-motion')).toBe('swiss')
    expect(stage.classes()).toContain('candy-template-stage')
    expect(stage.classes()).toContain('is-animating')
    expect(wrapper.text()).toContain('Swiss Content')
  })

  it('TemplatePreviewView 预览单页长卷模版时显示单路由提示条而非多页签栏', async () => {
    const router = createTestRouter()
    await router.push('/template/onepage-coffee-roastery')
    await router.isReady()

    const wrapper = mount(TemplatePreviewView, {
      props: { id: 'onepage-coffee-roastery' },
      global: {
        plugins: [i18n, router],
      },
    })

    expect(wrapper.find('[data-testid="single-page-banner"]').exists()).toBe(true)
    expect(wrapper.find('[data-testid="subpage-tab-main"]').exists()).toBe(false)
    expect(wrapper.text()).toContain('当季微批次产区直采')
    expect(wrapper.text()).toContain('在线 V60 手冲水粉比计算器')
  })

  it('TemplatePreviewView 在访问不存在的模版 ID 时展示友好提示', async () => {
    const router = createTestRouter()
    await router.push('/template/unknown-id')
    await router.isReady()

    const wrapper = mount(TemplatePreviewView, {
      props: { id: 'unknown-id' },
      global: {
        plugins: [i18n, router],
      },
    })

    expect(wrapper.text()).toContain('未找到该模版')
  })

  it('ContactView 正确显示作者邮箱联系方式', async () => {
    const router = createTestRouter()
    await router.push('/contact')
    await router.isReady()

    const wrapper = mount(ContactView, {
      global: {
        plugins: [i18n, router],
      },
    })

    expect(SITE_CONFIG.contactEmail).toBe('tea.tang1211@gmail.com')
    expect(wrapper.text()).toContain('tea.tang1211@gmail.com')
    expect(wrapper.find(`a[href^="mailto:${SITE_CONFIG.contactEmail}"]`).exists()).toBe(true)
  })
})
