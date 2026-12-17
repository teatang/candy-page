import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { TEMPLATES_CATALOG } from '@/data/templates'

/**
 * 10 套网页模版组件渲染测试
 * 确保每套模版均可在日间/夜间模式与中/英文环境下正常渲染且内容随之切换
 */
describe('10 套网页模版组件双模式与双语渲染', () => {
  it.each(TEMPLATES_CATALOG)('模版 $id 在日夜模式、中英文及响应式容器查询下正常渲染', (tpl) => {
    // 中文 + 日间模式
    const zhLight = mount(tpl.component, {
      props: { dark: false, locale: 'zh-CN' },
    })
    expect(zhLight.classes()).toContain('@container')
    expect(zhLight.text().trim().length).toBeGreaterThan(20)

    // 英文 + 夜间模式
    const enDark = mount(tpl.component, {
      props: { dark: true, locale: 'en-US' },
    })
    expect(enDark.classes()).toContain('@container')
    expect(enDark.text().trim().length).toBeGreaterThan(20)

    // 中英文渲染结果应当存在语言差异
    expect(zhLight.text()).not.toBe(enDark.text())
  })
})
