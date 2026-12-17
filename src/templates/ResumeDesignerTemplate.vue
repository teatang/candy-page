<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 32：优雅产品设计师履历集 (LIN_STUDIO // CV)
 * 风格流派：杂志编辑部暖白履历风、衬线字体、量化设计成果与推荐信
 * 包含 4 个可浏览网页：自我介绍 (intro)、职业经历 (timeline)、精选成果 (cases)、联系与推荐 (contact)
 */
const props = defineProps<{ dark: boolean; locale: SupportedLocale; activePage?: string }>()
const emit = defineEmits<{ (e: 'update:activePage', page: string): void }>()

const page = ref(props.activePage || 'intro')
watch(() => props.activePage, (v) => { if (v) page.value = v })
const goPage = (id: string) => { page.value = id; emit('update:activePage', id) }

const deckSent = ref(false)

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        brand: 'LIN ZHIYUAN · DESIGN CV',
        nav: [
          { id: 'intro', label: '自我介绍' },
          { id: 'timeline', label: '职业经历' },
          { id: 'cases', label: '精选成果' },
          { id: 'contact', label: '联系推荐' },
        ],
        greeting: '你好，我是林致远 — 高级产品与设计系统设计师',
        bio: '6 年 B2B SaaS 与消费级工具产品设计经验。擅长用“系统化 Design Tokens + 细腻微交互”连接商业目标与用户直觉。',
        metrics: [
          { v: '14+', k: '上线商业产品' },
          { v: '3 套', k: '企业级设计系统' },
          { v: '2 项', k: '红点/iF 设计奖' },
        ],
        timeline: [
          { yr: '2023–2026', title: 'Aura Cloud · 首席体验设计师', note: '负责 AI 工作流画布与组件规范治理，NPS 提升 24 分。' },
          { yr: '2020–2023', title: 'Kite Studio · 高级产品设计师', note: '主导跨端协作 App 改版，新用户首日留存提升 31%。' },
        ],
        cases: [
          { name: 'AI 智能表单生成器改版', impact: '+34% 新手引导完成率' },
          { name: '跨平台 Design Token 体系', impact: '-52% 设计研发走查返工' },
        ],
        quote: '“致远是我合作过少数既能写流畅原型代码、又具备极高视觉审美判断力的设计师。” — 前产品 VP',
        deckBtn: deckSent.value ? '完整 PDF 作品集已发送至您的邮箱 ✓' : '获取完整作品集 Deck',
      }
    : {
        brand: 'ZHIYUAN LIN · DESIGN CV',
        nav: [
          { id: 'intro', label: 'About Me' },
          { id: 'timeline', label: 'Career' },
          { id: 'cases', label: 'Outcomes' },
          { id: 'contact', label: 'Endorsements' },
        ],
        greeting: "Hi, I'm Zhiyuan Lin — Staff Product & Systems Designer",
        bio: '6+ years crafting B2B SaaS tools and design systems. Bridging business KPIs with tactile micro-interactions and Figma-to-Vue prototyping.',
        metrics: [
          { v: '14+', k: 'Products Shipped' },
          { v: '3', k: 'Design Systems' },
          { v: '2×', k: 'Red Dot Awards' },
        ],
        timeline: [
          { yr: '2023–2026', title: 'Aura Cloud · Lead UX Designer', note: 'Owned AI workflow canvas & token architecture (+24 NPS).' },
          { yr: '2020–2023', title: 'Kite Studio · Senior Product Designer', note: 'Redesigned mobile onboarding (+31% Day-1 retention).' },
        ],
        cases: [
          { name: 'AI Form Builder Redesign', impact: '+34% Onboarding Completion' },
          { name: 'Cross-Platform Token System', impact: '-52% Design QA Rework' },
        ],
        quote: '“Rare blend of sharp visual craft and hands-on prototyping code.” — Former VP of Product',
        deckBtn: deckSent.value ? 'Full Portfolio Deck Dispatched ✓' : 'Request Full Portfolio Deck',
      },
)
</script>

