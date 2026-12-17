<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 02：瑞士国际主义包豪斯杂志 (Swiss Bauhaus Editorial)
 * 包含 4 个完整可浏览网页：本期封面 (issue)、深度专访 (articles)、过刊档案 (archive)、订阅编辑部 (about)
 */
const props = defineProps<{
  dark: boolean
  locale: SupportedLocale
  activePage?: string
}>()

const emit = defineEmits<{
  (e: 'update:activePage', page: string): void
}>()

const page = ref(props.activePage || 'issue')
watch(
  () => props.activePage,
  (val) => {
    if (val) page.value = val
  },
)
const goPage = (id: string) => {
  page.value = id
  emit('update:activePage', id)
}

const activeIssue = ref(0)
const activeChapter = ref(0)
const archiveYear = ref<'all' | '2026' | '2025'>('all')
const subscribed = ref(false)
const emailInput = ref('')

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        brand: 'FORM // 形态期刊',
        issueTag: '2026 第 42 期',
        nav: [
          { id: 'issue', label: '本期封面' },
          { id: 'articles', label: '深度专访' },
          { id: 'archive', label: '过刊档案' },
          { id: 'about', label: '订阅编辑部' },
        ],
        headline: '形式追随功能，网格定义自由',
        lead: '探索 20 世纪包豪斯几何精神在当代数字出版物中的重生：高密度信息层级、不对称张力与极致排版节奏。',
        cta: '阅读本期专题',
        articles: [
          { num: '01', title: '不对称网格的黄金比例', author: '林致远 · 视觉总监' },
          { num: '02', title: '朱红色在工业界面中的注意力引导', author: 'Elena Vance · 字体研究' },
          { num: '03', title: '从活字印刷到响应式断点', author: '陈默 · 交互架构' },
        ],
        manifesto: '“网格不是创作的牢笼，而是让字体与空间自由呼吸的隐形骨架。” — 1961 苏黎世排版宣言',
        essays: {
          title: '专题长文：为什么几何网格永不过时？',
          chapters: [
            { num: 'I', name: '秩序与留白的物理重量', body: '在屏幕分辨率不断翻倍的今天，读者真正稀缺的是阅读节奏。瑞士国际主义通过严格的基线网格与 2px 结构线，将杂乱信息压缩为可预测的视觉坐标。' },
            { num: 'II', name: '高对比原色的情绪控制', body: '当画面中仅保留纸白、墨黑与一抹朱红 (#E63946) 时，任何多余的渐变与拟物阴影都显得冗余。色彩不再是装饰，而是明确的导航路标。' },
            { num: 'III', name: '响应式断点的包豪斯重构', body: '从固定纸张迈向流式容器查询，栅格的比例虽然随设备折叠，但主副字号的剧烈对比与方块节奏依然稳固。' },
          ],
          footnotes: ['[1] Josef Müller-Brockmann, Grid Systems in Graphic Design', '[2] Bauhaus Dessau Workshop Archives, 1926', '[3] Digital Typography Spec v4.0'],
        },
        archiveList: [
          { no: '#42', year: '2026', title: '网格与秩序', color: '#E63946' },
          { no: '#41', year: '2026', title: '无衬线革命', color: '#1D4ED8' },
          { no: '#40', year: '2025', title: '极简建筑印刷', color: '#CA8A04' },
          { no: '#39', year: '2025', title: '动态版式实验', color: '#0F766E' },
        ],
        aboutPage: {
          title: '订阅印刷版与数字版双刊',
          desc: '每季度由苏黎世与上海联合印刷发行，采用 120g 环保特种纸与专色油墨。',
          placeholder: '输入你的接收邮箱...',
          btn: subscribed.value ? '已加入订阅名单 ✓' : '立即订阅',
          team: ['主编：林致远', '字体顾问：Elena Vance', '网页工程：陈默'],
        },
      }
    : {
        brand: 'FORM // QUARTERLY',
        issueTag: 'ISSUE 42 · 2026',
        nav: [
          { id: 'issue', label: 'Cover' },
          { id: 'articles', label: 'Essays' },
          { id: 'archive', label: 'Archive' },
          { id: 'about', label: 'Subscribe' },
        ],
        headline: 'Form Follows Function, Grids Define Freedom',
        lead: 'Exploring how 20th-century Bauhaus geometric discipline revives in modern digital editorials with asymmetric tension and bold typographic rhythm.',
        cta: 'Read Feature',
        articles: [
          { num: '01', title: 'Golden Ratios in Asymmetric Grids', author: 'Zhiyuan Lin · Art Director' },
          { num: '02', title: 'Vermilion Red as Focal Anchoring', author: 'Elena Vance · Type Lab' },
          { num: '03', title: 'From Movable Type to Fluid Breakpoints', author: 'Mo Chen · Systems' },
        ],
        manifesto: '“The grid is an invisible scaffold that lets typography and negative space breathe.” — Zurich Manifesto, 1961',
        essays: {
          title: 'Lead Essay: Why Geometric Grids Endure',
          chapters: [
            { num: 'I', name: 'The Physical Weight of Whitespace', body: 'In an era of infinite scroll, readers crave typographic rhythm. Swiss International design uses strict baselines and 2px structural borders to anchor attention.' },
            { num: 'II', name: 'Surgical Primary Color Control', body: 'Restricting a layout to paper off-white, ink black, and pure vermilion (#E63946) turns color into a directional instrument rather than ornament.' },
            { num: 'III', name: 'Bauhaus in Fluid Container Queries', body: 'Moving from fixed print spreads to responsive containers preserves dramatic scale contrast across phone, tablet, and desktop.' },
          ],
          footnotes: ['[1] Josef Müller-Brockmann, Grid Systems', '[2] Bauhaus Dessau Workshop Archives, 1926', '[3] Digital Typography Spec v4.0'],
        },
        archiveList: [
          { no: '#42', year: '2026', title: 'Grid & Order', color: '#E63946' },
          { no: '#41', year: '2026', title: 'Sans-Serif Shift', color: '#1D4ED8' },
          { no: '#40', year: '2025', title: 'Brutal Print', color: '#CA8A04' },
          { no: '#39', year: '2025', title: 'Kinetic Type', color: '#0F766E' },
        ],
        aboutPage: {
          title: 'Print & Digital Quarterly Subscription',
          desc: 'Printed simultaneously in Zurich and Shanghai on 120gsm archival uncoated stock with spot inks.',
          placeholder: 'Enter your email address...',
          btn: subscribed.value ? 'Subscribed ✓' : 'Subscribe Now',
          team: ['Editor: Zhiyuan Lin', 'Type Director: Elena Vance', 'Web Systems: Mo Chen'],
        },
      },
)

