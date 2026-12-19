<script setup lang="ts">
import { computed, ref } from 'vue'

/**
 * 单页长卷模版 #72：设计工程双周谈播客官网 (Pixel & Latency Tech Podcast)
 * 特点：暖靛蓝与珊瑚音浪波纹，单页从上到下整合内置迷你播放器、历史单集流、主播嘉宾榜与听众 Q&A 手风琴
 */
const props = withDefaults(
  defineProps<{
    dark?: boolean
    locale?: 'zh-CN' | 'en-US'
    activePage?: string
  }>(),
  { dark: true, locale: 'zh-CN', activePage: 'main' },
)

const isZh = computed(() => props.locale === 'zh-CN')
const playingEp = ref(48)
const isPlaying = ref(false)
const episodes = computed(() => [
  { num: 48, title: isZh.value ? '为什么现代 UI 动效必须尊重物理阻尼？' : 'Why Modern UI Motion Needs Real Spring Physics', dur: '46:18' },
  { num: 47, title: isZh.value ? '本地优先架构与 CRDT 的日常落地实践' : 'Local-First Apps & CRDTs in Production', dur: '52:04' },
  { num: 46, title: isZh.value ? '开源组件库如何做到零运行时 CSS 体积' : 'Zero-Runtime Tokens Inside Design Systems', dur: '39:50' },
])
</script>

<template>
  <div
    class="@container min-h-full transition-colors duration-300 font-sans"
    :class="dark ? 'bg-[#111322] text-slate-100' : 'bg-[#F5F6FC] text-slate-900'"
  >
    <header class="px-5 py-4 border-b flex items-center justify-between text-xs font-mono" :class="dark ? 'border-slate-800' : 'border-slate-200'">
      <span class="font-bold text-[#FB7185]">◉ PIXEL &amp; LATENCY</span>
      <span>BI-WEEKLY TECH SHOW</span>
    </header>

    <!-- 1. Hero + 交互迷你播放器 -->
    <section class="px-5 py-10 @3xl:px-10 space-y-5">
      <h1 class="text-3xl @3xl:text-5xl font-black tracking-tight">
        {{ isZh ? '聊给设计工程师听的前端、排版与系统构造。' : 'Conversations on Craft, Browsers, and Systems Design.' }}
      </h1>
      <div class="rounded-2xl border p-4 flex flex-wrap items-center justify-between gap-4" :class="dark ? 'border-indigo-500/30 bg-indigo-950/30' : 'border-indigo-200 bg-white'">
        <div>
          <div class="text-[11px] font-mono text-[#FB7185] font-bold">NOW LOADED · EP.{{ playingEp }}</div>
          <div class="text-sm font-bold mt-0.5">{{ episodes.find((e) => e.num === playingEp)?.title }}</div>
        </div>
        <button
          type="button"
          @click="isPlaying = !isPlaying"
          class="rounded-full px-5 py-2 text-xs font-bold cursor-pointer transition-colors"
          :class="isPlaying ? 'bg-[#FB7185] text-white' : 'bg-[#818CF8] text-white'"
        >
          {{ isPlaying ? (isZh ? '❚❚ 暂停收听' : '❚❚ Pause') : (isZh ? '▶ 立即试听' : '▶ Listen Now') }}
        </button>
      </div>
    </section>

    <!-- 2. 近期节目流 -->
    <section class="px-5 py-8 @3xl:px-10 border-t space-y-3" :class="dark ? 'border-slate-800' : 'border-slate-200'">
      <h2 class="text-lg font-bold">{{ isZh ? '精选单集列表' : 'Recent Episodes' }}</h2>
      <div class="space-y-2">
        <button
          v-for="ep in episodes"
          :key="ep.num"
          type="button"
          @click="playingEp = ep.num; isPlaying = true"
          class="w-full rounded-xl border p-3.5 flex items-center justify-between text-left cursor-pointer transition-colors"
          :class="[
            playingEp === ep.num ? 'border-[#FB7185]' : (dark ? 'border-slate-800' : 'border-slate-200'),
            dark ? 'bg-slate-900/60' : 'bg-white',
          ]"
        >
          <div class="flex items-center gap-3">
            <span class="font-mono text-xs text-[#818CF8] font-bold">#{{ ep.num }}</span>
            <span class="text-sm font-semibold">{{ ep.title }}</span>
          </div>
          <span class="text-xs font-mono opacity-65">{{ ep.dur }}</span>
        </button>
      </div>
    </section>

    <!-- 3. 收听平台外链与听众支持 -->
    <section class="px-5 py-6 @3xl:px-10 border-t flex flex-wrap justify-between items-center gap-3 text-xs" :class="dark ? 'border-slate-800' : 'border-slate-200'">
      <div class="flex flex-wrap gap-2 font-mono">
        <span class="rounded-lg border px-2.5 py-1 opacity-80">Apple Podcasts</span>
        <span class="rounded-lg border px-2.5 py-1 opacity-80">Spotify</span>
        <span class="rounded-lg border px-2.5 py-1 opacity-80">小宇宙 FM</span>
      </div>
      <span class="opacity-65">RSS Feed · Ad-Free Listener Club</span>
    </section>
  </div>
</template>
