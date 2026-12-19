<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 59：Neovim 分屏极客全栈简历 (NVIM // CANDIDATE.LUA)
 * 风格流派：Neovim / TokyoNight 分屏文件树 + 行号代码槽 + Vim 状态栏风
 * 包含 4 个可浏览缓冲区：about.lua (about)、career.json (career)、projects.ts (projects)、hire.sh (hire)
 */
const props = defineProps<{ dark: boolean; locale: SupportedLocale; activePage?: string }>()
const emit = defineEmits<{ (e: 'update:activePage', page: string): void }>()
const page = ref(props.activePage || 'about')
watch(() => props.activePage, (v) => { if (v) page.value = v })
const goPage = (id: string) => { page.value = id; emit('update:activePage', id) }

const vimMode = ref<'NORMAL' | 'VISUAL'>('NORMAL')
const saved = ref(false)
const activeJob = ref(0)
const projFilter = ref<'ALL' | 'VUE' | 'RUST'>('ALL')
const focusTrack = ref('Full-Stack')
const scriptRan = ref(false)

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        titleBar: 'nvim ~/resume/init.lua',
        nav: [
          { id: 'about', label: 'about.lua' },
          { id: 'career', label: 'career.json' },
          { id: 'projects', label: 'projects.ts' },
          { id: 'hire', label: 'hire.sh' },
        ],
        treeTitle: '📁 ~/resume',
        name: '林远舟 (Yuanzhou Lin)',
        headline: '7 年资深全栈工程师 · Vue 3 / TypeScript / Rust / Postgres',
        bio: '专注于低延迟 Web 工作台与分布式后端系统，熟悉 Neovim 高效研发流、自动化测试及全链路性能压测。',
        saveBtn: saved.value ? ':w 成功 · PDF 已导出 ✓' : ':w resume.pdf',
        luaLines: [
          'local candidate = require("resume.core")',
          '',
          'candidate.setup({',
          '  name = "林远舟 (Yuanzhou Lin)",',
          '  role = "资深全栈软件工程师",',
          '  stack = { "Vue3", "TS", "Rust", "Go", "PG" },',
          '  location = "北京 / 上海 / 远程",',
          '  status = "Open to Senior Full-Stack Offers",',
          '})',
        ],
        jobs: [
          { company: 'StreamMesh 流网科技', period: '2024—2026', role: '资深全栈架构师', impact: '重构 Rust 边缘网关与 Vue 3 控制台，API 尾延迟降低 55%，单元测试覆盖率 94%。' },
          { company: 'VectorDB 向量云', period: '2021—2024', role: '高级全栈工程师', impact: '主导多租户查询编辑器与 Go 控制面开发，支撑 800+ 企业客户稳定运行。' },
          { company: 'LightCode 轻码工坊', period: '2019—2021', role: '全栈开发工程师', impact: '负责在线协作 IDE 插件体系与 WebSocket 实时文件同步引擎。' },
        ],
        projects: [
          { name: 'nvim-vue-ls', lang: 'RUST', stars: '★ 1.6k', desc: '毫秒级 Vue SFC 语法分析与 Neovim LSP 插件。' },
          { name: 'sql-lens-ui', lang: 'VUE', stars: '★ 1.2k', desc: '可视化的 PostgreSQL 执行计划 Explain 分析器。' },
          { name: 'tiny-kv-raft', lang: 'RUST', stars: '★ 780', desc: '基于 Tokio 的教学与压测用分布式 KV 存储引擎。' },
        ],
        tracks: ['Full-Stack', 'System Design', 'Live Coding'],
        runBtn: scriptRan.value ? `EXIT 0 · 已预约 ${focusTrack.value} 面试 ✓` : ':!./book_interview.sh',
      }
    : {
        titleBar: 'nvim ~/resume/init.lua',
        nav: [
          { id: 'about', label: 'about.lua' },
          { id: 'career', label: 'career.json' },
          { id: 'projects', label: 'projects.ts' },
          { id: 'hire', label: 'hire.sh' },
        ],
        treeTitle: '📁 ~/resume',
        name: 'Yuanzhou Lin',
        headline: 'Staff Full-Stack Engineer (7 Yrs) · Vue 3 / TS / Rust / Postgres',
        bio: 'Crafting snappy full-stack consoles and resilient Rust/Go backends with disciplined testing and automated CI/CD.',
        saveBtn: saved.value ? ':w Written · PDF Saved ✓' : ':w resume.pdf',
        luaLines: [
          'local candidate = require("resume.core")',
          '',
          'candidate.setup({',
          '  name = "Yuanzhou Lin",',
          '  role = "Staff Full-Stack Engineer",',
          '  stack = { "Vue3", "TS", "Rust", "Go", "PG" },',
          '  location = "Beijing / Shanghai / Remote",',
          '  status = "Open to Full-Stack Offers",',
          '})',
        ],
        jobs: [
          { company: 'StreamMesh Labs', period: '2024—2026', role: 'Staff Full-Stack Architect', impact: 'Rebuilt Rust edge proxy & Vue 3 console, slashing P99 API latency by 55% with 94% test coverage.' },
          { company: 'VectorDB Cloud', period: '2021—2024', role: 'Senior Full-Stack Engineer', impact: 'Built multi-tenant SQL/Vector workbench and Go control plane for 800+ enterprise teams.' },
          { company: 'LightCode Studio', period: '2019—2021', role: 'Full-Stack Developer', impact: 'Engineered browser IDE extension runtime and WebSocket live file synchronization.' },
        ],
        projects: [
          { name: 'nvim-vue-ls', lang: 'RUST', stars: '★ 1.6k', desc: 'Sub-millisecond Vue SFC language server & Neovim plugin.' },
          { name: 'sql-lens-ui', lang: 'VUE', stars: '★ 1.2k', desc: 'Interactive PostgreSQL EXPLAIN ANALYZE visualizer.' },
          { name: 'tiny-kv-raft', lang: 'RUST', stars: '★ 780', desc: 'Tokio-powered Raft distributed KV store for benchmarks.' },
        ],
        tracks: ['Full-Stack', 'System Design', 'Live Coding'],
        runBtn: scriptRan.value ? `EXIT 0 · ${focusTrack.value} Interview Booked ✓` : ':!./book_interview.sh',
      },
)