const filteredArchive = computed(() =>
  archiveYear.value === 'all'
    ? copy.value.archiveList
    : copy.value.archiveList.filter((i) => i.year === archiveYear.value),
)
</script>

<template>
  <div
    :class="[
      '@container min-h-[580px] w-full p-4 @xl:p-6 @3xl:p-8 @5xl:p-10 transition-colors duration-300',
      dark ? 'bg-[#121212] text-[#F4F1EA]' : 'bg-[#F4F1EA] text-[#111111]',
    ]"
  >
    <div class="mx-auto max-w-5xl border-2" :class="dark ? 'border-[#F4F1EA]/80' : 'border-[#111111]'">
      <!-- 顶部包豪斯多页导航条 -->
      <div
        class="flex flex-wrap items-center justify-between gap-2 border-b-2 px-4 @3xl:px-5 py-2.5 text-[11px] @3xl:text-xs font-black tracking-[0.14em] uppercase"
        :class="dark ? 'border-[#F4F1EA]/80' : 'border-[#111111]'"
      >
        <button type="button" @click="goPage('issue')" class="cursor-pointer">{{ copy.brand }}</button>
        <nav class="flex flex-wrap items-center gap-1">
          <button
            v-for="item in copy.nav"
            :key="item.id"
            type="button"
            @click="goPage(item.id)"
            class="px-2.5 py-1 transition-colors cursor-pointer"
            :class="page === item.id ? 'bg-[#E63946] text-white' : 'hover:underline'"
          >
            {{ item.label }}
          </button>
        </nav>
        <span class="hidden @2xl:inline-block border px-2 py-0.5 text-[10px]" :class="dark ? 'border-[#F4F1EA]/40' : 'border-[#111111]'">
          {{ copy.issueTag }}
        </span>
      </div>

      <!-- 页面 1：本期封面 -->
      <div v-if="page === 'issue'">
        <div class="grid grid-cols-1 @3xl:grid-cols-12">
          <div
            class="@3xl:col-span-7 p-5 @3xl:p-8 border-b-2 @3xl:border-b-0 @3xl:border-r-2 flex flex-col justify-between gap-6"
            :class="dark ? 'border-[#F4F1EA]/80' : 'border-[#111111]'"
          >
            <div class="space-y-4">
              <div class="flex items-center gap-2.5">
                <div class="h-8 w-8 @3xl:h-10 @3xl:w-10 rounded-full bg-[#E63946]" />
                <div class="h-8 w-8 @3xl:h-10 @3xl:w-10" :class="dark ? 'bg-[#F4F1EA]' : 'bg-[#111111]'" />
                <div class="h-8 w-8 @3xl:h-10 @3xl:w-10 border-2 border-[#E63946] rounded-tr-2xl" />
              </div>
              <h1 class="text-2xl @xl:text-3xl @3xl:text-4xl @5xl:text-5xl font-black leading-[1.08] tracking-tight">
                {{ copy.headline }}
              </h1>
              <p class="text-xs @xl:text-sm @3xl:text-base leading-relaxed opacity-80">
                {{ copy.lead }}
              </p>
            </div>
            <div class="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button type="button" @click="goPage('articles')" class="bg-[#E63946] px-5 py-2.5 text-xs @3xl:text-sm font-black uppercase tracking-widest text-white hover:-translate-y-0.5 transition-transform cursor-pointer">
                {{ copy.cta }} →
              </button>
              <span class="text-2xl @3xl:text-4xl font-black tracking-tighter opacity-25">1926—2026</span>
            </div>
          </div>

          <div class="@3xl:col-span-5 flex flex-col">
            <button
              v-for="(article, idx) in copy.articles"
              :key="article.num"
              type="button"
              @click="activeIssue = idx; activeChapter = idx; goPage('articles')"
              class="flex-1 text-left p-4 @3xl:p-5 border-b-2 last:border-b-0 transition-colors cursor-pointer"
              :class="[dark ? 'border-[#F4F1EA]/80' : 'border-[#111111]', activeIssue === idx ? 'bg-[#E63946] text-white' : dark ? 'hover:bg-white/5' : 'hover:bg-black/5']"
            >
              <div class="flex items-baseline justify-between mb-1">
                <span class="text-xl @3xl:text-2xl font-black">{{ article.num }}</span>
                <span class="text-[10px] uppercase tracking-widest opacity-80">{{ activeIssue === idx ? 'ACTIVE' : 'READ →' }}</span>
              </div>
              <div class="text-sm @3xl:text-base font-bold leading-snug">{{ article.title }}</div>
              <div class="mt-1 text-xs opacity-75">{{ article.author }}</div>
            </button>
          </div>
        </div>
        <div class="border-t-2 px-5 py-3 text-xs font-bold tracking-wide italic" :class="dark ? 'border-[#F4F1EA]/80' : 'border-[#111111]'">
          {{ copy.manifesto }}
        </div>
      </div>

      <!-- 页面 2：深度专访长文 -->
      <div v-else-if="page === 'articles'" class="grid grid-cols-1 @3xl:grid-cols-12">
        <div class="@3xl:col-span-4 border-b-2 @3xl:border-b-0 @3xl:border-r-2 p-5 space-y-4" :class="dark ? 'border-[#F4F1EA]/80' : 'border-[#111111]'">
          <div class="text-xs font-black uppercase tracking-widest opacity-60">CHAPTERS</div>
          <div class="space-y-2">
            <button
              v-for="(ch, idx) in copy.essays.chapters"
              :key="ch.num"
              type="button"
              @click="activeChapter = idx"
              class="w-full text-left border-2 p-3 transition-colors cursor-pointer"
              :class="[dark ? 'border-[#F4F1EA]/60' : 'border-[#111111]', activeChapter === idx ? 'bg-[#E63946] text-white border-[#E63946]' : '']"
            >
              <div class="text-xs font-black">{{ ch.num }}</div>
              <div class="text-sm font-bold">{{ ch.name }}</div>
            </button>
          </div>
        </div>
        <div class="@3xl:col-span-8 p-5 @3xl:p-8 space-y-5">
          <h2 class="text-xl @3xl:text-3xl font-black leading-tight">{{ copy.essays.title }}</h2>
          <div class="border-l-4 border-[#E63946] pl-4 space-y-2">
            <div class="text-sm font-black uppercase">{{ copy.essays.chapters[activeChapter].num }}. {{ copy.essays.chapters[activeChapter].name }}</div>
            <p class="text-sm @3xl:text-base leading-relaxed opacity-85">
              {{ copy.essays.chapters[activeChapter].body }}
            </p>
          </div>
          <div class="border-t-2 pt-4 space-y-1 text-[11px] opacity-70" :class="dark ? 'border-[#F4F1EA]/40' : 'border-[#111111]/30'">
            <div v-for="fn in copy.essays.footnotes" :key="fn">{{ fn }}</div>
          </div>
        </div>
      </div>

      <!-- 页面 3：过刊档案 -->
      <div v-else-if="page === 'archive'" class="p-5 @3xl:p-8 space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <h2 class="text-xl @3xl:text-2xl font-black uppercase">ARCHIVE // 2025—2026</h2>
          <div class="flex gap-1.5 text-xs font-black">
            <button v-for="y in (['all', '2026', '2025'] as const)" :key="y" type="button" @click="archiveYear = y" class="border-2 px-3 py-1 uppercase cursor-pointer" :class="[dark ? 'border-[#F4F1EA]' : 'border-[#111111]', archiveYear === y ? 'bg-[#E63946] text-white border-[#E63946]' : '']">
              {{ y }}
            </button>
          </div>
        </div>
        <div class="grid grid-cols-1 @xl:grid-cols-2 @4xl:grid-cols-4 gap-4">
          <div
            v-for="item in filteredArchive"
            :key="item.no"
            class="border-2 p-4 flex flex-col justify-between gap-6 cursor-pointer hover:-translate-y-1 transition-transform"
            :class="dark ? 'border-[#F4F1EA]/80' : 'border-[#111111]'"
            @click="goPage('articles')"
          >
            <div class="flex justify-between text-xs font-black">
              <span>{{ item.no }}</span>
              <span>{{ item.year }}</span>
            </div>
            <div class="h-16 w-16 rounded-full" :style="{ backgroundColor: item.color }" />
            <div class="text-base font-black">{{ item.title }}</div>
          </div>
        </div>
      </div>

      <!-- 页面 4：订阅编辑部 -->
      <div v-else class="p-5 @3xl:p-8 grid grid-cols-1 @3xl:grid-cols-12 gap-6">
        <div class="@3xl:col-span-7 space-y-4">
          <h2 class="text-2xl @3xl:text-3xl font-black">{{ copy.aboutPage.title }}</h2>
          <p class="text-sm opacity-80 leading-relaxed">{{ copy.aboutPage.desc }}</p>
          <div class="flex flex-col @xl:flex-row gap-2">
            <input
              v-model="emailInput"
              type="email"
              :placeholder="copy.aboutPage.placeholder"
              class="flex-1 border-2 bg-transparent px-3 py-2 text-sm outline-none"
              :class="dark ? 'border-[#F4F1EA]' : 'border-[#111111]'"
            />
            <button type="button" @click="subscribed = true" class="bg-[#E63946] px-5 py-2 text-xs font-black uppercase text-white cursor-pointer">
              {{ copy.aboutPage.btn }}
            </button>
          </div>
        </div>
        <div class="@3xl:col-span-5 border-2 p-5 space-y-3" :class="dark ? 'border-[#F4F1EA]/70' : 'border-[#111111]'">
          <div class="text-xs font-black uppercase tracking-widest text-[#E63946]">EDITORIAL BOARD</div>
          <div v-for="member in copy.aboutPage.team" :key="member" class="border-b pb-2 text-sm font-bold" :class="dark ? 'border-[#F4F1EA]/30' : 'border-[#111111]/20'">
            {{ member }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
