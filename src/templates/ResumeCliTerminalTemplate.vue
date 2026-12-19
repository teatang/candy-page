<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 57：极客终端命令行全栈简历 (SH_TERMINAL // CV)
 * 风格流派：Unix Zsh / Tmux 极客终端风、可点击命令行快捷指令与 Git Commit 履历流
 * 包含 4 个可浏览网页：终端名片 (whoami)、职业轨迹 (history)、开源造轮 (repos)、握手直连 (ping)
 */
const props = defineProps<{ dark: boolean; locale: SupportedLocale; activePage?: string }>()
const emit = defineEmits<{ (e: 'update:activePage', page: string): void }>()
const page = ref(props.activePage || 'whoami')
watch(() => props.activePage, (v) => { if (v) page.value = v })
const goPage = (id: string) => { page.value = id; emit('update:activePage', id) }

const activeCmd = ref<'summary' | 'uptime' | 'stack'>('summary')
const activeCommit = ref(0)
const repoFilter = ref<'ALL' | 'TS' | 'GO'>('ALL')
const interviewSlot = ref('Wed 15:00')
const pinged = ref(false)
const downloaded = ref(false)

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        prompt: 'guest@fullstack:~',
        nav: [
          { id: 'whoami', label: '$ whoami' },
          { id: 'history', label: '$ git log' },
          { id: 'repos', label: '$ ls repos' },
          { id: 'ping', label: '$ ssh hire' },
        ],
        status: 'PID 2026 · 可随时到岗',
        name: '陆泽宇 (Zeyu Lu)',
        role: '7 年经验高级全栈工程师 · TypeScript / Go / PostgreSQL / K8s',
        bio: '擅长从零构建高可靠 SaaS 后端服务与丝滑前端工作台，热衷自动化测试、CLI 工具链与端到端性能优化。',
        wgetBtn: downloaded.value ? 'resume_zeyu.pdf 下载完成 ✓' : '$ wget resume.pdf',
        cmds: {
          summary: `{ "exp": "7 years", "focus": "Full-Stack SaaS & DevTools", "city": "杭州 / 远程", "english": "Fluent" }`,
          uptime: `up 2,555 days | 42+ production launches | 99.98% avg SLA | 0 Sev-1 incidents in 2026`,
          stack: `FE: Vue 3 · React · TypeScript | BE: Go · Node.js · GraphQL | DB: Postgres · Redis · ClickHouse`,
        },
        commits: [
          { hash: 'a9f3c21', period: '2024—2026', title: 'feat(FinStream): 担任资深全栈架构师', detail: '主导实时风控控制台与 Go 结算网关重构，接口 P99 从 340ms 降至 42ms，研发单测覆盖率达 92%。' },
          { hash: 'e41b09d', period: '2021—2024', title: 'perf(ByteFlow): 担任全栈技术骨干', detail: '独立设计基于 Vue 3 + WebWorker 的百万行日志浏览器，并构建分布式任务调度中心。' },
          { hash: '7c82a10', period: '2019—2021', title: 'init(CraftCloud): 全栈开发工程师', detail: '负责多租户容器编排后台、计费系统及 OAuth2/SSO 企业认证模块落地。' },
        ],
        repos: [
          { name: 'zeyu/pg-migrate-cli', lang: 'GO', stars: '★ 1.9k', desc: '零停机 PostgreSQL 在线 Schema 迁移与回滚 CLI 工具。' },
          { name: 'zeyu/vue-command-kit', lang: 'TS', stars: '★ 1.4k', desc: '仿 Raycast 键盘优先 Command Palette 组件库。' },
          { name: 'zeyu/edge-ratelimit', lang: 'GO', stars: '★ 860', desc: '基于 Redis Lua 滑动窗口的分布式限流中间件。' },
        ],
        pingBtn: pinged.value ? `201 Created · 已预约 ${interviewSlot.value} 技术沟通 ✓` : `$ curl -X POST /interview?slot="${interviewSlot.value}"`,
      }
    : {
        prompt: 'guest@fullstack:~',
        nav: [
          { id: 'whoami', label: '$ whoami' },
          { id: 'history', label: '$ git log' },
          { id: 'repos', label: '$ ls repos' },
          { id: 'ping', label: '$ ssh hire' },
        ],
        status: 'PID 2026 · OPEN TO OFFERS',
        name: 'Zeyu Lu',
        role: 'Senior Full-Stack Engineer (7 Yrs) · TypeScript / Go / Postgres',
        bio: 'Building resilient SaaS backends and ultra-responsive web consoles. Passionate about DX tooling, testing, and end-to-end latency.',
        wgetBtn: downloaded.value ? 'Saved resume_zeyu.pdf ✓' : '$ wget resume.pdf',
        cmds: {
          summary: `{ "exp": "7 years", "focus": "Full-Stack SaaS & DevTools", "location": "Hangzhou / Remote", "english": "Fluent" }`,
          uptime: `up 2,555 days | 42+ production launches | 99.98% avg SLA | 0 Sev-1 incidents in 2026`,
          stack: `FE: Vue 3 · React · TypeScript | BE: Go · Node.js · GraphQL | DB: Postgres · Redis · ClickHouse`,
        },
        commits: [
          { hash: 'a9f3c21', period: '2024—2026', title: 'feat(FinStream): Staff Full-Stack Engineer', detail: 'Rebuilt risk dashboard & Go settlement APIs, cutting P99 latency from 340ms to 42ms with 92% test coverage.' },
          { hash: 'e41b09d', period: '2021—2024', title: 'perf(ByteFlow): Senior Full-Stack Engineer', detail: 'Engineered a Vue 3 + WebWorker 1M-row log viewer and distributed cron scheduler.' },
          { hash: '7c82a10', period: '2019—2021', title: 'init(CraftCloud): Full-Stack Developer', detail: 'Shipped multi-tenant container console, usage billing engine, and enterprise SAML SSO.' },
        ],
        repos: [
          { name: 'zeyu/pg-migrate-cli', lang: 'GO', stars: '★ 1.9k', desc: 'Zero-downtime PostgreSQL schema migration & rollback CLI.' },
          { name: 'zeyu/vue-command-kit', lang: 'TS', stars: '★ 1.4k', desc: 'Keyboard-first Raycast-style command palette for Vue 3.' },
          { name: 'zeyu/edge-ratelimit', lang: 'GO', stars: '★ 860', desc: 'Redis Lua sliding-window distributed rate limiter.' },
        ],
        pingBtn: pinged.value ? `201 Created · Confirmed ${interviewSlot.value} ✓` : `$ curl -X POST /interview?slot="${interviewSlot.value}"`,
      },
)