const filteredProjects = computed(() =>
  projFilter.value === 'ALL' ? copy.value.projects : copy.value.projects.filter((p) => p.lang === projFilter.value),
)
</script>

<template>
  <div
    :class="[
      '@container min-h-[580px] w-full p-4 @xl:p-6 @3xl:p-8 font-mono transition-colors duration-300',
      dark ? 'bg-[#16161E] text-[#C0CAF5]' : 'bg-[#EFF1F5] text-[#4C4F69]',
    ]"
  >
    <div
      class="mx-auto max-w-5xl rounded-2xl border overflow-hidden shadow-2xl"
      :class="dark ? 'border-[#292E42] bg-[#1A1B26]' : 'border-[#CCD0DA] bg-[#FFFFFF]'"
    >
      <!-- Neovim 顶部 Buffer 标签栏 -->
      <header
        class="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5 text-xs"
        :class="dark ? 'border-[#292E42] bg-[#16161E]' : 'border-[#CCD0DA] bg-[#E6E9EF]'"
      >
        <button type="button" @click="goPage('about')" class="font-bold text-[#7AA2F7] cursor-pointer">
           {{ copy.titleBar }}
        </button>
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
                  ? 'bg-[#7AA2F7] text-[#1A1B26]'
                  : 'bg-[#1E66F5] text-white'
                : 'opacity-70 hover:opacity-100'
            "
          >
            {{ item.label }}
          </button>
        </nav>
        <button
          type="button"
          @click="vimMode = vimMode === 'NORMAL' ? 'VISUAL' : 'NORMAL'"
          class="hidden @2xl:inline-block rounded px-2 py-0.5 text-[10px] font-black cursor-pointer"
          :class="vimMode === 'NORMAL' ? 'bg-[#9ECE6A] text-[#1A1B26]' : 'bg-[#BB9AF7] text-[#1A1B26]'"
        >
          -- {{ vimMode }} --
        </button>
      </header>

      <!-- 主分屏区：左侧文件树 + 右侧代码 Buffer -->
      <div class="grid grid-cols-1 @3xl:grid-cols-12 min-h-[450px]">
        <aside
          class="@3xl:col-span-3 border-b @3xl:border-b-0 @3xl:border-r p-3.5 space-y-1.5"
          :class="dark ? 'border-[#292E42] bg-[#16161E]/70' : 'border-[#CCD0DA] bg-[#F5F7FA]'"
        >
          <div class="text-[11px] font-bold opacity-65 mb-2">{{ copy.treeTitle }}</div>
          <button
            v-for="item in copy.nav"
            :key="item.id"
            type="button"
            @click="goPage(item.id)"
            class="w-full text-left rounded px-2.5 py-1.5 text-xs transition-colors cursor-pointer"
            :class="page === item.id ? (dark ? 'bg-[#292E42] text-[#7AA2F7] font-bold' : 'bg-[#1E66F5]/10 text-[#1E66F5] font-bold') : 'opacity-75 hover:opacity-100'"
          >
            ├─ {{ item.label }}
          </button>
        </aside>

        <main class="@3xl:col-span-9 p-5 @3xl:p-7 min-w-0">
          <!-- 页面 1：about.lua -->
          <div v-if="page === 'about'" class="space-y-5">
            <div class="space-y-2">
              <h1 class="text-2xl @3xl:text-3xl font-black font-sans">{{ copy.name }}</h1>
              <div class="text-xs @3xl:text-sm font-bold text-[#7AA2F7]">{{ copy.headline }}</div>
              <p class="text-xs @3xl:text-sm font-sans opacity-80 leading-relaxed">{{ copy.bio }}</p>
            </div>

            <!-- 带行号的 Lua 代码块 -->
            <div class="rounded-xl border p-3.5 text-[11px] @3xl:text-xs overflow-x-auto" :class="dark ? 'border-[#292E42] bg-[#16161E]' : 'border-[#CCD0DA] bg-[#1E1E2E] text-[#CDD6F4]'">
              <div v-for="(line, idx) in copy.luaLines" :key="idx" class="flex gap-4">
                <span class="w-4 text-right opacity-35 select-none">{{ idx + 1 }}</span>
                <span class="text-[#9ECE6A] whitespace-pre">{{ line || ' ' }}</span>
              </div>
            </div>

            <div class="flex flex-wrap gap-2">
              <button type="button" @click="saved = true" class="rounded-lg bg-[#9ECE6A] px-4 py-2 text-xs font-bold text-[#1A1B26] cursor-pointer">
                {{ copy.saveBtn }}
              </button>
              <button type="button" @click="goPage('hire')" class="rounded-lg border px-4 py-2 text-xs font-bold cursor-pointer" :class="dark ? 'border-[#292E42] text-[#7AA2F7]' : 'border-[#CCD0DA] text-[#1E66F5]'">
                :e hire.sh →
              </button>
            </div>
          </div>

          <!-- 页面 2：career.json -->
          <div v-else-if="page === 'career'" class="space-y-4">
            <div class="flex flex-wrap gap-2">
              <button
                v-for="(job, i) in copy.jobs"
                :key="job.company"
                type="button"
                @click="activeJob = i"
                class="rounded-lg border px-3 py-1.5 text-xs font-bold cursor-pointer"
                :class="activeJob === i ? 'border-[#7AA2F7] bg-[#7AA2F7]/15 text-[#7AA2F7]' : dark ? 'border-[#292E42]' : 'border-[#CCD0DA]'"
              >
                {{ job.company }}
              </button>
            </div>
            <div class="rounded-xl border p-5 space-y-2" :class="dark ? 'border-[#292E42] bg-[#16161E]' : 'border-[#CCD0DA] bg-[#F8FAFC]'">
              <div class="text-xs text-[#BB9AF7] font-bold">{{ copy.jobs[activeJob].period }}</div>
              <div class="text-base font-bold font-sans">{{ copy.jobs[activeJob].role }} @ {{ copy.jobs[activeJob].company }}</div>
              <p class="text-xs @3xl:text-sm font-sans opacity-85 leading-relaxed">{{ copy.jobs[activeJob].impact }}</p>
            </div>
          </div>

          <!-- 页面 3：projects.ts -->
          <div v-else-if="page === 'projects'" class="space-y-4">
            <div class="flex gap-1.5 text-xs">
              <button v-for="f in (['ALL', 'VUE', 'RUST'] as const)" :key="f" type="button" @click="projFilter = f" class="rounded px-3 py-1 font-bold cursor-pointer" :class="projFilter === f ? 'bg-[#7AA2F7] text-[#1A1B26]' : 'border border-current/20'">
                {{ f }}
              </button>
            </div>
            <div class="grid grid-cols-1 @2xl:grid-cols-2 gap-3.5">
              <div v-for="pr in filteredProjects" :key="pr.name" class="rounded-xl border p-4 space-y-1.5" :class="dark ? 'border-[#292E42] bg-[#16161E]' : 'border-[#CCD0DA] bg-[#F8FAFC]'">
                <div class="flex justify-between text-xs font-bold">
                  <span class="text-[#7AA2F7]">{{ pr.name }}</span>
                  <span class="text-[#E0AF68]">{{ pr.stars }}</span>
                </div>
                <p class="text-xs font-sans opacity-80">{{ pr.desc }}</p>
              </div>
            </div>
          </div>

          <!-- 页面 4：hire.sh -->
          <div v-else class="space-y-4 max-w-lg">
            <div class="text-xs text-[#9ECE6A]">#!/usr/bin/env bash</div>
            <div class="flex flex-wrap gap-2">
              <button v-for="tr in copy.tracks" :key="tr" type="button" @click="focusTrack = tr; scriptRan = false" class="rounded-lg border px-3 py-1.5 text-xs font-bold cursor-pointer" :class="focusTrack === tr ? 'border-[#BB9AF7] bg-[#BB9AF7]/15 text-[#BB9AF7]' : dark ? 'border-[#292E42]' : 'border-[#CCD0DA]'">
                --focus="{{ tr }}"
              </button>
            </div>
            <button type="button" @click="scriptRan = true" class="rounded-xl px-5 py-2.5 text-xs font-bold cursor-pointer" :class="scriptRan ? 'bg-[#9ECE6A] text-[#1A1B26]' : 'bg-[#7AA2F7] text-[#1A1B26]'">
              {{ copy.runBtn }}
            </button>
          </div>
        </main>
      </div>

      <!-- Vim 底部状态栏 -->
      <footer class="flex flex-wrap items-center justify-between gap-2 border-t px-4 py-1.5 text-[10px]" :class="dark ? 'border-[#292E42] bg-[#16161E]' : 'border-[#CCD0DA] bg-[#E6E9EF]'">
        <span>{{ vimMode }} · {{ copy.nav.find((n) => n.id === page)?.label }}</span>
        <span>utf-8 · unix · 100% READY</span>
      </footer>
    </div>
  </div>
</template>
