<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 31：极客全栈工程师求职名片 (DEV_PROFILE.TS)
 * 风格流派：IDE 代码语法高亮风、暗黑终端简历卡片、可交互面试邀约表单
 * 包含 4 个可浏览网页：个人档案 (about)、工作履历 (experience)、代表项目 (projects)、面试邀约 (hire)
 */
const props = defineProps<{ dark: boolean; locale: SupportedLocale; activePage?: string }>()
const emit = defineEmits<{ (e: 'update:activePage', page: string): void }>()

const page = ref(props.activePage || 'about')
watch(() => props.activePage, (v) => { if (v) page.value = v })
const goPage = (id: string) => { page.value = id; emit('update:activePage', id) }

const activeRoleIdx = ref(0)
const inviteSlot = ref('Thu 14:00')
const inviteSent = ref(false)
const resumeSaved = ref(false)

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        file: 'chen_mo_resume.ts',
        nav: [
          { id: 'about', label: '个人档案' },
          { id: 'experience', label: '工作履历' },
          { id: 'projects', label: '代表项目' },
          { id: 'hire', label: '面试邀约' },
        ],
        status: '正在看机会 · 可随时入职',
        name: '陈默 (Mo Chen)',
        headline: '6 年经验高级全栈前端工程师 · Vue / TypeScript / 工程化专家',
        bio: '专注于高性能 Web 应用架构、微前端拆分、设计系统建设与 AI Agent 前端交互落地，主导过百万级 DAU 核心工作台。',
        saveBtn: resumeSaved.value ? '已保存 PDF 简历 ✓' : '导出 PDF 简历',
        codeSnippet: `export const candidate = {\n  name: "陈默 (Mo Chen)",\n  targetRole: "资深前端 / 全栈工程师",\n  coreStack: ["Vue 3", "TypeScript", "Node.js", "Vite"],\n  location: "上海 / 远程",\n  availability: "2 周内到岗"\n};`,
        stack: ['Vue 3 / Pinia', 'TypeScript 5', 'Node.js / Go', 'Tailwind / Shadcn', 'Vitest / Playwright', 'Docker / CI'],
        jobs: [
          { company: 'CloudCore 云核科技', period: '2023—2026', role: '资深前端架构师', impact: '主导控制台 Monorepo 重构，首屏 LCP 降低 48%，构建耗时从 4 分钟降至 28 秒。' },
          { company: 'PulseTech 脉动数据', period: '2021—2023', role: '前端团队负责人', impact: '从零搭建 45+ 组件的内部 shadcn 规范设计系统，服务 6 条业务线研发提效 35%。' },
          { company: 'PixelLabs 像素实验室', period: '2019—2021', role: '全栈开发工程师', impact: '负责实时协作白板 Canvas 渲染引擎与 WebSocket 冲突同步算法开发。' },
        ],
        projects: [
          { name: 'Candy-UI 组件库', stars: '★ 2.4k', desc: '基于 TypeScript + Tailwind 的无障碍组件库，100% 单元测试覆盖。' },
          { name: 'EdgeFlow 任务编排器', stars: '★ 1.1k', desc: '可视化 DAG 节点工作流画布，支持万级节点平滑缩放。' },
        ],
        hireTitle: '预约技术面试或内推沟通',
        hireBtn: inviteSent.value ? `已确认 ${inviteSlot.value} 沟通时段 ✓` : `发送面试邀约 (${inviteSlot.value})`,
      }
    : {
        file: 'mo_chen_resume.ts',
        nav: [
          { id: 'about', label: 'Profile' },
          { id: 'experience', label: 'Experience' },
          { id: 'projects', label: 'Projects' },
          { id: 'hire', label: 'Interview' },
        ],
        status: 'OPEN TO WORK · IMMEDIATE',
        name: 'Mo Chen',
        headline: 'Senior Full-Stack & Frontend Architect · 6 Yrs Exp',
        bio: 'Specializing in high-performance Vue/TypeScript architectures, design systems, and AI agent interfaces for 1M+ DAU products.',
        saveBtn: resumeSaved.value ? 'PDF Resume Saved ✓' : 'Download PDF CV',
        codeSnippet: `export const candidate = {\n  name: "Mo Chen",\n  targetRole: "Staff Frontend / Full-Stack",\n  coreStack: ["Vue 3", "TypeScript", "Node.js", "Vite"],\n  location: "Shanghai / Remote",\n  availability: "2 Weeks Notice"\n};`,
        stack: ['Vue 3 / Pinia', 'TypeScript 5', 'Node.js / Go', 'Tailwind / Shadcn', 'Vitest / Playwright', 'Docker / CI'],
        jobs: [
          { company: 'CloudCore Tech', period: '2023—2026', role: 'Staff Frontend Architect', impact: 'Led Monorepo migration reducing LCP by 48% and CI build time from 4m to 28s.' },
          { company: 'PulseTech Data', period: '2021—2023', role: 'Frontend Lead', impact: 'Built a 45-component design system adopted across 6 product teams (+35% velocity).' },
          { company: 'PixelLabs Studio', period: '2019—2021', role: 'Full-Stack Engineer', impact: 'Engineered multiplayer Canvas whiteboard and WebSocket CRDT state sync.' },
        ],
        projects: [
          { name: 'Candy-UI Kit', stars: '★ 2.4k', desc: 'Accessible Vue + TypeScript component library with 100% unit test coverage.' },
          { name: 'EdgeFlow Canvas', stars: '★ 1.1k', desc: 'Visual DAG workflow editor smoothly rendering 10k+ interactive nodes.' },
        ],
        hireTitle: 'Schedule a Technical Chat',
        hireBtn: inviteSent.value ? `Confirmed ${inviteSlot.value} Slot ✓` : `Send Interview Invite (${inviteSlot.value})`,
      },
)
</script>

