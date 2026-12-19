<script setup lang="ts">
import { computed, ref } from 'vue'

/**
 * 单页长卷模版 #62：极简效率清单桌面应用 (Flowlist macOS Productivity App)
 * 特点：单一路由纵向长页结构，依次展示产品 Hero、核心功能九宫格、同步架构、性能跑分对比、一次买断定价与更新日志
 */
const props = withDefaults(
  defineProps<{
    dark?: boolean
    locale?: 'zh-CN' | 'en-US'
    activePage?: string
  }>(),
  { dark: false, locale: 'zh-CN', activePage: 'main' },
)

const isZh = computed(() => props.locale === 'zh-CN')
const taskChecked = ref([true, false, false])
const licensePlan = ref<'solo' | 'team'>('solo')
</script>

<template>
  <div
    class="@container min-h-full transition-colors duration-300 font-sans"
    :class="dark ? 'bg-[#0B0F19] text-slate-100' : 'bg-[#F5F7FB] text-slate-900'"
  >
    <!-- 顶部极简导航条 -->
    <header class="flex items-center justify-between px-5 py-4 border-b" :class="dark ? 'border-slate-800' : 'border-slate-200'">
      <div class="flex items-center gap-2">
        <span class="flex h-6 w-6 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-500 text-xs font-bold text-white">F</span>
        <span class="font-bold text-sm tracking-tight">Flowlist 4.0</span>
      </div>
      <span class="rounded-full px-2.5 py-0.5 text-[11px] font-medium" :class="dark ? 'bg-indigo-500/15 text-indigo-300' : 'bg-indigo-50 text-indigo-600'">
        {{ isZh ? 'macOS · Apple Silicon 原生' : 'Native Apple Silicon' }}
      </span>
    </header>

    <!-- 1. Hero + 交互迷你任务体验窗 -->
    <section class="px-5 py-10 @3xl:px-10 text-center space-y-6">
      <div class="max-w-2xl mx-auto space-y-3">
        <h1 class="text-3xl @3xl:text-5xl font-extrabold tracking-tight">
          {{ isZh ? '快到像思维一样流畅的清单工具' : 'Task Management at the Speed of Thought' }}
        </h1>
        <p class="text-sm opacity-75">
          {{ isZh ? '0ms 本地冷启动、全键盘 ⌘K 驱动、离线优先同步。在这一个完整页面上查看全部技术亮点并立即买断。' : 'Zero-latency native Swift UI, offline-first CRDT sync, and ⌘K keyboard flows—all presented top to bottom.' }}
        </p>
      </div>

      <div class="max-w-md mx-auto rounded-2xl border p-4 text-left shadow-lg" :class="dark ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-white'">
        <div class="text-[11px] font-mono opacity-60 mb-2 flex justify-between">
          <span>{{ isZh ? '今日焦点收件箱（可点击勾选）' : 'Today Focus Inbox (Interactive)' }}</span>
          <span>⌘K</span>
        </div>
        <div class="space-y-2">
          <button
            v-for="(item, idx) in [
              isZh ? '审查 Q4 设计系统令牌规范' : 'Audit Q4 Design System Tokens',
              isZh ? '发布 Flowlist 4.0 macOS Build #412' : 'Ship Flowlist 4.0 macOS Build #412',
              isZh ? '回复用户反馈与键盘快捷键需求' : 'Review user keyboard shortcut requests',
            ]"
            :key="item"
            type="button"
            @click="taskChecked[idx] = !taskChecked[idx]"
            class="w-full flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs transition-colors cursor-pointer"
            :class="dark ? 'hover:bg-slate-800' : 'hover:bg-slate-100'"
          >
            <span class="h-4 w-4 rounded-md border flex items-center justify-center text-[10px]" :class="taskChecked[idx] ? 'bg-indigo-500 border-indigo-500 text-white' : 'border-slate-400'">
              {{ taskChecked[idx] ? '✓' : '' }}
            </span>
            <span :class="taskChecked[idx] ? 'line-through opacity-50' : ''">{{ item }}</span>
          </button>
        </div>
      </div>
    </section>

    <!-- 2. 核心功能网格 -->
    <section class="px-5 py-8 @3xl:px-10 border-t" :class="dark ? 'border-slate-800' : 'border-slate-200'">
      <h2 class="text-lg font-bold mb-4">{{ isZh ? '为什么工程师与设计师都在使用' : 'Built for High-Focus Makers' }}</h2>
      <div class="grid gap-3 @md:grid-cols-3">
        <div
          v-for="feat in [
            { badge: 'LOCAL-FIRST', title: isZh ? 'SQLite 本地引擎' : 'Local SQLite Engine', desc: isZh ? '10 万条历史任务依然保持 120fps 滚动流畅度。' : 'Sub-millisecond search across 100k historical tasks.' },
            { badge: 'END-TO-END', title: isZh ? '零知识端到端加密' : 'Zero-Knowledge Sync', desc: isZh ? '所有附件与笔记仅用设备主密钥加密后再上云。' : 'Your private workspace is encrypted before leaving disk.' },
            { badge: 'SHORTCUTS', title: isZh ? '自然语言日期解析' : 'Natural Date Parsing', desc: isZh ? '输入“每周五 15:00”立即自动设置重复提醒。' : 'Type “every Fri at 3pm” to schedule repeating tasks.' },
          ]"
          :key="feat.badge"
          class="rounded-2xl border p-4 space-y-1.5"
          :class="dark ? 'border-slate-800 bg-slate-900/70' : 'border-slate-200 bg-white'"
        >
          <span class="text-[10px] font-mono text-indigo-500 font-bold">{{ feat.badge }}</span>
          <h3 class="text-sm font-bold">{{ feat.title }}</h3>
          <p class="text-xs opacity-75 leading-relaxed">{{ feat.desc }}</p>
        </div>
      </div>
    </section>

    <!-- 3. 性能跑分对比条 -->
    <section class="px-5 py-8 @3xl:px-10 border-t" :class="dark ? 'border-slate-800' : 'border-slate-200'">
      <h2 class="text-lg font-bold mb-4">{{ isZh ? '冷启动速度实测对比 (M3 Max)' : 'Cold Launch Benchmark (M3 Max)' }}</h2>
      <div class="space-y-3 text-xs">
        <div>
          <div class="flex justify-between mb-1"><span>Flowlist Native Swift</span><strong class="text-cyan-500 font-mono">14 ms</strong></div>
          <div class="h-2.5 rounded-full bg-indigo-500 w-[12%]" />
        </div>
        <div>
          <div class="flex justify-between mb-1"><span class="opacity-70">Electron Hybrid App</span><span class="font-mono opacity-70">640 ms</span></div>
          <div class="h-2.5 rounded-full w-[72%]" :class="dark ? 'bg-slate-700' : 'bg-slate-300'" />
        </div>
        <div>
          <div class="flex justify-between mb-1"><span class="opacity-70">Web Wrapper Client</span><span class="font-mono opacity-70">920 ms</span></div>
          <div class="h-2.5 rounded-full w-[95%]" :class="dark ? 'bg-slate-800' : 'bg-slate-300'" />
        </div>
      </div>
    </section>

    <!-- 4. 一次性买断价格对比 -->
    <section class="px-5 py-8 @3xl:px-10 border-t" :class="dark ? 'border-slate-800' : 'border-slate-200'">
      <div class="flex items-center justify-between mb-4">
        <h2 class="text-lg font-bold">{{ isZh ? '拒绝无限期订阅，一次买断永久使用' : 'No Endless Subscriptions. Pay Once.' }}</h2>
        <div class="inline-flex rounded-xl border p-0.5 text-xs" :class="dark ? 'border-slate-800' : 'border-slate-200 bg-white'">
          <button type="button" @click="licensePlan = 'solo'" class="px-2.5 py-1 rounded-lg cursor-pointer" :class="licensePlan === 'solo' ? 'bg-indigo-600 text-white' : ''">
            {{ isZh ? '个人版' : 'Solo' }}
          </button>
          <button type="button" @click="licensePlan = 'team'" class="px-2.5 py-1 rounded-lg cursor-pointer" :class="licensePlan === 'team' ? 'bg-indigo-600 text-white' : ''">
            {{ isZh ? '5 台团队包' : '5-Seat' }}
          </button>
        </div>
      </div>
      <div class="rounded-2xl border p-5 flex flex-col @md:flex-row @md:items-center justify-between gap-4" :class="dark ? 'border-indigo-500/40 bg-indigo-950/20' : 'border-indigo-200 bg-indigo-50/70'">
        <div>
          <div class="text-2xl font-extrabold font-mono text-indigo-500">{{ licensePlan === 'solo' ? '$29' : '$99' }}</div>
          <p class="text-xs opacity-75 mt-1">
            {{ isZh ? '包含 Flowlist v4 所有大版本更新与跨 iCloud 端到端加密同步。' : 'Includes all Flowlist v4 minor releases & encrypted CloudKit sync.' }}
          </p>
        </div>
        <button type="button" class="rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-indigo-500 cursor-pointer shrink-0">
          {{ isZh ? '下载 14 天免费试用版 (.dmg)' : 'Download 14-Day Free Trial (.dmg)' }}
        </button>
      </div>
    </section>

    <footer class="px-5 py-5 text-center text-[11px] opacity-60 border-t" :class="dark ? 'border-slate-800' : 'border-slate-200'">
      Flowlist Indie Software · Built cleanly with Swift &amp; Metal · v4.0.2
    </footer>
  </div>
</template>
