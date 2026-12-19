import type { Component } from 'vue'

/**
 * 网页模版分类枚举
 */
export type TemplateCategory =
  | 'all'
  | 'landing'
  | 'saas'
  | 'portfolio'
  | 'ecommerce'
  | 'editorial'
  | 'dashboard'
  | 'creative'
  | 'one-page'

/**
 * 网页模版适用行业枚举
 */
export type TemplateIndustry =
  | 'all'
  | 'ai-tech'
  | 'finance'
  | 'design'
  | 'fashion'
  | 'food'
  | 'wellness'
  | 'gaming'
  | 'developer'
  | 'architecture'
  | 'entertainment'
  | 'education'
  | 'travel'
  | 'automotive'
  | 'career'
  | 'sports'
  | 'legal'

/**
 * 预览视口尺寸类型
 */
export type PreviewViewport = 'desktop' | 'tablet' | 'mobile'

/**
 * 模版专属动效体系枚举
 * 根据模版视觉流派自动匹配对应的进入动画、悬停交互与氛围动效
 */
export type TemplateMotionProfile =
  | 'cyber'
  | 'swiss'
  | 'aura'
  | 'luxury'
  | 'terminal'
  | 'groove'

/**
 * 双语文案结构
 */
export interface BilingualText {
  zh: string
  en: string
}

/**
 * 生成模版的 AI 提示词结构
 * 方便用户直接复制并在 AI 编程工具中复刻相同风格
 */
export interface TemplatePromptSpec {
  /** 完整可直接复制的 AI 生成提示词（中文 & 英文） */
  fullPrompt: BilingualText
  /** 设计理念与视觉特征 */
  designPhilosophy: BilingualText
  /** 核心色板 Hex 列表 */
  colorPalette: string[]
  /** 字体与排版建议 */
  typography: BilingualText
  /** 关键动效与交互细节 */
  motionAndEffects: BilingualText
}

/**
 * 模版内部子页面定义
 */
export interface TemplateSubPage {
  id: string
  label: BilingualText
}

/**
 * 单个网页模版的完整数据模型
 */
export interface WebTemplate {
  /** 唯一标识符（用于路由 /template/:id） */
  id: string
  /** 模版名称（中英文） */
  name: BilingualText
  /** 风格流派标签（中英文） */
  styleName: BilingualText
  /** 简短介绍（中英文） */
  description: BilingualText
  /** 所属网页类型分类 */
  category: Exclude<TemplateCategory, 'all'>
  /** 所属行业 */
  industry: Exclude<TemplateIndustry, 'all'>
  /** 特色标签列表 */
  tags: {
    zh: string[]
    en: string[]
  }
  /** 模版内置可浏览的多页面导航列表 */
  pages: TemplateSubPage[]
  /** 卡片视觉渐变主色调 */
  accentGradient: string
  /** 主题代表色（用于徽章和光晕） */
  accentColor: string
  /** 推荐默认展示模式（日间/夜间） */
  recommendedTheme: 'light' | 'dark'
  /** AI 复刻提示词配置 */
  prompt: TemplatePromptSpec
  /** 对应实时渲染的 Vue 组件 */
  component: Component
}
