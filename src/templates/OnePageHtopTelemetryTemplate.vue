<script setup lang="ts">
import { computed, ref } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 单页长卷模版 #83：Htop 进程监控风全栈简历 (HTOP // FULLSTACK.PROC)
 * 风格特点：Linux htop TUI 系统监控仪表盘 + 单页从上到下展现技能负载条、经历进程表、开源端口与 F9 面试调度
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
const profileMode = ref<'balanced' | 'peak'>('balanced')
const offered = ref(false)

const meters = computed(() => [
  { label: 'FE [Vue3/TS/CSS]', pct: profileMode.value === 'peak' ? 98 : 94, color: 'bg-emerald-400' },
  { label: 'BE [Go/Node/gRPC]', pct: profileMode.value === 'peak' ? 95 : 90, color: 'bg-sky-400' },
  { label: 'DB [PG/Redis/SQL]', pct: profileMode.value === 'peak' ? 92 : 86, color: 'bg-amber-400' },
  { label: 'CI [Docker/K8s]', pct: profileMode.value === 'peak' ? 89 : 84, color: 'bg-violet-400' },
])
</script>

<template>
  <div
    class="@container min-h-full p-4 @xl:p-6 @3xl:p-8 font-mono transition-colors duration-300"
    :class="dark ? 'bg-[#07090E] text-slate-100' : 'bg-[#F4F7F9] text-slate-900'"
  >
    <div
      class="mx-auto max-w-5xl rounded-2xl border-2 overflow-hidden shadow-xl"
      :class="dark ? 'border-emerald-500/30 bg-[#0D1119]' : 'border-slate-300 bg-white'"
    >
      <!-- TUI 顶部模式栏 -->
      <header class="px-4 py-2.5 border-b flex flex-wrap justify-between items-center gap-2 text-xs" :class="dark ? 'border-slate-800 bg-black/50' : 'border-slate-200 bg-slate-100'">
        <span class="font-bold text-emerald-500">htop 3.3.0 — yuhang_zhao@fullstack</span>
        <div class="flex gap-1.5 text-[11px]">
          <button type="button" @click="profileMode = 'balanced'" class="px-2 py-0.5 rounded cursor-pointer" :class="profileMode === 'balanced' ? 'bg-emerald-500 text-black font-bold' : 'opacity-65'">
            Normal Load
          </button>
          <button type="button" @click="profileMode = 'peak'" class="px-2 py-0.5 rounded cursor-pointer" :class="profileMode === 'peak' ? 'bg-amber-400 text-black font-bold' : 'opacity-65'">
            Peak Architecture
          </button>
        </div>
      </header>

      <!-- 1. HTOP 实时技能 CPU 计量条 + 个人总览 -->
      <section class="p-5 @3xl:p-8 border-b space-y-5" :class="dark ? 'border-slate-800' : 'border-slate-200'">
        <div class="flex flex-wrap justify-between items-end gap-3">
          <div>
            <div class="text-[11px] text-sky-400 font-bold">PID 2026 · UPTIME 8 YEARS · 0 DOWNTIME</div>
            <h1 class="text-2xl @3xl:text-4xl font-black font-sans mt-1">
              {{ isZh ? '赵宇航 (Yuhang Zhao) · 资深全栈与系统架构师' : 'Yuhang Zhao · Senior Full-Stack & Systems' }}
            </h1>
          </div>
          <span class="rounded border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-[11px] text-emerald-400 font-bold">
            {{ isZh ? '状态: RUNNABLE (随时可入职)' : 'STATE: R (OPEN NOW)' }}
          </span>
        </div>

        <div class="grid gap-3 @md:grid-cols-2 text-xs">
          <div v-for="m in meters" :key="m.label" class="space-y-1">
            <div class="flex justify-between">
              <span>{{ m.label }}</span>
              <span class="font-bold">{{ m.pct }}%</span>
            </div>
            <div class="h-2.5 rounded overflow-hidden" :class="dark ? 'bg-slate-800' : 'bg-slate-200'">
              <div class="h-full transition-all duration-300" :class="m.color" :style="{ width: `${m.pct}%` }" />
            </div>
          </div>
        </div>
      </section>

      <!-- 2. WORKLOADS 进程式工作履历表 -->
      <section class="p-5 @3xl:p-8 border-b space-y-3" :class="dark ? 'border-slate-800' : 'border-slate-200'">
        <div class="rounded px-3 py-1.5 text-[11px] font-bold flex justify-between" :class="dark ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-white'">
          <span>PID &nbsp; EXPERIENCE / WORKLOAD</span>
          <span>SLA &amp; IMPACT</span>
        </div>
        <div class="space-y-2.5 text-xs">
          <div v-for="proc in [
            { pid: '8041', role: isZh ? '极光云网 · 全栈架构主管 (2023—2026)' : 'AuroraNet · Full-Stack Lead (2023—2026)', cmd: isZh ? '重构分布式控制台与 Go RPC 网关，日均支撑 8 亿次请求，P99 < 35ms。' : 'Rebuilt control plane + Go RPC gateway serving 800M req/day at <35ms P99.' },
            { pid: '6420', role: isZh ? '脉搏数据 · 高级全栈工程师 (2020—2023)' : 'PulseData · Senior Full-Stack (2020—2023)', cmd: isZh ? '研发 Vue 3 指标画布与 ClickHouse 实时聚合查询 API。' : 'Built Vue 3 metric studio and ClickHouse live query pipelines.' },
          ]" :key="proc.pid" class="rounded-xl border p-3.5 space-y-1" :class="dark ? 'border-slate-800 bg-black/35' : 'border-slate-200 bg-slate-50'">
            <div class="flex flex-wrap justify-between gap-2 font-bold">
              <span class="text-sky-400">[PID {{ proc.pid }}] {{ proc.role }}</span>
              <span class="text-emerald-500">99.99% SLA</span>
            </div>
            <p class="font-sans opacity-80">{{ proc.cmd }}</p>
          </div>
        </div>
      </section>

      <!-- 3. 监听端口（开源仓库）与底部 F9 功能键 -->
      <section class="p-5 @3xl:p-8 space-y-4">
        <div class="grid gap-3 @md:grid-cols-3 text-xs">
          <div v-for="port in [
            { p: ':3000', name: 'vite-edge-kit', desc: isZh ? '零配置微前端容器框架 (★ 1.8k)' : 'Zero-config micro-app shell (★ 1.8k)' },
            { p: ':8080', name: 'go-ws-broker', desc: isZh ? '百万连接 WebSocket 网关 (★ 1.2k)' : 'High-fanout WebSocket broker (★ 1.2k)' },
            { p: ':5432', name: 'pg-slowlog-tui', desc: isZh ? '终端 Postgres 慢查询分析器 (★ 940)' : 'Terminal Postgres slow query UI (★ 940)' },
          ]" :key="port.p" class="rounded-xl border p-3" :class="dark ? 'border-slate-800 bg-black/30' : 'border-slate-200 bg-slate-50'">
            <div class="font-bold text-amber-400">{{ port.p }} · {{ port.name }}</div>
            <div class="font-sans opacity-75 mt-1">{{ port.desc }}</div>
          </div>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-2 pt-2 text-[11px]">
          <span class="opacity-70">F1 Help &nbsp; F2 Meters &nbsp; F5 Refresh &nbsp; F10 Quit</span>
          <button
            type="button"
            @click="offered = !offered"
            class="rounded-lg px-4 py-2 font-bold cursor-pointer"
            :class="offered ? 'bg-emerald-500 text-slate-950' : 'bg-sky-500 text-white'"
          >
            {{ offered ? (isZh ? '✓ F9 面试调度进程已启动' : '✓ F9 Interview Signal Sent') : (isZh ? 'F9 发送面试邀约信号 (SIGTERM IDLE)' : 'F9 Dispatch Interview Signal') }}
          </button>
        </div>
      </section>
    </div>
  </div>
</template>
