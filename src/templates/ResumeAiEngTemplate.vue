<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 55：AI 与大模型全栈工程师主页 (AGENT_ENGINEER // AI)
 * 风格流派：赛博实验室暗黑玻璃风、Agent 评测对比柱图与模型路由实战
 * 包含 4 个可浏览网页：AI 履历 (bio)、智能体作品 (agents)、评测基准 (benchmarks)、团队直连 (connect)
 */
const props = defineProps<{ dark: boolean; locale: SupportedLocale; activePage?: string }>()
const emit = defineEmits<{ (e: 'update:activePage', page: string): void }>()
const page = ref(props.activePage || 'bio')
watch(() => props.activePage, (v) => { if (v) page.value = v })
const goPage = (id: string) => { page.value = id; emit('update:activePage', id) }

const evalMode = ref<'optimized' | 'baseline'>('optimized')
const roleTarget = ref('AI Agent')
const pingSent = ref(false)

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        brand: 'AGENT_ENGINEER // 沈星河',
        nav: [
          { id: 'bio', label: 'AI 履历' },
          { id: 'agents', label: '智能体作品' },
          { id: 'benchmarks', label: '评测基准' },
          { id: 'connect', label: '团队直连' },
        ],
        badge: 'LLM & MULTI-AGENT 应用工程师 · 4 年全栈经验',
        title: '构建高准确率、低延迟的生产级 AI Agent 系统',
        desc: '精通 Tool-Use 编排、混合检索 RAG 与流式交互前端，主导过日均百万次调用的企业级 AI Copilot。',
        scorecards: [
          { label: '工具调用准确率', val: '94.2%' },
          { label: 'Token 成本降幅', val: '-62%' },
          { label: '首字响应延迟', val: '290ms' },
        ],
        agents: [
          { name: 'AutoReviewer 代码审查智能体', stack: 'TypeScript · AST · Claude/Gemini', note: '自动定位 PR 安全隐患并生成可一键采纳的 Patch，采纳率 78%。' },
          { name: 'HybridRAG 企业知识库助手', stack: 'BM25 + Dense Vector · Rerank', note: '百万级技术文档召回准确率从 68% 提升至 93%。' },
        ],
        bench: {
          optimized: [
            { label: '任务完成率', pct: 94 },
            { label: '幻觉抑制率', pct: 91 },
            { label: '缓存命中率', pct: 86 },
          ],
          baseline: [
            { label: '任务完成率', pct: 64 },
            { label: '幻觉抑制率', pct: 58 },
            { label: '缓存命中率', pct: 22 },
          ],
        },
        pingBtn: pingSent.value ? `已收到 ${roleTarget.value} 岗位直连邀约 ✓` : `邀请沟通 ${roleTarget.value} 岗位`,
      }
    : {
        brand: 'AGENT_ENGINEER // XINGHE SHEN',
        nav: [
          { id: 'bio', label: 'AI Profile' },
          { id: 'agents', label: 'Agents' },
          { id: 'benchmarks', label: 'Benchmarks' },
          { id: 'connect', label: 'Connect' },
        ],
        badge: 'LLM & MULTI-AGENT ENGINEER · 4 YRS EXP',
        title: 'Shipping High-Accuracy, Low-Latency Production AI Agents',
        desc: 'Expertise in Tool-Use orchestration, hybrid RAG pipelines, and streaming generative UIs serving 1M+ daily runs.',
        scorecards: [
          { label: 'Tool-Call Accuracy', val: '94.2%' },
          { label: 'Token Cost Cut', val: '-62%' },
          { label: 'Time to First Token', val: '290ms' },
        ],
        agents: [
          { name: 'AutoReviewer PR Agent', stack: 'TypeScript · AST · Tool-Use', note: 'Detects security regressions and proposes one-click patches (78% merge rate).' },
          { name: 'HybridRAG Knowledge Engine', stack: 'BM25 + Vector · Cross-Encoder', note: 'Boosted retrieval precision from 68% to 93% across 1M+ docs.' },
        ],
        bench: {
          optimized: [
            { label: 'Task Pass Rate', pct: 94 },
            { label: 'Hallucination Guard', pct: 91 },
            { label: 'Prompt Cache Hit', pct: 86 },
          ],
          baseline: [
            { label: 'Task Pass Rate', pct: 64 },
            { label: 'Hallucination Guard', pct: 58 },
            { label: 'Prompt Cache Hit', pct: 22 },
          ],
        },
        pingBtn: pingSent.value ? `Ping Sent for ${roleTarget.value} Role ✓` : `Connect for ${roleTarget.value} Role`,
      },
)
</script>

