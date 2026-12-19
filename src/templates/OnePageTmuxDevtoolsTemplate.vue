<script setup lang="ts">
import { computed, ref } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 单页长卷模版 #84：Tmux 多窗格全栈工作台简历 (TMUX // SESSION:CV)
 * 风格特点：多窗格 Tmux 极客工作区从上到下顺序排布，内置 SQL 技能查询过滤与 SSH 握手面试确认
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
const sqlWhere = ref<'ALL' | 'FRONTEND' | 'BACKEND'>('ALL')
const topic = ref<'arch' | 'frontend' | 'coding'>('arch')
const connected = ref(false)

const skillRows = computed(() => [
  { layer: 'FRONTEND', name: 'Vue 3 / React / TypeScript', years: '6 yrs', level: 'Master' },
  { layer: 'FRONTEND', name: 'Tailwind v4 / Vite / Vitest', years: '5 yrs', level: 'Expert' },
  { layer: 'BACKEND', name: 'Go / Node.js / gRPC / REST', years: '6 yrs', level: 'Master' },
  { layer: 'BACKEND', name: 'PostgreSQL / Redis / Docker / K8s', years: '5 yrs', level: 'Expert' },
])

const queryResult = computed(() =>
  sqlWhere.value === 'ALL' ? skillRows.value : skillRows.value.filter((r) => r.layer === sqlWhere.value),
)
</script>

