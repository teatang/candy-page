<script setup lang="ts">
import { computed, ref } from 'vue'

/**
 * 单页长卷模版 #71：极简艺术总监个人主页 (Sora Takahashi Art Direction)
 * 特点：美术馆纯白钴蓝极简流派，单页从上到下依次陈述美学宣言、2022–2026 精选战役、合作品牌矩阵与委托邀约
 */
const props = withDefaults(
  defineProps<{
    dark?: boolean
    locale?: 'zh-CN' | 'en-US'
    activePage?: string
  }>(),
  { dark: false, locale: 'zh-CN', activePage: 'main' },
)

const isZh = computed(() => props.locale === 'zh-CN')
const expandedWork = ref(0)
const works = computed(() => [
  { year: '2026', client: 'MONO AUDIO LAB', role: isZh.value ? '全球品牌重塑 & 空间导视' : 'Global Rebrand & Spatial Identity', award: 'D&AD Graphite' },
  { year: '2025', client: 'KINETIC FORM', role: isZh.value ? '动态字体系统与官网实验' : 'Variable Type System & WebGL', award: 'TDC Tokyo' },
  { year: '2024', client: 'STUDIO NOA', role: isZh.value ? '米兰设计周策展视觉全案' : 'Milan Design Week Visual Lead', award: 'Red Dot Best' },
])
</script>

<template>
  <div
    class="@container min-h-full transition-colors duration-300 font-sans"
    :class="dark ? 'bg-[#0A0A0A] text-white' : 'bg-white text-[#0A0A0A]'"
  >
    <header class="px-5 py-4 border-b flex justify-between items-center text-xs font-mono" :class="dark ? 'border-neutral-800' : 'border-neutral-200'">
      <span class="font-bold">SORA TAKAHASHI®</span>
      <span class="text-[#2563EB] font-bold">TOKYO / ZÜRICH</span>
    </header>

    <!-- 1. Hero 字体宣言 -->
    <section class="px-5 py-12 @3xl:px-10 space-y-4">
      <h1 class="text-4xl @3xl:text-6xl font-black tracking-tighter leading-[0.98]">
        {{ isZh ? '只用留白与比例说话的视觉导演。' : 'FORM FOLLOWS CLARITY. SILENCE IS SIGNAL.' }}
      </h1>
      <p class="text-sm opacity-70 max-w-xl">
        {{ isZh ? '本页采用极简一镜到底档案式排版，从近期商业战役到合作品牌履历由上而下有序展开。' : 'A single-route monograph scrolling chronologically from manifesto to selected campaigns and direct commission info.' }}
      </p>
    </section>

    <!-- 2. 精选商业战役纵向索引表 -->
    <section class="px-5 py-8 @3xl:px-10 border-t space-y-3" :class="dark ? 'border-neutral-800' : 'border-neutral-200'">
      <div class="text-xs font-mono uppercase opacity-60">{{ isZh ? '精选创作档案 (2024 — 2026)' : 'Selected Monograph (2024 — 2026)' }}</div>
      <div class="divide-y" :class="dark ? 'divide-neutral-800' : 'divide-neutral-200'">
        <button
          v-for="(w, idx) in works"
          :key="w.client"
          type="button"
          @click="expandedWork = idx"
          class="w-full py-4 text-left flex flex-wrap items-center justify-between gap-2 cursor-pointer transition-colors hover:text-[#2563EB]"
        >
          <div class="flex items-center gap-4">
            <span class="font-mono text-xs opacity-50">{{ w.year }}</span>
            <span class="text-lg font-extrabold tracking-tight">{{ w.client }}</span>
          </div>
          <div class="flex items-center gap-3 text-xs">
            <span class="opacity-75">{{ w.role }}</span>
            <span class="rounded border px-2 py-0.5 font-mono text-[10px] border-[#2563EB] text-[#2563EB]">{{ w.award }}</span>
          </div>
        </button>
      </div>
    </section>

    <!-- 3. 合作客户名录与佣金邀约页脚 -->
    <section class="px-5 py-8 @3xl:px-10 border-t flex flex-col @md:flex-row justify-between items-start @md:items-center gap-4" :class="dark ? 'border-neutral-800' : 'border-neutral-200'">
      <div class="text-xs font-mono opacity-65">
        CLIENTS: ISSEY MIYAKE / SONY DESIGN / POLESTAR / LEICA / NIKE LAB
      </div>
      <a href="mailto:sora@example.design" class="rounded-full bg-[#2563EB] px-5 py-2 text-xs font-bold text-white">
        {{ isZh ? '委托 2027 Q1 视觉指导 ↗' : 'Commission Q1 2027 ↗' }}
      </a>
    </section>
  </div>
</template>
