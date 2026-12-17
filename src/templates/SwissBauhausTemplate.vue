<script setup lang="ts">
import { computed, ref } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 02：瑞士国际主义包豪斯杂志 (Swiss Bauhaus Editorial)
 * 风格流派：高对比几何分割、严格网格线、朱红与黑白撞色、大号无衬线排版
 * 响应式适配：基于 @container 容器查询，手机端垂直流式网格，平板与PC端左右非对称分栏
 */
const props = defineProps<{
  dark: boolean
  locale: SupportedLocale
}>()

const activeIssue = ref(0)

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        brand: 'FORM // 形态期刊',
        issueTag: '2026 第 42 期',
        headline: '形式追随功能，网格定义自由',
        lead: '探索 20 世纪包豪斯几何精神在当代数字出版物中的重生：高密度信息层级、不对称张力与极致排版节奏。',
        cta: '阅读本期专题',
        articles: [
          { num: '01', title: '不对称网格的黄金比例', author: '林致远 · 视觉总监' },
          { num: '02', title: '朱红色在工业界面中的注意力引导', author: 'Elena Vance · 字体研究' },
          { num: '03', title: '从活字印刷到响应式断点', author: '陈默 · 交互架构' },
        ],
      }
    : {
        brand: 'FORM // QUARTERLY',
        issueTag: 'ISSUE 42 · 2026',
        headline: 'Form Follows Function, Grids Define Freedom',
        lead: 'Exploring how 20th-century Bauhaus geometric discipline revives in modern digital editorials with asymmetric tension and bold typographic rhythm.',
        cta: 'Read Feature',
        articles: [
          { num: '01', title: 'Golden Ratios in Asymmetric Grids', author: 'Zhiyuan Lin · Art Director' },
          { num: '02', title: 'Vermilion Red as Focal Anchoring', author: 'Elena Vance · Type Lab' },
          { num: '03', title: 'From Movable Type to Fluid Breakpoints', author: 'Mo Chen · Systems' },
        ],
      },
)
</script>

<template>
  <div
    :class="[
      '@container min-h-[540px] w-full p-4 @xl:p-6 @3xl:p-8 @5xl:p-10 transition-colors duration-300',
      dark ? 'bg-[#121212] text-[#F4F1EA]' : 'bg-[#F4F1EA] text-[#111111]',
    ]"
  >
    <div
      class="mx-auto max-w-5xl border-2"
      :class="dark ? 'border-[#F4F1EA]/80' : 'border-[#111111]'"
    >
      <!-- 顶部包豪斯条幅 -->
      <div
        class="flex flex-wrap items-center justify-between gap-2 border-b-2 px-4 @3xl:px-5 py-2.5 text-[11px] @3xl:text-xs font-black tracking-[0.18em] uppercase"
        :class="dark ? 'border-[#F4F1EA]/80' : 'border-[#111111]'"
      >
        <span>{{ copy.brand }}</span>
        <span class="bg-[#E63946] px-2 py-0.5 text-white">{{ copy.issueTag }}</span>
      </div>

      <!-- 主网格分割：手机单列 -> 平板与PC 12列非对称 -->
      <div class="grid grid-cols-1 @3xl:grid-cols-12">
        <!-- 左侧大字排版区 -->
        <div
          class="@3xl:col-span-7 p-5 @3xl:p-8 border-b-2 @3xl:border-b-0 @3xl:border-r-2 flex flex-col justify-between gap-6 @3xl:gap-8"
          :class="dark ? 'border-[#F4F1EA]/80' : 'border-[#111111]'"
        >
          <div class="space-y-4 @3xl:space-y-5">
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
            <button
              type="button"
              class="bg-[#E63946] px-5 @3xl:px-6 py-2.5 @3xl:py-3 text-xs @3xl:text-sm font-black uppercase tracking-widest text-white transition-transform hover:-translate-y-0.5 cursor-pointer"
            >
              {{ copy.cta }} →
            </button>
            <span class="text-2xl @3xl:text-4xl font-black tracking-tighter opacity-25">1926—2026</span>
          </div>
        </div>

        <!-- 右侧交互目录索引 -->
        <div class="@3xl:col-span-5 flex flex-col">
          <button
            v-for="(article, idx) in copy.articles"
            :key="article.num"
            type="button"
            @click="activeIssue = idx"
            class="flex-1 text-left p-4 @3xl:p-5 border-b-2 last:border-b-0 transition-colors cursor-pointer"
            :class="[
              dark ? 'border-[#F4F1EA]/80' : 'border-[#111111]',
              activeIssue === idx
                ? 'bg-[#E63946] text-white'
                : dark
                  ? 'hover:bg-white/5'
                  : 'hover:bg-black/5',
            ]"
          >
            <div class="flex items-baseline justify-between mb-1.5">
              <span class="text-xl @3xl:text-2xl font-black">{{ article.num }}</span>
              <span class="text-[10px] @3xl:text-xs uppercase tracking-widest opacity-80">
                {{ activeIssue === idx ? 'ACTIVE' : 'READ' }}
              </span>
            </div>
            <div class="text-sm @3xl:text-base font-bold leading-snug">{{ article.title }}</div>
            <div class="mt-1.5 text-xs opacity-75">{{ article.author }}</div>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