<template>
  <div
    :class="[
      '@container relative min-h-[580px] w-full overflow-hidden p-4 @xl:p-6 @3xl:p-8 transition-colors duration-300',
      dark ? 'bg-[#090814] text-slate-100' : 'bg-gradient-to-br from-violet-50 via-cyan-50 to-white text-slate-900',
    ]"
  >
    <div class="pointer-events-none absolute -top-20 right-1/4 h-72 w-72 rounded-full bg-violet-600/20 blur-3xl" />

    <div class="relative z-10 mx-auto max-w-5xl space-y-6">
      <header class="flex flex-wrap items-center justify-between gap-2 rounded-2xl border p-3 backdrop-blur-xl" :class="dark ? 'border-white/10 bg-white/[0.05]' : 'border-white bg-white/80 shadow-xs'">
        <button type="button" @click="goPage('bio')" class="font-mono text-xs @3xl:text-sm font-black text-violet-500 cursor-pointer">✦ {{ copy.brand }}</button>
        <nav class="flex flex-wrap gap-1 text-xs font-semibold">
          <button v-for="item in copy.nav" :key="item.id" type="button" @click="goPage(item.id)" class="rounded-xl px-3 py-1 cursor-pointer" :class="page === item.id ? 'bg-gradient-to-r from-violet-500 to-cyan-500 text-white' : 'opacity-70 hover:opacity-100'">
            {{ item.label }}
          </button>
        </nav>
      </header>

      <div v-if="page === 'bio'" class="space-y-6">
        <div class="rounded-3xl border p-6 @3xl:p-8 backdrop-blur-xl space-y-4" :class="dark ? 'border-white/10 bg-white/[0.05]' : 'border-white bg-white/80 shadow-lg'">
          <span class="inline-block rounded-full bg-violet-500/15 px-3 py-1 text-[11px] font-bold text-violet-400">{{ copy.badge }}</span>
          <h1 class="text-2xl @xl:text-4xl font-extrabold leading-tight">{{ copy.title }}</h1>
          <p class="text-xs @3xl:text-sm opacity-80 leading-relaxed max-w-2xl">{{ copy.desc }}</p>
        </div>
        <div class="grid grid-cols-1 @2xl:grid-cols-3 gap-4">
          <div v-for="sc in copy.scorecards" :key="sc.label" class="rounded-2xl border p-5 backdrop-blur-md" :class="dark ? 'border-white/10 bg-white/[0.05]' : 'border-white bg-white/80'">
            <div class="text-xs opacity-65">{{ sc.label }}</div>
            <div class="mt-1 text-3xl font-black font-mono text-cyan-500">{{ sc.val }}</div>
          </div>
        </div>
      </div>

      <div v-else-if="page === 'agents'" class="grid grid-cols-1 @2xl:grid-cols-2 gap-4">
        <div v-for="ag in copy.agents" :key="ag.name" class="rounded-2xl border p-5 space-y-2 backdrop-blur-md" :class="dark ? 'border-white/10 bg-white/[0.05]' : 'border-white bg-white/85'">
          <div class="font-mono text-[11px] text-cyan-500 font-bold">{{ ag.stack }}</div>
          <div class="text-base font-bold">{{ ag.name }}</div>
          <p class="text-xs opacity-80 leading-relaxed">{{ ag.note }}</p>
        </div>
      </div>

      <div v-else-if="page === 'benchmarks'" class="rounded-2xl border p-6 space-y-4 backdrop-blur-md" :class="dark ? 'border-white/10 bg-white/[0.05]' : 'border-white bg-white/85'">
        <div class="flex flex-wrap justify-between items-center gap-2">
          <span class="text-sm font-bold">EVAL SUITE · 500 PROD CASES</span>
          <div class="flex gap-1.5 text-xs">
            <button type="button" @click="evalMode = 'optimized'" class="rounded-full px-3 py-1 font-bold cursor-pointer" :class="evalMode === 'optimized' ? 'bg-cyan-500 text-slate-950' : dark ? 'bg-white/10' : 'bg-slate-100'">Optimized</button>
            <button type="button" @click="evalMode = 'baseline'" class="rounded-full px-3 py-1 font-bold cursor-pointer" :class="evalMode === 'baseline' ? 'bg-violet-500 text-white' : dark ? 'bg-white/10' : 'bg-slate-100'">Baseline</button>
          </div>
        </div>
        <div class="space-y-3">
          <div v-for="b in copy.bench[evalMode]" :key="b.label" class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>{{ b.label }}</span>
              <span class="font-mono text-cyan-500">{{ b.pct }}%</span>
            </div>
            <div class="h-2.5 rounded-full bg-violet-500/20 overflow-hidden"><div class="h-full bg-gradient-to-r from-violet-500 to-cyan-400 transition-all duration-300" :style="{ width: `${b.pct}%` }" /></div>
          </div>
        </div>
      </div>

      <div v-else class="rounded-3xl border p-8 text-center space-y-4 backdrop-blur-md" :class="dark ? 'border-white/10 bg-white/[0.05]' : 'border-white bg-white/85'">
        <div class="flex flex-wrap justify-center gap-2">
          <button v-for="r in ['AI Agent', 'LLM Infra', 'AI Full-Stack']" :key="r" type="button" @click="roleTarget = r; pingSent = false" class="rounded-full border px-4 py-1.5 text-xs font-bold cursor-pointer" :class="roleTarget === r ? 'border-cyan-500 bg-cyan-500/15 text-cyan-400' : 'border-current/20'">
            {{ r }}
          </button>
        </div>
        <button type="button" @click="pingSent = true" class="rounded-full px-6 py-3 text-xs font-bold text-white cursor-pointer" :class="pingSent ? 'bg-emerald-500' : 'bg-gradient-to-r from-violet-500 to-cyan-500'">
          {{ copy.pingBtn }}
        </button>
      </div>
    </div>
  </div>
</template>