const filteredRepos = computed(() =>
  repoFilter.value === 'ALL' ? copy.value.repos : copy.value.repos.filter((r) => r.lang === repoFilter.value),
)
</script>

<template>
  <div
    :class="[
      '@container min-h-[580px] w-full p-4 @xl:p-6 @3xl:p-8 font-mono transition-colors duration-300',
      dark ? 'bg-[#070B09] text-emerald-50' : 'bg-[#FDF6E3] text-[#1E293B]',
    ]"
  >
    <div
      class="mx-auto max-w-5xl rounded-2xl border-2 overflow-hidden shadow-2xl"
      :class="dark ? 'border-emerald-500/40 bg-[#0C120F]' : 'border-[#D5C9A8] bg-[#FAF3DE]'"
    >
      <!-- 终端窗格顶部栏 -->
      <header
        class="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5 text-xs"
        :class="dark ? 'border-emerald-500/25 bg-[#070B09]' : 'border-[#D5C9A8] bg-[#EEE5CA]'"
      >
        <div class="flex items-center gap-2">
          <span class="h-2.5 w-2.5 rounded-full bg-rose-500" />
          <span class="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span class="h-2.5 w-2.5 rounded-full bg-emerald-500" />
          <button type="button" @click="goPage('whoami')" class="ml-1 font-bold text-emerald-500 cursor-pointer">
            {{ copy.prompt }}
          </button>
        </div>

        <nav class="flex flex-wrap gap-1">
          <button
            v-for="item in copy.nav"
            :key="item.id"
            type="button"
            @click="goPage(item.id)"
            class="rounded px-2.5 py-1 text-[11px] font-bold transition-colors cursor-pointer"
            :class="
              page === item.id
                ? dark
                  ? 'bg-emerald-500 text-slate-950'
                  : 'bg-[#268BD2] text-white'
                : 'opacity-75 hover:opacity-100'
            "
          >
            {{ item.label }}
          </button>
        </nav>
      </header>

      <!-- 页面 1：终端自我介绍 -->
      <div v-if="page === 'whoami'" class="p-5 @3xl:p-8 space-y-6">
        <div class="grid grid-cols-1 @3xl:grid-cols-12 gap-6 @3xl:items-center">
          <div class="@3xl:col-span-7 space-y-3.5">
            <span class="inline-block rounded border px-2.5 py-0.5 text-[10px] font-bold text-amber-500" :class="dark ? 'border-amber-500/40 bg-amber-500/10' : 'border-amber-600/30 bg-amber-100/70'">
              {{ copy.status }}
            </span>
            <h1 class="text-2xl @xl:text-4xl font-black font-sans">{{ copy.name }}</h1>
            <div class="text-xs @3xl:text-sm font-bold text-emerald-500">{{ copy.role }}</div>
            <p class="text-xs @3xl:text-sm opacity-80 font-sans leading-relaxed">{{ copy.bio }}</p>
            <div class="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                @click="downloaded = true"
                class="rounded-lg px-4 py-2 text-xs font-bold cursor-pointer"
                :class="dark ? 'bg-emerald-500 text-slate-950' : 'bg-[#268BD2] text-white'"
              >
                {{ copy.wgetBtn }}
              </button>
              <button
                type="button"
                @click="goPage('ping')"
                class="rounded-lg border px-4 py-2 text-xs font-bold cursor-pointer"
                :class="dark ? 'border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/10' : 'border-[#268BD2]/40 text-[#268BD2]'"
              >
                $ ssh hire →
              </button>
            </div>
          </div>

          <!-- 右侧交互终端命令执行窗 -->
          <div class="@3xl:col-span-5 rounded-xl border p-4 space-y-3 min-w-0" :class="dark ? 'border-emerald-500/30 bg-black/60' : 'border-[#D5C9A8] bg-[#073642] text-emerald-300'">
            <div class="flex flex-wrap gap-1.5 text-[10px]">
              <button
                v-for="cmd in (['summary', 'uptime', 'stack'] as const)"
                :key="cmd"
                type="button"
                @click="activeCmd = cmd"
                class="rounded px-2 py-1 font-bold cursor-pointer"
                :class="activeCmd === cmd ? 'bg-emerald-500 text-slate-950' : 'bg-white/10 text-emerald-200'"
              >
                $ {{ cmd }}
              </button>
            </div>
            <pre class="whitespace-pre-wrap text-[11px] leading-relaxed text-emerald-300 overflow-x-auto"><code>&gt; {{ copy.cmds[activeCmd] }}</code></pre>
          </div>
        </div>
      </div>

      <!-- 页面 2：Git Log 职业轨迹 -->
      <div v-else-if="page === 'history'" class="p-5 @3xl:p-8 grid grid-cols-1 @3xl:grid-cols-12 gap-5">
        <div class="@3xl:col-span-5 space-y-2">
          <button
            v-for="(cm, idx) in copy.commits"
            :key="cm.hash"
            type="button"
            @click="activeCommit = idx"
            class="w-full text-left rounded-xl border p-3.5 transition-all cursor-pointer"
            :class="activeCommit === idx ? (dark ? 'border-emerald-400 bg-emerald-500/15' : 'border-[#268BD2] bg-[#268BD2]/10') : (dark ? 'border-emerald-500/20' : 'border-[#D5C9A8]')"
          >
            <div class="flex justify-between text-[10px] text-amber-500 font-bold">
              <span>commit {{ cm.hash }}</span>
              <span>{{ cm.period }}</span>
            </div>
            <div class="mt-1 text-xs font-bold">{{ cm.title }}</div>
          </button>
        </div>
        <div class="@3xl:col-span-7 rounded-xl border p-5 space-y-3" :class="dark ? 'border-emerald-500/30 bg-black/40' : 'border-[#D5C9A8] bg-white/70'">
          <div class="text-xs text-amber-500 font-bold">commit {{ copy.commits[activeCommit].hash }} · {{ copy.commits[activeCommit].period }}</div>
          <h2 class="text-base font-bold font-sans">{{ copy.commits[activeCommit].title }}</h2>
          <p class="text-xs @3xl:text-sm font-sans leading-relaxed opacity-85">{{ copy.commits[activeCommit].detail }}</p>
        </div>
      </div>

      <!-- 页面 3：开源仓库 -->
      <div v-else-if="page === 'repos'" class="p-5 @3xl:p-8 space-y-4">
        <div class="flex gap-1.5 text-xs">
          <button v-for="f in (['ALL', 'TS', 'GO'] as const)" :key="f" type="button" @click="repoFilter = f" class="rounded px-3 py-1 font-bold cursor-pointer" :class="repoFilter === f ? (dark ? 'bg-emerald-500 text-slate-950' : 'bg-[#268BD2] text-white') : 'border border-current/20'">
            {{ f }}
          </button>
        </div>
        <div class="grid grid-cols-1 @2xl:grid-cols-3 gap-4">
          <div v-for="rp in filteredRepos" :key="rp.name" class="rounded-xl border p-4 space-y-2" :class="dark ? 'border-emerald-500/25 bg-black/40' : 'border-[#D5C9A8] bg-white/70'">
            <div class="flex justify-between text-xs font-bold">
              <span class="text-emerald-500 truncate">{{ rp.name }}</span>
              <span class="text-amber-500 shrink-0">{{ rp.stars }}</span>
            </div>
            <p class="text-xs font-sans opacity-80">{{ rp.desc }}</p>
          </div>
        </div>
      </div>

      <!-- 页面 4：终端预约面试 -->
      <div v-else class="p-5 @3xl:p-8 max-w-xl mx-auto text-center space-y-4">
        <div class="flex flex-wrap justify-center gap-2 text-xs">
          <button v-for="sl in ['Tue 10:00', 'Wed 15:00', 'Fri 11:00']" :key="sl" type="button" @click="interviewSlot = sl; pinged = false" class="rounded border px-3 py-1.5 font-bold cursor-pointer" :class="interviewSlot === sl ? 'border-emerald-500 bg-emerald-500/20 text-emerald-400' : 'border-current/25'">
            {{ sl }}
          </button>
        </div>
        <button type="button" @click="pinged = true" class="w-full rounded-xl py-3 text-xs font-bold cursor-pointer" :class="pinged ? 'bg-emerald-500 text-slate-950' : dark ? 'bg-amber-400 text-slate-950' : 'bg-[#268BD2] text-white'">
          {{ copy.pingBtn }}
        </button>
      </div>

      <!-- Tmux 底部状态条 -->
      <footer class="flex flex-wrap justify-between items-center gap-2 border-t px-4 py-1.5 text-[10px]" :class="dark ? 'border-emerald-500/25 bg-[#070B09] text-emerald-400' : 'border-[#D5C9A8] bg-[#EEE5CA] text-slate-700'">
        <span>[tmux:0] 1:zsh* · UTF-8</span>
        <span>READY FOR PRODUCTION</span>
      </footer>
    </div>
  </div>
</template>
