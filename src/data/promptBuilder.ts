import type { BilingualText, WebTemplate } from '@/types/template'

/**
 * 为单个网页模版生成结构化、可直接粘贴给 AI 编程助手复刻的精细化双语提示词
 * 将模版的设计哲学、精确色板、排版规范、4 个子页面架构、交互细则与响应式/日夜/i18n 要求整合为完整工程级 Prompt
 */
export function buildDetailedPrompt(template: WebTemplate): BilingualText {
  const paletteStr = template.prompt.colorPalette.join(' / ')
  const pagesZh = template.pages
    .map((p, idx) => `${idx + 1}. ${p.label.zh} (\`${p.id}\`)`)
    .join('、')
  const pagesEn = template.pages
    .map((p, idx) => `${idx + 1}. ${p.label.en} (\`${p.id}\`)`)
    .join(', ')

  const tagsZh = template.tags.zh.join('、')
  const tagsEn = template.tags.en.join(', ')

  const defaultThemeZh = template.recommendedTheme === 'dark' ? '夜间深色模式（同时完美适配日间浅色模式）' : '日间浅色模式（同时完美适配夜间深色模式）'
  const defaultThemeEn = template.recommendedTheme === 'dark' ? 'Dark Mode by default (with full Light Mode parity)' : 'Light Mode by default (with full Dark Mode parity)'

  const isSinglePage = template.category === 'one-page' || template.pages.length <= 1

  const archSectionZh = isSinglePage
    ? [
        `【三、单页长卷纵向架构（仅 1 个主路由页面：${pagesZh}）】`,
        `- 页面形态：单页从上而下依次展示全部内容（无多子页面路由跳转），所有核心板块按叙事节奏纵向排列，顶部可附带页内锚点快速定位。`,
        `- 滚动节奏：建议拆分为 5～6 个视觉层次分明的纵向区块（首屏 Hero -> 核心故事/指标 -> 产品或互动演示 -> 规格/流程对比 -> 用户评价或 FAQ -> CTA 行动与页脚）。`,
      ]
    : [
        `【三、多页面架构与导航规范（共 ${template.pages.length} 个子网页）】`,
        `- 内置可浏览子页面：${pagesZh}`,
        `- 导航实现：顶部导航栏需包含品牌标识与上述 ${template.pages.length} 个子页面的切换按钮（支持外部受控属性 \`activePage\` 与内部点击切换同步）；窄屏（<768px）下自动折叠为抽屉菜单或紧凑换行胶囊，确保无横向溢出。`,
      ]

  const archSectionEn = isSinglePage
    ? [
        `[3. Single-Route Vertical Scroll Architecture (1 Main Page: ${pagesEn})]`,
        `- Page Structure: Strictly a single-route one-page layout with zero multi-page tab switching—all sections flow vertically from top to bottom with optional smooth in-page anchor links.`,
        `- Section Cadence: Organize 5–6 sequential bands (Hero -> Story/Metrics -> Interactive Showcase -> Comparison/Schedule -> Testimonials/FAQ -> Final CTA & Footer).`,
      ]
    : [
        `[3. Multi-Page Architecture (${template.pages.length} Browsable Pages)]`,
        `- Sub-Pages to Implement: ${pagesEn}`,
        `- Navigation Spec: Top header must feature the brand mark and interactive page tabs for all ${template.pages.length} sub-pages (supporting controlled \`activePage\` prop sync), gracefully wrapping or collapsing into a mobile menu on narrow screens without horizontal overflow.`,
      ]

  const zh = [
    `请使用 Vue 3 (<script setup lang="ts">)、TypeScript 与 Tailwind CSS v4，为我完整复刻一套「${template.name.zh}（${template.styleName.zh}）」风格的高质感${isSinglePage ? '单页长卷' : '多页面'}网站。`,
    '',
    `【一、定位与核心视觉系统】`,
    `- 风格流派：${template.styleName.zh}（关键词：${tagsZh}）`,
    `- 推荐默认主题：${defaultThemeZh}`,
    `- 精确色板令牌（Hex）：${paletteStr}`,
    `- 设计哲学：${template.prompt.designPhilosophy.zh}`,
    '',
    `【二、字体排版与交互动效】`,
    `- 排版与字体层级：${template.prompt.typography.zh}`,
    `- 动效与微交互规范：${template.prompt.motionAndEffects.zh}`,
    '',
    ...archSectionZh,
    '',
    `【四、页面结构与复刻细节蓝图】`,
    template.prompt.fullPrompt.zh,
    '',
    `【五、全端响应式、日夜模式与双语适配（必选要求）】`,
    `- 响应式容器适配：根容器启用 Tailwind CSS v4 容器查询 (\`@container\`)，精准兼容手机端 (390px 单列垂直流式)、平板端 (768px 双栏/网格适配) 与 PC 桌面端 (1024px+ 多栏布局)，禁止任何卡片、代码块或长标题撑破视口。`,
    `- 双主题与国际化：组件需接收 \`dark: boolean\` 与 \`locale: 'zh-CN' | 'en-US'\` 属性，切换时背景色、文字对比度、边框/阴影材质与所有中英文业务文案（含按钮状态提示）需即时响应更新，禁止使用 "Lorem ipsum" 等无意义占位符。`,
  ].join('\n')

  const en = [
    `Build a complete, high-craft ${isSinglePage ? 'single-route scrolling' : 'multi-page'} website replicating the "${template.name.en} (${template.styleName.en})" aesthetic using Vue 3 (<script setup lang="ts">), TypeScript, and Tailwind CSS v4.`,
    '',
    `[1. Visual Identity & Exact Color Tokens]`,
    `- Aesthetic Movement: ${template.styleName.en} (Keywords: ${tagsEn})`,
    `- Recommended Mode: ${defaultThemeEn}`,
    `- Exact Hex Color Palette: ${paletteStr}`,
    `- Design Philosophy: ${template.prompt.designPhilosophy.en}`,
    '',
    `[2. Typography & Motion Specifications]`,
    `- Typography Hierarchy: ${template.prompt.typography.en}`,
    `- Motion & Micro-Interactions: ${template.prompt.motionAndEffects.en}`,
    '',
    ...archSectionEn,
    '',
    `[4. Layout Blueprint & Interactive Feature Details]`,
    template.prompt.fullPrompt.en,
    '',
    `[5. Responsive Breakpoints, Day/Night & Bilingual Requirements]`,
    `- Container-Query Responsiveness: Wrap the root element in \`@container\` so Mobile (390px single-column), Tablet (768px adapted two-column), and Desktop (1024px+ full multi-column) layouts adapt seamlessly inside both real viewports and embedded preview frames.`,
    `- Theme & i18n Reactivity: Accept reactive \`dark: boolean\` and \`locale: 'zh-CN' | 'en-US'\` props so surface tones, contrast borders, shadows, and realistic domain copy switch instantaneously with zero placeholder text.`,
  ].join('\n')

  return { zh, en }
}

/**
 * 批量增强模版集合的 AI 复刻提示词，确保所有模版均输出统一的高结构化工程 Prompt
 */
export function enrichTemplatesPrompts(templates: WebTemplate[]): WebTemplate[] {
  return templates.map((tpl) => ({
    ...tpl,
    prompt: {
      ...tpl.prompt,
      fullPrompt: buildDetailedPrompt(tpl),
    },
  }))
}
