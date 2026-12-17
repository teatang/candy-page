import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { TEMPLATES_CATALOG } from '@/data/templates'

/**
 * 10 套网页模版组件多页面与双模式/双语渲染测试
 * 确保每套模版均支持 4 个内部子页面切换、日夜模式与中英文渲染及 @container 响应式
 */
describe('10 套网页模版组件多页面、双模式与双语渲染', () => {
  it.each(TEMPLATES_CATALOG)('模版 $id 在日夜模式、中英文及 4 个子页面下均正常渲染', (tpl) => {
    expect(tpl.pages).toHaveLength(4)

    // 中文 + 日间模式 + 首页
    const zhLight = mount(tpl.component, {
      props: { dark: false, locale: 'zh-CN', activePage: tpl.pages[0].id },
    })
    expect(zhLight.classes()).toContain('@container')
    expect(zhLight.text().trim().length).toBeGreaterThan(20)

    // 英文 + 夜间模式 + 首页
    const enDark = mount(tpl.component, {
      props: { dark: true, locale: 'en-US', activePage: tpl.pages[0].id },
    })
    expect(enDark.classes()).toContain('@container')
    expect(enDark.text().trim().length).toBeGreaterThan(20)
    expect(zhLight.text()).not.toBe(enDark.text())

    // 遍历验证第 2、3、4 个内部子页面均可正常渲染且内容各有不同
    const pageTexts = new Set<string>([zhLight.text()])
    for (const sub of tpl.pages.slice(1)) {
      const subWrapper = mount(tpl.component, {
        props: { dark: false, locale: 'zh-CN', activePage: sub.id },
      })
      expect(subWrapper.text().trim().length).toBeGreaterThan(20)
      pageTexts.add(subWrapper.text())
    }
    expect(pageTexts.size).toBe(4)
  })
})
