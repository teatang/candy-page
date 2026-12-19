import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { TEMPLATES_CATALOG } from '@/data/templates'

/**
 * 84 套网页模版组件多页面 / 单页长卷与双模式/双语渲染测试
 * 确保多页模版支持 4 个内部子页面切换、单页长卷模版仅有 1 个主路由纵向排列，并均支持日夜模式、中英文及 @container 响应式
 */
describe('84 套网页模版组件渲染、日夜模式与双语适配', () => {
  it.each(TEMPLATES_CATALOG)('模版 $id 在日夜模式、中英文及路由页面下均正常渲染', (tpl) => {
    const isOnePage = tpl.category === 'one-page'
    expect(tpl.pages).toHaveLength(isOnePage ? 1 : 4)

    // 中文 + 日间模式 + 首页
    const zhLight = mount(tpl.component, {
      props: { dark: false, locale: 'zh-CN', activePage: tpl.pages[0].id },
    })
    expect(zhLight.classes()).toContain('@container')
    expect(zhLight.text().trim().length).toBeGreaterThan(isOnePage ? 80 : 20)

    // 英文 + 夜间模式 + 首页
    const enDark = mount(tpl.component, {
      props: { dark: true, locale: 'en-US', activePage: tpl.pages[0].id },
    })
    expect(enDark.classes()).toContain('@container')
    expect(enDark.text().trim().length).toBeGreaterThan(isOnePage ? 80 : 20)
    expect(zhLight.text()).not.toBe(enDark.text())

    // 非单页模版需遍历验证第 2、3、4 个内部子页面均可正常渲染且内容各有不同
    if (!isOnePage) {
      const pageTexts = new Set<string>([zhLight.text()])
      for (const sub of tpl.pages.slice(1)) {
        const subWrapper = mount(tpl.component, {
          props: { dark: false, locale: 'zh-CN', activePage: sub.id },
        })
        expect(subWrapper.text().trim().length).toBeGreaterThan(20)
        pageTexts.add(subWrapper.text())
      }
      expect(pageTexts.size).toBe(4)
    }
  })
})
