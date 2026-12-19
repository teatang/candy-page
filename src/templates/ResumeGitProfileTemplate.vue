<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 58：极客 Git 主页与代码热力图简历 (GIT_FOLIO // DEV)
 * 风格流派：GitHub 个人主页 + Linear 极简暗黑/浅灰风、交互式贡献热力图与 PR 式履历
 * 包含 4 个可浏览网页：开发者主页 (overview)、履历 PR (commits)、全栈图谱 (architecture)、发起邀约 (schedule)
 */
const props = defineProps<{ dark: boolean; locale: SupportedLocale; activePage?: string }>()
const emit = defineEmits<{ (e: 'update:activePage', page: string): void }>()
const page = ref(props.activePage || 'overview')
watch(() => props.activePage, (v) => { if (v) page.value = v })
const goPage = (id: string) => { page.value = id; emit('update:activePage', id) }

const starred = ref(false)
const starTotal = ref(386)
const heatYear = ref<'2026' | '2025'>('2026')
const stackLayer = ref<'fe' | 'be' | 'db'>('fe')
const prMerged = ref(false)

const toggleStar = () => {
  starred.value = !starred.value
  starTotal.value += starred.value ? 1 : -1
}

// 28 格模拟代码贡献热力图强度（随年份切换变化）
const heatmapCells = computed(() =>
  Array.from({ length: 28 }, (_, i) => {
    const seed = heatYear.value === '2026' ? (i * 7 + 3) % 5 : (i * 5 + 2) % 5
    return seed
  }),
)

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        handle: '@haoran-dev',
        nav: [
          { id: 'overview', label: '开发者主页' },
          { id: 'commits', label: '履历 PR' },
          { id: 'architecture', label: '全栈图谱' },
          { id: 'schedule', label: '发起邀约' },
        ],
        name: '许浩然 (Haoran Xu)',
        bio: '5 年全栈软件工程师 · Vue 3 / React / Node.js / Go · 热爱开源贡献与工程效能提升',
        readmeTitle: 'README.md — 个人自我介绍',
        readmeText: '专注打造「前端极致体验 × 后端高可用 API」的端到端 Web 产品。具备完整从 0 到 1 技术选型、数据库建模、CI/CD 自动化及线上监控排障能力。',
        heatmapTitle: '代码活跃度热力图',
        streakText: heatYear.value === '2026' ? '2026 年累计 1,482 次提交 · 最长连续 46 天' : '2025 年累计 1,210 次提交 · 最长连续 38 天',
        pinned: [
          { repo: 'cloud-workbench', lang: 'TypeScript', stars: '★ 940', desc: '基于 Vue 3 + Vite 的低代码可视化管理台' },
          { repo: 'go-webhook-relay', lang: 'Go', stars: '★ 610', desc: '支持死信重试与签名校验的高并发 Webhook 转发器' },
        ],
        prs: [
          { id: '#104', title: '重构电商结算微服务与前端状态机', diff: '+4,280 / -3,120', org: 'NovaRetail · 资深全栈 (2024—2026)' },
          { id: '#089', title: '搭建全栈 Monorepo 与 Playwright E2E 门禁', diff: '+2,910 / -840', org: 'DataSpark · 全栈工程师 (2021—2024)' },
        ],
        layers: {
          fe: { title: '前端交互与渲染层', items: ['Vue 3 / Pinia / Vue Router', 'React 19 / Next.js', 'Tailwind CSS / shadcn', 'Vitest / Playwright'] },
          be: { title: '服务端与网关编排层', items: ['Node.js (NestJS / Fastify)', 'Go (Gin / gRPC)', 'REST / GraphQL / SSE', 'OAuth2 / RBAC 鉴权'] },
          db: { title: '存储与云原生基础设施', items: ['PostgreSQL / Prisma', 'Redis 缓存与队列', 'Docker / GitHub Actions', 'Nginx / Linux 调优'] },
        },
        prBtn: prMerged.value ? 'MERGED ✓ · 面试邀请 PR 已合入日程' : 'Merge Interview Invite PR',
      }
    : {
        handle: '@haoran-dev',
        nav: [
          { id: 'overview', label: 'Overview' },
          { id: 'commits', label: 'Career PRs' },
          { id: 'architecture', label: 'Full-Stack Map' },
          { id: 'schedule', label: 'Open Invite PR' },
        ],
        name: 'Haoran Xu',
        bio: 'Full-Stack Software Engineer (5 Yrs) · Vue / React / Node.js / Go · Open-Source Builder',
        readmeTitle: 'README.md — Self Introduction',
        readmeText: 'Bridging crisp frontend craft with fault-tolerant backend services. Proven track record in schema design, CI/CD automation, and zero-to-one SaaS delivery.',
        heatmapTitle: 'Contribution Activity',
        streakText: heatYear.value === '2026' ? '1,482 commits in 2026 · 46-day longest streak' : '1,210 commits in 2025 · 38-day longest streak',
        pinned: [
          { repo: 'cloud-workbench', lang: 'TypeScript', stars: '★ 940', desc: 'Visual workflow & admin console powered by Vue 3 + Vite' },
          { repo: 'go-webhook-relay', lang: 'Go', stars: '★ 610', desc: 'High-throughput webhook dispatcher with HMAC & DLQ retries' },
        ],
        prs: [
          { id: '#104', title: 'Re-architected Checkout Microservices & State Machine', diff: '+4,280 / -3,120', org: 'NovaRetail · Senior Full-Stack (2024—2026)' },
          { id: '#089', title: 'Unified Turborepo + Playwright E2E Quality Gate', diff: '+2,910 / -840', org: 'DataSpark · Full-Stack Eng (2021—2024)' },
        ],
        layers: {
          fe: { title: 'Frontend & Experience Layer', items: ['Vue 3 / Pinia / Vue Router', 'React 19 / Next.js', 'Tailwind CSS / shadcn', 'Vitest / Playwright'] },
          be: { title: 'API & Service Orchestration', items: ['Node.js (NestJS / Fastify)', 'Go (Gin / gRPC)', 'REST / GraphQL / SSE', 'OAuth2 / RBAC Auth'] },
          db: { title: 'Data & Cloud Infrastructure', items: ['PostgreSQL / Prisma', 'Redis Caching & Queues', 'Docker / GitHub Actions', 'Nginx / Linux Tuning'] },
        },
        prBtn: prMerged.value ? 'MERGED ✓ · Interview Invite Merged' : 'Merge Interview Invite PR',
      },
)
</script>