<template>
  <div
    class="@container min-h-full p-4 @xl:p-6 @3xl:p-8 font-mono transition-colors duration-300"
    :class="dark ? 'bg-[#0F111A] text-[#E2E8F0]' : 'bg-[#FAF5E8] text-[#1E293B]'"
  >
    <div
      class="mx-auto max-w-5xl rounded-2xl border-2 overflow-hidden shadow-2xl"
      :class="dark ? 'border-[#3B4261] bg-[#161926]' : 'border-[#D9CEB8] bg-[#FFFDF7]'"
    >
      <!-- Tmux 状态绿顶条 -->
      <header class="px-4 py-2 text-xs font-bold flex flex-wrap justify-between gap-2 bg-[#82AAFF] text-[#0F111A]">
        <span>[tmux] 0:fullstack-cv* &nbsp; 1:sql-skills &nbsp; 2:git-log</span>
        <span>{{ isZh ? '周子昂 (Ziang Zhou) · 在看新机会' : 'Ziang Zhou · Open to Offers' }}</span>
      </header>

      <!-- 窗格 01：Whoami & 架构概述 -->
      <section class="p-5 @3xl:p-8 border-b space-y-4" :class="dark ? 'border-[#2D334D]' : 'border-[#E6DEC8]'">
        <div class="text-[11px] font-bold text-[#C3E88D]">pane 01 // $ cat ~/profile.json</div>
        <h1 class="text-2xl @3xl:text-4xl font-black font-sans">
          {{ isZh ? '周子昂 · 端到端全栈架构工程师' : 'Ziang Zhou · End-to-End Full-Stack Architect' }}
        </h1>
        <p class="text-xs @3xl:text-sm font-sans opacity-80 max-w-2xl leading-relaxed">
          {{ isZh ? '6 年互联网高并发 SaaS 与 AI 应用全栈研发经验。从数据库分库分表到交互式设计系统均可独立闭环交付。' : '6 years engineering scalable SaaS backends and polished TypeScript UIs from database schema to design tokens.' }}
        </p>
      </section>

      <!-- 窗格 02：交互式 SQL 技能查询 -->
      <section class="p-5 @3xl:p-8 border-b space-y-4" :class="dark ? 'border-[#2D334D]' : 'border-[#E6DEC8]'">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="text-xs font-bold text-[#FFCB6B]">
            SELECT * FROM skills WHERE layer = '{{ sqlWhere }}';
          </div>
          <div class="flex gap-1.5 text-[11px]">
            <button
              v-for="w in (['ALL', 'FRONTEND', 'BACKEND'] as const)"
              :key="w"
              type="button"
              @click="sqlWhere = w"
              class="rounded px-2.5 py-1 font-bold cursor-pointer"
              :class="sqlWhere === w ? 'bg-[#C3E88D] text-[#0F111A]' : 'border border-current/25 opacity-75'"
            >
              {{ w }}
            </button>
          </div>
        </div>
        <div class="grid gap-2.5 @md:grid-cols-2 text-xs">
          <div v-for="row in queryResult" :key="row.name" class="rounded-xl border p-3 flex justify-between items-center" :class="dark ? 'border-[#2D334D] bg-[#0F111A]' : 'border-[#E6DEC8] bg-[#FAF5E8]'">
            <span>{{ row.name }}</span>
            <span class="font-bold text-[#82AAFF]">{{ row.years }} · {{ row.level }}</span>
          </div>
        </div>
      </section>

      <!-- 窗格 03：Git Log 纵览职业历程 -->
      <section class="p-5 @3xl:p-8 border-b space-y-3" :class="dark ? 'border-[#2D334D]' : 'border-[#E6DEC8]'">
        <div class="text-xs font-bold text-[#C3E88D]">pane 03 // $ git log --graph --oneline</div>
        <div class="space-y-3 text-xs font-sans">
          <div v-for="c in [
            { hash: '9c81f40', tag: 'HEAD -> main', title: isZh ? '智算云智 · 核心全栈技术负责人 (2023—2026)' : 'ComputeIQ · Principal Full-Stack (2023—2026)', desc: isZh ? '统筹 Web 控制台与流式推理 API 网关研发，支撑 3,000+ 开发者团队日常部署。' : 'Led web console & streaming API gateway serving 3k+ developer teams.' },
            { hash: '3e21b07', tag: 'v2.4', title: isZh ? '清风数据 · 高级全栈工程师 (2020—2023)' : 'BreezeData · Senior Full-Stack (2020—2023)', desc: isZh ? '搭建可插拔 ETL 数据画布与自动化测试平台，线上故障率降低 74%。' : 'Built pluggable ETL canvas and E2E CI runner, reducing regressions by 74%.' },
          ]" :key="c.hash" class="border-l-2 border-[#82AAFF] pl-4 space-y-1">
            <div class="font-mono text-[11px] text-[#FFCB6B]">* {{ c.hash }} ({{ c.tag }})</div>
            <div class="font-bold text-sm">{{ c.title }}</div>
            <p class="opacity-75">{{ c.desc }}</p>
          </div>
        </div>
      </section>

      <!-- 窗格 04：SSH 面试话题选择与直连确认 -->
      <section class="p-5 @3xl:p-6 flex flex-wrap items-center justify-between gap-3 text-xs" :class="dark ? 'bg-[#0F111A]' : 'bg-[#F0E9D8]'">
        <div class="flex flex-wrap items-center gap-2">
          <span class="font-bold text-[#82AAFF]">{{ isZh ? '约定首轮技术探讨主题:' : 'Interview Focus:' }}</span>
          <button v-for="tp in (['arch', 'frontend', 'coding'] as const)" :key="tp" type="button" @click="topic = tp; connected = false" class="rounded px-2.5 py-1 border uppercase cursor-pointer" :class="topic === tp ? 'border-[#C3E88D] text-[#C3E88D] font-bold' : 'opacity-65'">
            {{ tp }}
          </button>
        </div>
        <button
          type="button"
          @click="connected = true"
          class="rounded-lg px-4 py-2 font-bold cursor-pointer"
          :class="connected ? 'bg-[#C3E88D] text-[#0F111A]' : 'bg-[#82AAFF] text-[#0F111A]'"
        >
          {{ connected ? (isZh ? `✓ SSH 握手成功 · 已预约 ${topic} 探讨` : `✓ SSH Connected · ${topic} Session Ready`) : `$ ssh ziang@dev --topic=${topic}` }}
        </button>
      </section>
    </div>
  </div>
</template>
