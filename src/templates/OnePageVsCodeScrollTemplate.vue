<script setup lang="ts">
import { computed, ref } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 单页长卷模版 #82：VS Code 代码大纲极客简历 (PROFILE.TS // FULL SCROLL)
 * 风格特点：VS Code / GitHub Dark IDE 语法高亮美学 + 单页从上到下依次浏览 TS 名片、依赖清单、Git Diff 业绩与内嵌终端邀约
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
const depGroup = ref<'runtime' | 'infra'>('runtime')
const copiedSnippet = ref(false)
const slotBooked = ref(false)

const tsObject = computed(() =>
  isZh.value
    ? `export const engineer: StaffFullStack = {\n  name: "苏瑾 (Jin Su)",\n  experience: "6 年全栈架构",\n  stack: ["Vue 3", "TypeScript", "Go", "PostgreSQL"],\n  available: true,\n};`
    : `export const engineer: StaffFullStack = {\n  name: "Jin Su",\n  experience: "6 Yrs Full-Stack Architecture",\n  stack: ["Vue 3", "TypeScript", "Go", "PostgreSQL"],\n  available: true,\n};`,
)
</script>

<template>
  <div
    class="@container min-h-full p-4 @xl:p-6 @3xl:p-8 font-mono transition-colors duration-300"
    :class="dark ? 'bg-[#0D1117] text-slate-200' : 'bg-[#F6F8FA] text-slate-900'"
  >
    <div
      class="mx-auto max-w-5xl rounded-2xl border overflow-hidden shadow-xl"
      :class="dark ? 'border-slate-800 bg-[#161B22]' : 'border-slate-300 bg-white'"
    >
      <!-- IDE 顶部文件路径条 -->
      <header
        class="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5 text-xs"
        :class="dark ? 'border-slate-800 bg-[#0D1117]' : 'border-slate-200 bg-slate-100'"
      >
        <div class="flex items-center gap-2">
          <span class="font-bold text-sky-500">src / cv / jin_su_fullstack.ts</span>
          <span class="rounded bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-500">TS 5.9 · NO ERRORS</span>
        </div>
        <span class="text-[11px] opacity-65">{{ isZh ? '单页大纲连续阅读' : 'SINGLE SCROLL BUFFER' }}</span>
      </header>

      <!-- 1. Hero：TS Profile 声明 + 自我介绍 -->
      <section class="p-5 @3xl:p-8 border-b grid gap-6 @3xl:grid-cols-12 items-center" :class="dark ? 'border-slate-800' : 'border-slate-200'">
        <div class="@3xl:col-span-6 space-y-3">
          <div class="inline-block rounded border px-2.5 py-0.5 text-[10px] font-bold text-sky-400 border-sky-500/30 bg-sky-500/10">
            &lt;FullStackDeveloper status="OPEN" /&gt;
          </div>
          <h1 class="text-2xl @3xl:text-4xl font-black font-sans">{{ isZh ? '苏瑾 (Jin Su)' : 'Jin Su' }}</h1>
          <p class="text-xs @3xl:text-sm font-sans opacity-80 leading-relaxed">
            {{ isZh ? '专注于高性能设计系统、前后端全链路架构与 AI 工具链开发，在多个百万日活产品中兼任前端架构与后端核心模块负责人。' : 'Shipping resilient full-stack products spanning high-craft Vue 3 UI architectures and low-latency Go backend services.' }}
          </p>
          <button
            type="button"
            @click="copiedSnippet = true"
            class="rounded-lg px-4 py-2 text-xs font-bold cursor-pointer"
            :class="copiedSnippet ? 'bg-emerald-500 text-slate-950' : 'bg-sky-500 text-white'"
          >
            {{ copiedSnippet ? (isZh ? '✓ 已复制 TS 名片配置' : '✓ Copied Profile Snippet') : (isZh ? '复制 Candidate.ts 配置' : 'Copy Candidate.ts') }}
          </button>
        </div>
        <div class="@3xl:col-span-6 min-w-0">
          <pre class="rounded-xl border p-4 text-[11px] @3xl:text-xs overflow-x-auto leading-relaxed" :class="dark ? 'border-slate-800 bg-[#0D1117] text-sky-300' : 'border-slate-200 bg-slate-900 text-sky-300'"><code>{{ tsObject }}</code></pre>
        </div>
      </section>

      <!-- 2. package.json 依赖检视器 -->
      <section class="p-5 @3xl:p-8 border-b space-y-4" :class="dark ? 'border-slate-800' : 'border-slate-200'">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h2 class="text-sm font-bold text-violet-400">package.json // CORE DEPENDENCIES</h2>
          <div class="inline-flex rounded-lg border p-0.5 text-[11px]" :class="dark ? 'border-slate-700' : 'border-slate-300'">
            <button type="button" @click="depGroup = 'runtime'" class="px-2.5 py-1 rounded cursor-pointer" :class="depGroup === 'runtime' ? 'bg-sky-500 text-white font-bold' : 'opacity-70'">
              dependencies
            </button>
            <button type="button" @click="depGroup = 'infra'" class="px-2.5 py-1 rounded cursor-pointer" :class="depGroup === 'infra' ? 'bg-sky-500 text-white font-bold' : 'opacity-70'">
              infraDependencies
            </button>
          </div>
        </div>
        <div class="grid gap-3 @md:grid-cols-4 text-xs">
          <div
            v-for="pkg in depGroup === 'runtime'
              ? ['vue ^3.5 (Mastery)', 'typescript ^5.9 (Strict)', 'golang ^1.24 (Microservices)', 'postgresql 17 (Tuning)']
              : ['docker / k8s (Rollout)', 'vitest (95% Coverage)', 'redis-cluster (Caching)', 'github-actions (CI/CD)']"
            :key="pkg"
            class="rounded-xl border px-3 py-2.5 font-semibold"
            :class="dark ? 'border-slate-800 bg-[#0D1117]' : 'border-slate-200 bg-slate-50'"
          >
            {{ pkg }}
          </div>
        </div>
      </section>

      <!-- 3. Git Diff 工作履历成果对比 -->
      <section class="p-5 @3xl:p-8 border-b space-y-3" :class="dark ? 'border-slate-800' : 'border-slate-200'">
        <h2 class="text-sm font-bold text-emerald-500">git diff --stat // SHIPPED IMPACT</h2>
        <div class="space-y-3 text-xs">
          <div class="rounded-xl border p-4 space-y-1.5" :class="dark ? 'border-emerald-500/25 bg-emerald-950/15' : 'border-emerald-200 bg-emerald-50/70'">
            <div class="font-bold font-sans text-sm">{{ isZh ? '字节跳动风格工具团队 · 高级全栈工程师 (2023—2026)' : 'ForgeLabs Cloud · Senior Full-Stack (2023—2026)' }}</div>
            <div class="text-emerald-500">+ {{ isZh ? '重构企业工作台渲染流 + Go BFF 聚合层，首屏 LCP 2.8s -> 0.9s (-67%)' : 'Rebuilt workspace UI + Go BFF layer, improving LCP 2.8s -> 0.9s (-67%)' }}</div>
            <div class="text-emerald-500">+ {{ isZh ? '建设 40+ 组件设计系统与自动化视觉回归测试，团队交付速率提升 42%' : 'Engineered 40-component design system & visual regression pipeline (+42% velocity)' }}</div>
          </div>
          <div class="rounded-xl border p-4 space-y-1.5" :class="dark ? 'border-slate-800 bg-[#0D1117]' : 'border-slate-200 bg-slate-50'">
            <div class="font-bold font-sans text-sm">{{ isZh ? '奇点智能 SaaS · 全栈开发工程师 (2020—2023)' : 'Singularity SaaS · Full-Stack Engineer (2020—2023)' }}</div>
            <div class="text-sky-400">+ {{ isZh ? '负责多人实时协同画板、计费引擎以及 PostgreSQL 租户隔离系统落地' : 'Shipped multiplayer canvas, Stripe metering engine & Postgres multi-tenant ACLs' }}</div>
          </div>
        </div>
      </section>

      <!-- 4. 底部嵌入式 IDE 终端预约条 -->
      <section class="p-5 @3xl:p-6 flex flex-wrap items-center justify-between gap-3 text-xs" :class="dark ? 'bg-[#0D1117]' : 'bg-slate-900 text-slate-100'">
        <div class="flex items-center gap-2">
          <span class="text-emerald-400 font-bold">TERMINAL &gt;</span>
          <span>{{ isZh ? '所有单测通过 · 欢迎随时发起技术面试邀约' : 'All 94 checks passing · Ready for technical interview' }}</span>
        </div>
        <button
          type="button"
          @click="slotBooked = true"
          class="rounded-lg px-4 py-2 font-bold cursor-pointer"
          :class="slotBooked ? 'bg-emerald-500 text-slate-950' : 'bg-sky-500 text-white'"
        >
          {{ slotBooked ? (isZh ? '✓ 面试邀约指令已发送 (exit 0)' : '✓ Invite Dispatched (exit 0)') : (isZh ? '$ pnpm run schedule-chat' : '$ pnpm run schedule-chat') }}
        </button>
      </section>
    </div>
  </div>
</template>