<template>
  <div :class="['@container min-h-[580px] w-full p-4 @xl:p-6 @3xl:p-8 font-mono transition-colors duration-300', dark ? 'bg-[#0D1117] text-slate-200' : 'bg-[#F6F8FA] text-slate-900']">
    <div class="mx-auto max-w-5xl rounded-2xl border overflow-hidden shadow-xl" :class="dark ? 'border-slate-800 bg-[#161B22]' : 'border-slate-300 bg-white'">
      <!-- IDE 顶部标签页栏 -->
      <header class="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5 text-xs" :class="dark ? 'border-slate-800 bg-[#0D1117]' : 'border-slate-200 bg-slate-100'">
        <button type="button" @click="goPage('about')" class="font-bold text-emerald-500 cursor-pointer">
          ● {{ copy.file }}
        </button>
        <nav class="flex flex-wrap gap-1">
          <button
            v-for="item in copy.nav"
            :key="item.id"
            type="button"
            @click="goPage(item.id)"
            class="rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer"
            :class="page === item.id ? 'bg-sky-500 text-white' : 'opacity-70 hover:opacity-100'"
          >
            {{ item.label }}
          </button>
        </nav>
        <span class="hidden @2xl:inline-block rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-bold text-emerald-500">
          {{ copy.status }}
        </span>
      </header>

      <!-- 页面 1：个人档案自我介绍 -->
      <div v-if="page === 'about'" class="p-5 @3xl:p-8 grid grid-cols-1 @3xl:grid-cols-12 gap-6 @3xl:items-center">
        <div class="@3xl:col-span-6 space-y-4">
          <div class="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px]" :class="dark ? 'border-sky-500/30 bg-sky-500/10 text-sky-300' : 'border-sky-600/30 bg-sky-50 text-sky-700'">
            &lt;HelloWorld /&gt;
          </div>
          <h1 class="text-2xl @xl:text-3xl font-black font-sans">{{ copy.name }}</h1>
          <div class="text-xs @3xl:text-sm font-bold text-sky-500 font-sans">{{ copy.headline }}</div>
          <p class="text-xs @3xl:text-sm opacity-80 leading-relaxed font-sans">{{ copy.bio }}</p>
          <div class="flex flex-wrap gap-2">
            <button type="button" @click="resumeSaved = true" class="rounded-lg bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950 cursor-pointer">
              {{ copy.saveBtn }}
            </button>
            <button type="button" @click="goPage('hire')" class="rounded-lg border px-4 py-2 text-xs font-bold cursor-pointer" :class="dark ? 'border-slate-700 hover:bg-slate-800' : 'border-slate-300 hover:bg-slate-100'">
              {{ copy.nav[3].label }} →
            </button>
          </div>
        </div>

        <div class="@3xl:col-span-6 space-y-4 min-w-0">
          <pre class="rounded-xl border p-4 text-[11px] @3xl:text-xs overflow-x-auto" :class="dark ? 'border-slate-800 bg-[#0D1117] text-sky-300' : 'border-slate-200 bg-slate-900 text-sky-300'"><code>{{ copy.codeSnippet }}</code></pre>
          <div class="flex flex-wrap gap-1.5">
            <span v-for="s in copy.stack" :key="s" class="rounded border px-2 py-1 text-[10px] font-semibold" :class="dark ? 'border-slate-700 bg-slate-800/70' : 'border-slate-200 bg-slate-50'">
              {{ s }}
            </span>
          </div>
        </div>
      </div>

      <!-- 页面 2：工作履历 -->
      <div v-else-if="page === 'experience'" class="p-5 @3xl:p-8 grid grid-cols-1 @3xl:grid-cols-12 gap-5">
        <div class="@3xl:col-span-5 space-y-2">
          <button
            v-for="(job, i) in copy.jobs"
            :key="job.company"
            type="button"
            @click="activeRoleIdx = i"
            class="w-full text-left rounded-xl border p-3.5 transition-all cursor-pointer"
            :class="activeRoleIdx === i ? 'border-sky-500 bg-sky-500/10' : dark ? 'border-slate-800' : 'border-slate-200'"
          >
            <div class="text-[10px] opacity-60">{{ job.period }}</div>
            <div class="text-sm font-bold font-sans mt-0.5">{{ job.company }}</div>
          </button>
        </div>
        <div class="@3xl:col-span-7 rounded-xl border p-5 space-y-3" :class="dark ? 'border-slate-800 bg-[#0D1117]' : 'border-slate-200 bg-slate-50'">
          <div class="text-xs text-sky-500 font-bold">{{ copy.jobs[activeRoleIdx].period }}</div>
          <h2 class="text-lg font-bold font-sans">{{ copy.jobs[activeRoleIdx].role }} @ {{ copy.jobs[activeRoleIdx].company }}</h2>
          <p class="text-xs @3xl:text-sm leading-relaxed font-sans opacity-85">{{ copy.jobs[activeRoleIdx].impact }}</p>
        </div>
      </div>

      <!-- 页面 3：代表项目 -->
      <div v-else-if="page === 'projects'" class="p-5 @3xl:p-8 grid grid-cols-1 @2xl:grid-cols-2 gap-4">
        <div v-for="pr in copy.projects" :key="pr.name" class="rounded-xl border p-5 space-y-2" :class="dark ? 'border-slate-800 bg-[#0D1117]' : 'border-slate-200 bg-slate-50'">
          <div class="flex justify-between items-center">
            <span class="text-base font-bold font-sans">{{ pr.name }}</span>
            <span class="rounded bg-amber-500/15 px-2 py-0.5 text-xs font-bold text-amber-500">{{ pr.stars }}</span>
          </div>
          <p class="text-xs font-sans opacity-80 leading-relaxed">{{ pr.desc }}</p>
        </div>
      </div>

      <!-- 页面 4：面试邀约 -->
      <div v-else class="p-5 @3xl:p-8 max-w-xl mx-auto text-center space-y-5">
        <h2 class="text-xl font-bold font-sans">{{ copy.hireTitle }}</h2>
        <div class="flex flex-wrap justify-center gap-2">
          <button v-for="slot in ['Tue 10:30', 'Thu 14:00', 'Fri 16:00']" :key="slot" type="button" @click="inviteSlot = slot; inviteSent = false" class="rounded-lg border px-3.5 py-1.5 text-xs font-bold cursor-pointer" :class="inviteSlot === slot ? 'border-sky-500 bg-sky-500/15 text-sky-400' : dark ? 'border-slate-700' : 'border-slate-300'">
            {{ slot }}
          </button>
        </div>
        <button type="button" @click="inviteSent = true" class="w-full rounded-xl py-3 text-xs font-bold cursor-pointer" :class="inviteSent ? 'bg-emerald-500 text-slate-950' : 'bg-sky-500 text-white'">
          {{ copy.hireBtn }}
        </button>
      </div>
    </div>
  </div>
</template>