<template>
  <div :class="['@container min-h-[580px] w-full p-4 @xl:p-6 @3xl:p-8 transition-colors duration-300', dark ? 'bg-[#0D1117] text-[#E6EDF3]' : 'bg-[#F6F8FA] text-[#1F2328]']">
    <div class="mx-auto max-w-5xl space-y-5">
      <!-- 顶部 Git 风格导航栏 -->
      <header class="flex flex-wrap items-center justify-between gap-2 rounded-2xl border px-4 py-2.5" :class="dark ? 'border-[#30363D] bg-[#161B22]' : 'border-[#D0D7DE] bg-white'">
        <button type="button" @click="goPage('overview')" class="font-mono text-xs @3xl:text-sm font-bold cursor-pointer">
          ⎇ {{ copy.handle }}
        </button>
        <nav class="flex flex-wrap gap-1 text-xs font-semibold">
          <button
            v-for="item in copy.nav"
            :key="item.id"
            type="button"
            @click="goPage(item.id)"
            class="rounded-lg px-2.5 py-1 transition-colors cursor-pointer"
            :class="page === item.id ? (dark ? 'bg-[#238636] text-white' : 'bg-[#1F883D] text-white') : 'opacity-70 hover:opacity-100'"
          >
            {{ item.label }}
          </button>
        </nav>
        <button
          type="button"
          @click="toggleStar"
          class="rounded-lg border px-2.5 py-1 font-mono text-xs font-bold cursor-pointer"
          :class="starred ? 'border-amber-500 bg-amber-500/15 text-amber-500' : dark ? 'border-[#30363D]' : 'border-[#D0D7DE]'"
        >
          {{ starred ? '★ Starred' : '☆ Star' }} {{ starTotal }}
        </button>
      </header>

      <!-- 页面 1：开发者主页 + 热力图 + README -->
      <div v-if="page === 'overview'" class="grid grid-cols-1 @3xl:grid-cols-12 gap-5">
        <aside class="@3xl:col-span-4 rounded-2xl border p-5 space-y-4" :class="dark ? 'border-[#30363D] bg-[#161B22]' : 'border-[#D0D7DE] bg-white'">
          <div class="flex items-center gap-3">
            <div class="h-14 w-14 rounded-full bg-gradient-to-br from-emerald-500 to-purple-500 flex items-center justify-center text-lg font-black text-white shrink-0">
              HX
            </div>
            <div>
              <h1 class="text-lg font-black leading-tight">{{ copy.name }}</h1>
              <div class="font-mono text-xs opacity-65">{{ copy.handle }}</div>
            </div>
          </div>
          <p class="text-xs leading-relaxed opacity-80">{{ copy.bio }}</p>
          <button type="button" @click="goPage('schedule')" class="w-full rounded-xl py-2 text-xs font-bold text-white cursor-pointer" :class="dark ? 'bg-[#238636]' : 'bg-[#1F883D]'">
            {{ copy.nav[3].label }} →
          </button>
        </aside>

        <div class="@3xl:col-span-8 space-y-4">
          <!-- README 卡片 -->
          <div class="rounded-2xl border p-5 space-y-2" :class="dark ? 'border-[#30363D] bg-[#161B22]' : 'border-[#D0D7DE] bg-white'">
            <div class="font-mono text-xs font-bold text-purple-500">{{ copy.readmeTitle }}</div>
            <p class="text-xs @3xl:text-sm leading-relaxed opacity-85">{{ copy.readmeText }}</p>
          </div>

          <!-- 代码贡献热力图 -->
          <div class="rounded-2xl border p-5 space-y-3" :class="dark ? 'border-[#30363D] bg-[#161B22]' : 'border-[#D0D7DE] bg-white'">
            <div class="flex flex-wrap justify-between items-center gap-2 text-xs">
              <span class="font-bold">{{ copy.heatmapTitle }}</span>
              <div class="flex gap-1 font-mono">
                <button v-for="yr in (['2026', '2025'] as const)" :key="yr" type="button" @click="heatYear = yr" class="rounded px-2 py-0.5 cursor-pointer" :class="heatYear === yr ? 'bg-emerald-500 text-white font-bold' : 'opacity-65'">
                  {{ yr }}
                </button>
              </div>
            </div>
            <div class="grid grid-cols-14 gap-1.5">
              <div
                v-for="(level, idx) in heatmapCells"
                :key="idx"
                class="aspect-square rounded-sm"
                :class="
                  level === 0
                    ? dark ? 'bg-[#21262D]' : 'bg-[#EBEDF0]'
                    : level === 1
                      ? 'bg-[#0E4429]/60 dark:bg-[#0E4429]'
                      : level === 2
                        ? 'bg-[#006D32]'
                        : level === 3
                          ? 'bg-[#26A641]'
                          : 'bg-[#39D353]'
                "
              />
            </div>
            <div class="font-mono text-[11px] opacity-70">{{ copy.streakText }}</div>
          </div>

          <!-- 置顶仓库 -->
          <div class="grid grid-cols-1 @2xl:grid-cols-2 gap-3">
            <div v-for="pin in copy.pinned" :key="pin.repo" class="rounded-xl border p-4 space-y-1.5" :class="dark ? 'border-[#30363D] bg-[#161B22]' : 'border-[#D0D7DE] bg-white'">
              <div class="flex justify-between font-mono text-xs font-bold">
                <span class="text-sky-500">{{ pin.repo }}</span>
                <span class="text-amber-500">{{ pin.stars }}</span>
              </div>
              <p class="text-xs opacity-75">{{ pin.desc }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- 页面 2：履历 PR 记录 -->
      <div v-else-if="page === 'commits'" class="space-y-3">
        <div v-for="pr in copy.prs" :key="pr.id" class="rounded-2xl border p-5 flex flex-col @2xl:flex-row @2xl:items-center justify-between gap-2" :class="dark ? 'border-[#30363D] bg-[#161B22]' : 'border-[#D0D7DE] bg-white'">
          <div>
            <div class="flex items-center gap-2 font-mono text-xs">
              <span class="rounded-full bg-purple-500/15 px-2.5 py-0.5 font-bold text-purple-400">MERGED {{ pr.id }}</span>
              <span class="opacity-65">{{ pr.org }}</span>
            </div>
            <div class="mt-1.5 text-sm font-bold">{{ pr.title }}</div>
          </div>
          <span class="font-mono text-xs font-bold text-emerald-500">{{ pr.diff }}</span>
        </div>
      </div>

      <!-- 页面 3：全栈技术图谱 -->
      <div v-else-if="page === 'architecture'" class="rounded-2xl border p-5 space-y-4" :class="dark ? 'border-[#30363D] bg-[#161B22]' : 'border-[#D0D7DE] bg-white'">
        <div class="flex flex-wrap gap-2 text-xs font-bold">
          <button v-for="l in (['fe', 'be', 'db'] as const)" :key="l" type="button" @click="stackLayer = l" class="rounded-lg px-3.5 py-1.5 cursor-pointer" :class="stackLayer === l ? 'bg-purple-600 text-white' : dark ? 'bg-[#0D1117]' : 'bg-slate-100'">
            {{ copy.layers[l].title }}
          </button>
        </div>
        <div class="grid grid-cols-1 @2xl:grid-cols-2 gap-3">
          <div v-for="item in copy.layers[stackLayer].items" :key="item" class="rounded-xl border p-3.5 font-mono text-xs font-semibold" :class="dark ? 'border-[#30363D] bg-[#0D1117]' : 'border-[#D0D7DE] bg-slate-50'">
            ✓ {{ item }}
          </div>
        </div>
      </div>

      <!-- 页面 4：Merge 面试邀约 PR -->
      <div v-else class="rounded-2xl border p-8 text-center space-y-4" :class="dark ? 'border-[#30363D] bg-[#161B22]' : 'border-[#D0D7DE] bg-white'">
        <div class="font-mono text-xs text-emerald-500">All CI Checks Passed · Ready to Merge</div>
        <button type="button" @click="prMerged = true" class="rounded-xl px-6 py-3 text-xs font-bold text-white cursor-pointer" :class="prMerged ? 'bg-purple-600' : 'bg-[#238636]'">
          {{ copy.prBtn }}
        </button>
      </div>
    </div>
  </div>
</template>
