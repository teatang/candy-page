<script setup lang="ts">
import { computed, ref } from 'vue'

/**
 * 单页长卷模版 #75：全球 48 小时开源黑客松 (HackOrbit 48H Global Hackathon)
 * 特点：酸性青柠配赛博紫暗黑，单页从上到下直接列出奖金池、4 大赛题赛道、48 小时赛程表与团队组队报名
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
const selectedTrack = ref(0)
const registered = ref(false)
</script>

<template>
  <div
    class="@container min-h-full transition-colors duration-300 font-mono"
    :class="dark ? 'bg-[#09090B] text-zinc-100' : 'bg-[#F4F4F5] text-zinc-900'"
  >
    <header class="px-5 py-3.5 border-b flex justify-between items-center text-xs" :class="dark ? 'border-zinc-800' : 'border-zinc-300'">
      <span class="font-bold text-[#A3E635]">&lt;HACKORBIT_48H /&gt;</span>
      <span class="text-[#A855F7] font-bold">PRIZE POOL: $100,000</span>
    </header>

    <!-- 1. Hero -->
    <section class="px-5 py-10 @3xl:px-10 space-y-4 font-sans">
      <div class="inline-block rounded border border-[#A3E635]/50 bg-[#A3E635]/10 px-2.5 py-0.5 text-[11px] font-mono text-[#A3E635] font-bold">
        48H NON-STOP OPEN SOURCE BUILDATHON
      </div>
      <h1 class="text-3xl @3xl:text-5xl font-black tracking-tight">
        {{ isZh ? '用两天两夜，把你的荒诞创意写进主分支。' : 'Ship Something Wild in 48 Uninterrupted Hours.' }}
      </h1>
      <p class="text-sm opacity-75 max-w-xl">
        {{ isZh ? '无任何复杂跳转子菜单——一页到底看清四大赛道奖金、评审标准、夜间披萨补给时间与快速组队按钮。' : 'No multi-page maze. Scroll down directly for tracks, judging rubric, runbook schedule, and instant team registration.' }}
      </p>
    </section>

    <!-- 2. 四大赛道选择 -->
    <section class="px-5 py-8 @3xl:px-10 border-t font-sans space-y-4" :class="dark ? 'border-zinc-800' : 'border-zinc-300'">
      <h2 class="text-lg font-bold">{{ isZh ? '四大赛题赛道（点击查看奖励池）' : '4 Open-Source Challenge Tracks' }}</h2>
      <div class="grid gap-3 @md:grid-cols-4 text-xs">
        <button
          v-for="(t, idx) in [
            { tag: 'AI AGENTS', prize: '$35K', desc: isZh ? '本地端侧工作流自治智能体' : 'Autonomous Local-First Agents' },
            { tag: 'DEVTOOLS', prize: '$25K', desc: isZh ? '极速 CLI 与编译性能可视化' : 'Next-Gen CLI & Perf Profilers' },
            { tag: 'WEBGPU', prize: '$20K', desc: isZh ? '浏览器零插件 60fps 渲染引擎' : 'Browser Native Shader Worlds' },
            { tag: 'CLIMATE', prize: '$20K', desc: isZh ? '开放环境传感器与碳账本数据' : 'Open Grid & Carbon Telemetry' },
          ]"
          :key="t.tag"
          type="button"
          @click="selectedTrack = idx"
          class="text-left rounded-xl border p-3.5 cursor-pointer transition-all"
          :class="[
            selectedTrack === idx ? 'border-[#A3E635] ring-1 ring-[#A3E635]' : (dark ? 'border-zinc-800' : 'border-zinc-300'),
            dark ? 'bg-zinc-900' : 'bg-white',
          ]"
        >
          <div class="font-mono font-bold text-[#A3E635]">{{ t.tag }}</div>
          <div class="text-base font-black mt-1">{{ t.prize }}</div>
          <p class="opacity-70 mt-1">{{ t.desc }}</p>
        </button>
      </div>
    </section>

    <!-- 3. 赛程与立即锁位 -->
    <section class="px-5 py-8 @3xl:px-10 border-t font-sans flex flex-col @md:flex-row justify-between items-start @md:items-center gap-4" :class="dark ? 'border-zinc-800' : 'border-zinc-300'">
      <div class="text-xs space-y-1">
        <div class="font-bold">{{ isZh ? 'FRI 19:00 开营组队 → SAT 23:00 午夜导师答疑 → SUN 17:00 Demo Day 路演' : 'FRI 19:00 Kickoff → SAT Mentor Office Hours → SUN 17:00 Live Demos' }}</div>
        <div class="opacity-65">{{ isZh ? '提供免费 AWS/Cloudflare 算力券及全天候现磨咖啡。' : 'Free compute credits & 24/7 espresso bar for all hackers.' }}</div>
      </div>
      <button
        type="button"
        @click="registered = !registered"
        class="rounded-xl px-5 py-2.5 text-xs font-black font-mono cursor-pointer shrink-0"
        :class="registered ? 'bg-[#A855F7] text-white' : 'bg-[#A3E635] text-black'"
      >
        {{ registered ? (isZh ? '✓ 参赛席位已激活' : '✓ Hacker Pass Claimed') : (isZh ? '立即免费组队报名' : 'Claim Hacker Pass') }}
      </button>
    </section>
  </div>
</template>
