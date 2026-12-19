<script setup lang="ts">
import { computed, ref } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 单页长卷模版 #81：Unix Man 手册全栈简历 (MAN(1) // FULLSTACK.1)
 * 风格特点：经典 POSIX man-page 终端手册排版 + 单路由纵向长卷结构（NAME / SYNOPSIS / OPTIONS / HISTORY / EXAMPLES / EXIT STATUS）
 */
const props = withDefaults(
  defineProps<{
    dark?: boolean
    locale?: SupportedLocale
    activePage?: string
  }>(),
  { dark: true, locale: 'zh-CN', activePage: 'main' },
)

const isZh = computed(() => props.locale === 'zh-CN')
const stackFilter = ref<'ALL' | 'FE' | 'BE' | 'OPS'>('ALL')
const slot = ref('Thu 14:30')
const invited = ref(false)
const exported = ref(false)

/** 内页平滑定位到底部锚点 */
const scrollToId = (id: string) => {
  const el = document.getElementById(id)
  if (el && typeof el.scrollIntoView === 'function') {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

const allFlags = computed(() => [
  { flag: '--vue3-ts', layer: 'FE', desc: isZh.value ? 'Vue 3 / React + TypeScript 严格模式与工程化架构' : 'Vue 3 / React + Strict TypeScript architectures' },
  { flag: '--go-fiber', layer: 'BE', desc: isZh.value ? 'Go / Node.js 高并发网关、gRPC 与分布式调度' : 'High-concurrency Go / Node.js APIs & gRPC services' },
  { flag: '--pg-redis', layer: 'BE', desc: isZh.value ? 'PostgreSQL 索引调优、Redis 缓存与 ClickHouse 统计' : 'PostgreSQL tuning, Redis Lua & ClickHouse analytics' },
  { flag: '--k8s-ci', layer: 'OPS', desc: isZh.value ? 'Docker Multi-stage、Kubernetes 与零停机蓝绿发布' : 'Docker, Kubernetes rollouts & GitHub Actions CI/CD' },
])

const visibleFlags = computed(() =>
  stackFilter.value === 'ALL' ? allFlags.value : allFlags.value.filter((f) => f.layer === stackFilter.value),
)
</script>

<template>
  <div
    class="@container min-h-full p-4 @xl:p-6 @3xl:p-8 font-mono transition-colors duration-300"
    :class="dark ? 'bg-[#090D0A] text-[#E2EFE6]' : 'bg-[#FAF8F2] text-[#1C241E]'"
  >
    <div
      class="mx-auto max-w-5xl rounded-2xl border-2 overflow-hidden shadow-xl"
      :class="dark ? 'border-emerald-500/35 bg-[#0E1410]' : 'border-[#D8D0BE] bg-white'"
    >
      <!-- Man-Page 顶栏（仅锚点导航，无多路由切页） -->
      <header
        class="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3 text-xs"
        :class="dark ? 'border-emerald-500/25 bg-[#090D0A]' : 'border-[#E5DEC9] bg-[#F2EDE0]'"
      >
        <span class="font-bold text-amber-500">FULLSTACK(1) // LIN WEI MANUAL</span>
        <nav class="flex flex-wrap gap-2 text-[11px]">
          <button type="button" @click="scrollToId('man-options')" class="hover:text-emerald-500 cursor-pointer">OPTIONS</button>
          <button type="button" @click="scrollToId('man-history')" class="hover:text-emerald-500 cursor-pointer">HISTORY</button>
          <button type="button" @click="scrollToId('man-hire')" class="text-emerald-500 font-bold cursor-pointer">HIRE(0)</button>
        </nav>
      </header>

      <!-- 1. NAME & SYNOPSIS 首屏 -->
      <section class="p-5 @3xl:p-8 border-b space-y-4" :class="dark ? 'border-emerald-500/20' : 'border-[#EAE4D3]'">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-0.5 text-[11px] font-bold text-emerald-500">
            ● {{ isZh ? '在看全栈 / 架构岗位 · 即时到岗' : 'EXIT 0 · OPEN TO STAFF FULL-STACK' }}
          </span>
          <span class="text-[11px] opacity-65">POSIX FULLSTACK · 7 YRS</span>
        </div>
        <h1 class="text-2xl @3xl:text-4xl font-black font-sans tracking-tight">
          {{ isZh ? '林维 (Wei Lin) — 全栈工程师手册页' : 'Wei Lin — Full-Stack Engineer Manpage' }}
        </h1>
        <div
          class="rounded-xl border p-4 text-xs leading-relaxed overflow-x-auto"
          :class="dark ? 'border-emerald-500/25 bg-black/50 text-emerald-300' : 'border-[#DDD4C0] bg-[#1E2923] text-emerald-300'"
        >
          <div class="text-amber-400 font-bold mb-1">SYNOPSIS</div>
          <code>$ ssh linwei@fullstack.dev --frontend="Vue3/TS" --backend="Go/Node" --db="Postgres"</code>
        </div>
        <div class="flex flex-wrap gap-2">
          <button
            type="button"
            @click="exported = true"
            class="rounded-lg px-4 py-2 text-xs font-bold cursor-pointer"
            :class="dark ? 'bg-emerald-500 text-slate-950' : 'bg-emerald-700 text-white'"
          >
            {{ exported ? (isZh ? '✓ 已生成 linwei_cv.pdf' : '✓ Exported linwei_cv.pdf') : (isZh ? '$ man --pdf > cv.pdf' : '$ export MANPATH=cv.pdf') }}
          </button>
        </div>
      </section>

      <!-- 2. OPTIONS / 技术栈参数筛选（页内过滤） -->
      <section id="man-options" class="p-5 @3xl:p-8 border-b space-y-4" :class="dark ? 'border-emerald-500/20' : 'border-[#EAE4D3]'">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h2 class="text-sm font-bold text-amber-500">OPTIONS (TECH STACK FLAGS)</h2>
          <div class="flex flex-wrap gap-1.5 text-[11px]">
            <button
              v-for="layer in (['ALL', 'FE', 'BE', 'OPS'] as const)"
              :key="layer"
              type="button"
              @click="stackFilter = layer"
              class="rounded px-2.5 py-1 font-bold cursor-pointer"
              :class="stackFilter === layer ? 'bg-emerald-500 text-slate-950' : 'border border-current/20 opacity-70'"
            >
              {{ layer }}
            </button>
          </div>
        </div>
        <div class="grid gap-3 @md:grid-cols-2 text-xs">
          <div
            v-for="item in visibleFlags"
            :key="item.flag"
            class="rounded-xl border p-3.5 space-y-1"
            :class="dark ? 'border-emerald-500/20 bg-black/35' : 'border-[#E2DAC5] bg-[#FAF8F2]'"
          >
            <div class="font-bold text-emerald-500">{{ item.flag }}</div>
            <p class="font-sans opacity-80">{{ item.desc }}</p>
          </div>
        </div>
      </section>

      <!-- 3. HISTORY / 纵览履历 -->
      <section id="man-history" class="p-5 @3xl:p-8 border-b space-y-3" :class="dark ? 'border-emerald-500/20' : 'border-[#EAE4D3]'">
        <h2 class="text-sm font-bold text-amber-500">HISTORY (EXPERIENCE LOG)</h2>
        <div class="space-y-3 text-xs font-sans">
          <div v-for="job in [
            { ver: 'v3.0 (2023—2026)', role: isZh ? '星云数科 · 资深全栈技术专家' : 'Nebula Cloud · Staff Full-Stack', desc: isZh ? '统一前端 Monorepo 与 Go 微服务编排引擎，P99 响应缩短 68%，研发部署效率翻倍。' : 'Unified Monorepo UI + Go orchestration plane, cutting P99 latency by 68%.' },
            { ver: 'v2.0 (2020—2023)', role: isZh ? '极光协同 · 高级全栈工程师' : 'Aurora Collab · Senior Full-Stack', desc: isZh ? '从零构建协同表格与 PostgreSQL 分片网关，服务 400+ 企业付费租户。' : 'Built multiplayer grid engine and sharded PostgreSQL gateway for 400+ tenants.' },
          ]" :key="job.ver" class="rounded-xl border p-4 space-y-1" :class="dark ? 'border-emerald-500/20 bg-black/30' : 'border-[#E2DAC5] bg-[#FAF8F2]'">
            <div class="font-mono text-[11px] text-amber-500 font-bold">{{ job.ver }}</div>
            <div class="font-bold text-sm">{{ job.role }}</div>
            <p class="opacity-80">{{ job.desc }}</p>
          </div>
        </div>
      </section>

      <!-- 4. EXAMPLES / 代表开源项目 + EXIT STATUS 预约区 -->
      <section id="man-hire" class="p-5 @3xl:p-8 space-y-5">
        <div class="grid gap-3 @md:grid-cols-2 text-xs">
          <div class="rounded-xl border p-4" :class="dark ? 'border-emerald-500/20 bg-black/35' : 'border-[#E2DAC5] bg-[#FAF8F2]'">
            <div class="flex justify-between font-bold"><span>pg-schema-diff</span><span class="text-amber-500">★ 2.1k · GO</span></div>
            <p class="font-sans opacity-75 mt-1">{{ isZh ? '零停机线上数据库结构校验与回滚工具。' : 'Zero-downtime Postgres migration & drift verifier CLI.' }}</p>
          </div>
          <div class="rounded-xl border p-4" :class="dark ? 'border-emerald-500/20 bg-black/35' : 'border-[#E2DAC5] bg-[#FAF8F2]'">
            <div class="flex justify-between font-bold"><span>vue-stream-table</span><span class="text-amber-500">★ 1.3k · TS</span></div>
            <p class="font-sans opacity-75 mt-1">{{ isZh ? '十万级虚拟滚动数据表组件，60fps 无卡顿。' : 'Virtual-scroll reactive data grid rendering 100k rows smoothly.' }}</p>
          </div>
        </div>

        <div class="rounded-xl border p-4 flex flex-wrap items-center justify-between gap-3 text-xs" :class="dark ? 'border-emerald-500/35 bg-emerald-950/20' : 'border-emerald-700/30 bg-emerald-50'">
          <div class="flex flex-wrap gap-1.5">
            <button v-for="s in ['Tue 10:30', 'Thu 14:30', 'Fri 17:00']" :key="s" type="button" @click="slot = s; invited = false" class="rounded px-2.5 py-1 border cursor-pointer" :class="slot === s ? 'border-emerald-500 text-emerald-500 font-bold' : 'opacity-65'">
              {{ s }}
            </button>
          </div>
          <button type="button" @click="invited = true" class="rounded-lg px-4 py-2 font-bold cursor-pointer" :class="invited ? 'bg-emerald-500 text-slate-950' : 'bg-amber-500 text-slate-950'">
            {{ invited ? (isZh ? `EXIT 0 · 已预约 ${slot} 沟通 ✓` : `EXIT 0 · Booked ${slot} ✓`) : `$ curl -X POST /hire?at="${slot}"` }}
          </button>
        </div>
      </section>
    </div>
  </div>
</template>
