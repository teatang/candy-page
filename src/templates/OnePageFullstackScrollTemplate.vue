<script setup lang="ts">
import { computed, ref } from 'vue'

/**
 * 单页长卷模版 #79：全栈架构师一页式长卷简历 (HaoChen Full-Stack One-Pager CV)
 * 特点：专为技术求职打造的无标签页一镜到底简历，HR 从上至下一次性看完技术栈、大厂履历时间轴与代表架构成就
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
const copiedEmail = ref(false)
</script>

<template>
  <div
    class="@container min-h-full transition-colors duration-300 font-sans"
    :class="dark ? 'bg-[#0A0F1A] text-slate-100' : 'bg-[#F8FAFC] text-slate-900'"
  >
    <!-- 1. 顶部身份速览 Hero -->
    <section class="px-5 py-10 @3xl:px-10 border-b space-y-4" :class="dark ? 'border-slate-800' : 'border-slate-200'">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span class="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-[11px] font-mono text-emerald-400">
          ● {{ isZh ? '开放高级全栈 / 架构师职位 · 随时到岗' : 'OPEN TO STAFF FULL-STACK ROLES' }}
        </span>
        <span class="font-mono text-xs opacity-65">8 YRS EXP · SHANGHAI / REMOTE</span>
      </div>
      <h1 class="text-3xl @3xl:text-5xl font-extrabold tracking-tight">
        {{ isZh ? '陈浩 · Senior Full-Stack Architect' : 'Hao Chen · Staff Full-Stack Engineer' }}
      </h1>
      <p class="text-sm opacity-80 max-w-2xl leading-relaxed">
        {{ isZh ? '深耕 Vue 3 / TypeScript 前端工程化与 Go / Rust 高并发微服务架构。此简历采用 HR 最喜爱的“单页到底长卷”设计，无需来回点击即可完整阅览全部履历。' : '8+ years shipping scalable TypeScript/Vue 3 frontends and high-throughput Go/Rust distributed backends—formatted as a single scannable vertical CV.' }}
      </p>
    </section>

    <!-- 2. 核心全栈技术矩阵 -->
    <section class="px-5 py-8 @3xl:px-10 border-b grid gap-3 @md:grid-cols-3 text-xs" :class="dark ? 'border-slate-800' : 'border-slate-200'">
      <div class="rounded-xl border p-4 space-y-1.5" :class="dark ? 'border-slate-800 bg-slate-900/70' : 'border-slate-200 bg-white'">
        <div class="font-mono text-sky-400 font-bold">FRONTEND &amp; DESIGN</div>
        <p class="opacity-80">Vue 3, React, TypeScript, Vite, Tailwind CSS v4, WebGPU</p>
      </div>
      <div class="rounded-xl border p-4 space-y-1.5" :class="dark ? 'border-slate-800 bg-slate-900/70' : 'border-slate-200 bg-white'">
        <div class="font-mono text-emerald-400 font-bold">BACKEND &amp; STORAGE</div>
        <p class="opacity-80">Go, Rust, Node.js, PostgreSQL, Redis, Kafka, gRPC</p>
      </div>
      <div class="rounded-xl border p-4 space-y-1.5" :class="dark ? 'border-slate-800 bg-slate-900/70' : 'border-slate-200 bg-white'">
        <div class="font-mono text-violet-400 font-bold">INFRA &amp; CLOUD</div>
        <p class="opacity-80">Kubernetes, Docker, Terraform, GitHub Actions, OpenTelemetry</p>
      </div>
    </section>

    <!-- 3. 纵向工作履历与上线代表作 -->
    <section class="px-5 py-8 @3xl:px-10 border-b space-y-4" :class="dark ? 'border-slate-800' : 'border-slate-200'">
      <h2 class="text-base font-bold">{{ isZh ? '工作履历与核心系统成就（按时间倒序）' : 'Chronological Experience & Shipped Systems' }}</h2>
      <div class="space-y-4 border-l-2 border-sky-500/60 pl-4 text-xs">
        <div>
          <div class="flex justify-between font-bold text-sm">
            <span>{{ isZh ? '云原生基础设施团队 · 主导架构师' : 'CloudScale Infra · Staff Full-Stack Architect' }}</span>
            <span class="font-mono text-sky-400">2023 — PRESENT</span>
          </div>
          <p class="opacity-75 mt-1 leading-relaxed">
            {{ isZh ? '主导重构实时可观测性控制台与边缘网关调度服务，端到端 P99 延迟由 380ms 降至 42ms，支撑日均 12 亿次 API 路由。' : 'Led end-to-end rewrite of observability console and Go edge router, reducing P99 latency from 380ms to 42ms across 1.2B daily requests.' }}
          </p>
        </div>
        <div>
          <div class="flex justify-between font-bold text-sm">
            <span>{{ isZh ? '星辰协同 SaaS · 资深全栈工程师' : 'NovaDocs SaaS · Senior Full-Stack Engineer' }}</span>
            <span class="font-mono opacity-65">2020 — 2023</span>
          </div>
          <p class="opacity-75 mt-1 leading-relaxed">
            {{ isZh ? '从零构建 CRDT 多人实时协同文档引擎与插件沙箱市场，月活跃团队突破 65,000+。' : 'Architected multiplayer CRDT rich-text engine and sandboxed plugin runtime serving 65k+ active teams.' }}
          </p>
        </div>
      </div>
    </section>

    <!-- 4. 快捷联系尾栏 -->
    <section class="px-5 py-6 @3xl:px-10 flex flex-wrap justify-between items-center gap-3 text-xs">
      <div class="font-mono opacity-75">GitHub: @haochen-arch · B.S. Computer Science</div>
      <button
        type="button"
        @click="copiedEmail = true"
        class="rounded-xl px-4 py-2 font-bold cursor-pointer transition-colors"
        :class="copiedEmail ? 'bg-emerald-500 text-white' : 'bg-sky-500 text-slate-950'"
      >
        {{ copiedEmail ? (isZh ? '✓ 已复制投递邮箱 haochen@dev.io' : '✓ Copied haochen@dev.io') : (isZh ? '一键复制邮箱安排面试' : 'Copy Interview Email') }}
      </button>
    </section>
  </div>
</template>