<template>
  <div :class="['@container min-h-[580px] w-full p-4 @xl:p-6 @3xl:p-8 @5xl:p-10 transition-colors duration-300', dark ? 'bg-[#171614] text-[#F4EFE6]' : 'bg-[#FAF8F4] text-[#1F1D1A]']">
    <div class="mx-auto max-w-5xl space-y-7">
      <header class="flex flex-wrap items-center justify-between gap-2 border-b pb-3.5 text-xs tracking-widest uppercase" :class="dark ? 'border-stone-800' : 'border-stone-200'">
        <button type="button" @click="goPage('intro')" class="font-serif font-bold cursor-pointer">{{ copy.brand }}</button>
        <nav class="flex flex-wrap gap-2">
          <button v-for="item in copy.nav" :key="item.id" type="button" @click="goPage(item.id)" class="px-2.5 py-1 rounded-full transition-colors cursor-pointer" :class="page === item.id ? 'bg-rose-600 text-white' : 'opacity-65 hover:opacity-100'">
            {{ item.label }}
          </button>
        </nav>
      </header>

      <div v-if="page === 'intro'" class="space-y-6">
        <div class="grid grid-cols-1 @3xl:grid-cols-12 gap-6 @3xl:items-center">
          <div class="@3xl:col-span-8 space-y-4">
            <h1 class="font-serif text-2xl @xl:text-4xl font-normal leading-snug">{{ copy.greeting }}</h1>
            <p class="text-xs @3xl:text-sm opacity-75 leading-relaxed">{{ copy.bio }}</p>
            <button type="button" @click="goPage('cases')" class="rounded-full bg-rose-600 px-6 py-2.5 text-xs font-semibold text-white cursor-pointer">
              {{ copy.nav[2].label }} →
            </button>
          </div>
          <div class="@3xl:col-span-4 rounded-2xl border p-6 text-center space-y-2" :class="dark ? 'border-stone-800 bg-stone-900/50' : 'border-stone-200 bg-white'">
            <div class="mx-auto h-20 w-20 rounded-full bg-gradient-to-br from-rose-400 to-amber-300 flex items-center justify-center text-2xl font-serif text-white">ZL</div>
            <div class="text-xs font-mono opacity-65">FIGMA · VUE · TOKENS</div>
          </div>
        </div>
        <div class="grid grid-cols-3 gap-4 border-t pt-5" :class="dark ? 'border-stone-800' : 'border-stone-200'">
          <div v-for="m in copy.metrics" :key="m.k">
            <div class="font-serif text-2xl @3xl:text-3xl text-rose-600">{{ m.v }}</div>
            <div class="text-xs opacity-70">{{ m.k }}</div>
          </div>
        </div>
      </div>

      <div v-else-if="page === 'timeline'" class="space-y-4">
        <div v-for="t in copy.timeline" :key="t.title" class="rounded-2xl border p-5 space-y-1.5" :class="dark ? 'border-stone-800 bg-stone-900/50' : 'border-stone-200 bg-white'">
          <div class="font-mono text-xs text-rose-600 font-bold">{{ t.yr }}</div>
          <div class="font-serif text-lg">{{ t.title }}</div>
          <p class="text-xs opacity-75">{{ t.note }}</p>
        </div>
      </div>

      <div v-else-if="page === 'cases'" class="grid grid-cols-1 @2xl:grid-cols-2 gap-4">
        <div v-for="c in copy.cases" :key="c.name" class="rounded-2xl border p-6 space-y-2" :class="dark ? 'border-stone-800 bg-stone-900/50' : 'border-stone-200 bg-white'">
          <div class="text-xs font-mono text-emerald-500 font-bold">{{ c.impact }}</div>
          <div class="font-serif text-xl">{{ c.name }}</div>
        </div>
      </div>

      <div v-else class="rounded-2xl border p-6 @3xl:p-8 space-y-5 text-center" :class="dark ? 'border-stone-800 bg-stone-900/50' : 'border-stone-200 bg-white'">
        <p class="font-serif text-lg italic opacity-85">{{ copy.quote }}</p>
        <button type="button" @click="deckSent = true" class="rounded-full px-6 py-2.5 text-xs font-semibold text-white cursor-pointer" :class="deckSent ? 'bg-emerald-600' : 'bg-rose-600'">
          {{ copy.deckBtn }}
        </button>
      </div>
    </div>
  </div>
</template>
