<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 33：清新活力应届生求职主页 (HELLO_FUTURE // GRADUATE)
 * 风格流派：薄荷青紫渐变青春活力风、校园实习卡片与 HR 快捷邀约预设
 * 包含 4 个可浏览网页：自我推荐 (profile)、校园与实习 (education)、技能图谱 (skills)、HR直连 (connect)
 */
const props = defineProps<{ dark: boolean; locale: SupportedLocale; activePage?: string }>()
const emit = defineEmits<{ (e: 'update:activePage', page: string): void }>()

const page = ref(props.activePage || 'profile')
watch(() => props.activePage, (v) => { if (v) page.value = v })
const goPage = (id: string) => { page.value = id; emit('update:activePage', id) }

const skillTab = ref<'all' | 'frontend' | 'ai'>('all')
const hrPreset = ref(0)
const messageSent = ref(false)

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        brand: 'HELLO FUTURE · 2026 届',
        nav: [
          { id: 'profile', label: '自我推荐' },
          { id: 'education', label: '校园与实习' },
          { id: 'skills', label: '技能图谱' },
          { id: 'connect', label: 'HR 直连' },
        ],
        badge: '2026 届计算机硕士 · 校招求职中',
        title: '嗨，我是林小糖！热衷于用 Vue 与 AI 打造好用的数字产品',
        desc: '具备扎实计算机基础与 2 段一线大厂实习经历，曾获全国大学生黑客松一等奖，追求干净代码与极致用户体验。',
        highlights: ['GPA 3.9 / 4.0 · 国家奖学金', '2 段大厂前端/全栈实习', 'CET-6 618分 · 英文流利沟通'],
        internships: [
          { org: '字节跃动 · 暑期前端实习生', time: '2025.06–09', detail: '参与飞书多维表格富文本插件研发，性能提升 22%。' },
          { org: '星辰 AI · 产品工程实习生', time: '2025.10–2026.01', detail: '独立开发 Prompt 调试面板与流式 Markdown 渲染组件。' },
        ],
        skills: [
          { name: 'Vue 3 / TypeScript / Pinia', cat: 'frontend', pct: 92 },
          { name: 'Tailwind CSS / 响应式布局', cat: 'frontend', pct: 90 },
          { name: 'LLM Prompt 工程 / RAG 应用', cat: 'ai', pct: 84 },
        ],
        hrPresets: ['发送一面邀请通知', '预约电话初聊 15 分钟', '索取完整成绩单与论文'],
        hrBtn: messageSent.value ? '已收到 HR 消息！我会在 1 小时内回复您 ✨' : '一键发送邀约给林小糖',
      }
    : {
        brand: 'HELLO FUTURE · CLASS 2026',
        nav: [
          { id: 'profile', label: 'Intro' },
          { id: 'education', label: 'Internships' },
          { id: 'skills', label: 'Skills' },
          { id: 'connect', label: 'Hire Me' },
        ],
        badge: '2026 M.S. CS GRADUATE · SEEKING FULL-TIME',
        title: "Hi! I'm Candy Lin — Building Delightful Vue & AI Web Apps",
        desc: 'Computer Science Master’s candidate with 2 big-tech internships and a National Hackathon 1st Prize. Passionate about clean TypeScript and UX.',
        highlights: ['GPA 3.9/4.0 · National Merit Scholar', '2 Big-Tech Engineering Internships', 'Bilingual EN/ZH Collaborator'],
        internships: [
          { org: 'ByteCraft · Frontend Intern', time: 'Summer 2025', detail: 'Built collaborative table plugins reducing render latency by 22%.' },
          { org: 'NovaAI · Product Eng Intern', time: 'Fall 2025', detail: 'Shipped streaming Markdown & AI Prompt studio UI from scratch.' },
        ],
        skills: [
          { name: 'Vue 3 / TypeScript / Pinia', cat: 'frontend', pct: 92 },
          { name: 'Tailwind CSS / Responsive UI', cat: 'frontend', pct: 90 },
          { name: 'LLM Prompting & AI SDKs', cat: 'ai', pct: 84 },
        ],
        hrPresets: ['Invite for Technical Round 1', 'Schedule 15-min Intro Call', 'Request Transcript & Thesis'],
        hrBtn: messageSent.value ? 'Message Received! Replying within 1 hour ✨' : 'Send Quick HR Ping',
      },
)

const filteredSkills = computed(() =>
  skillTab.value === 'all' ? copy.value.skills : copy.value.skills.filter((s) => s.cat === skillTab.value),
)
</script>

<template>
  <div :class="['@container min-h-[580px] w-full p-4 @xl:p-6 @3xl:p-8 transition-colors duration-300', dark ? 'bg-[#0F172A] text-slate-100' : 'bg-gradient-to-br from-emerald-50 via-teal-50 to-indigo-50 text-slate-900']">
    <div class="mx-auto max-w-5xl space-y-6">
      <header class="flex flex-wrap items-center justify-between gap-2 rounded-2xl border p-3 backdrop-blur-md" :class="dark ? 'border-white/10 bg-white/5' : 'border-white bg-white/80 shadow-xs'">
        <button type="button" @click="goPage('profile')" class="text-xs @3xl:text-sm font-black text-teal-600 dark:text-teal-400 cursor-pointer">🎓 {{ copy.brand }}</button>
        <nav class="flex flex-wrap gap-1 text-xs font-semibold">
          <button v-for="item in copy.nav" :key="item.id" type="button" @click="goPage(item.id)" class="rounded-xl px-3 py-1.5 cursor-pointer" :class="page === item.id ? 'bg-teal-500 text-white' : 'opacity-75 hover:opacity-100'">
            {{ item.label }}
          </button>
        </nav>
      </header>

      <div v-if="page === 'profile'" class="space-y-6">
        <div class="rounded-3xl border p-6 @3xl:p-8 space-y-4 backdrop-blur-md" :class="dark ? 'border-white/10 bg-white/5' : 'border-white bg-white/80 shadow-lg'">
          <span class="inline-block rounded-full bg-teal-500/15 px-3 py-1 text-[11px] font-bold text-teal-600 dark:text-teal-300">{{ copy.badge }}</span>
          <h1 class="text-2xl @xl:text-4xl font-extrabold leading-tight">{{ copy.title }}</h1>
          <p class="text-xs @3xl:text-sm opacity-80 leading-relaxed max-w-2xl">{{ copy.desc }}</p>
          <div class="flex flex-wrap gap-2 pt-1">
            <button type="button" @click="goPage('education')" class="rounded-full bg-gradient-to-r from-teal-500 to-indigo-500 px-5 py-2.5 text-xs font-bold text-white cursor-pointer">
              {{ copy.nav[1].label }} →
            </button>
            <button type="button" @click="goPage('connect')" class="rounded-full border px-5 py-2.5 text-xs font-bold cursor-pointer" :class="dark ? 'border-slate-700' : 'border-slate-300 bg-white'">
              {{ copy.nav[3].label }}
            </button>
          </div>
        </div>
        <div class="grid grid-cols-1 @2xl:grid-cols-3 gap-3">
          <div v-for="h in copy.highlights" :key="h" class="rounded-2xl border p-4 text-xs font-bold" :class="dark ? 'border-white/10 bg-white/5' : 'border-white bg-white/80'">
            ✦ {{ h }}
          </div>
        </div>
      </div>

      <div v-else-if="page === 'education'" class="grid grid-cols-1 @2xl:grid-cols-2 gap-4">
        <div v-for="intern in copy.internships" :key="intern.org" class="rounded-2xl border p-5 space-y-2" :class="dark ? 'border-white/10 bg-white/5' : 'border-white bg-white/80'">
          <div class="font-mono text-xs text-teal-500 font-bold">{{ intern.time }}</div>
          <div class="text-base font-bold">{{ intern.org }}</div>
          <p class="text-xs opacity-80">{{ intern.detail }}</p>
        </div>
      </div>

      <div v-else-if="page === 'skills'" class="space-y-4">
        <div class="flex gap-2 text-xs font-bold">
          <button v-for="t in (['all', 'frontend', 'ai'] as const)" :key="t" type="button" @click="skillTab = t" class="rounded-full px-3.5 py-1 uppercase cursor-pointer" :class="skillTab === t ? 'bg-teal-500 text-white' : dark ? 'bg-white/10' : 'bg-white'">
            {{ t }}
          </button>
        </div>
        <div class="space-y-3">
          <div v-for="sk in filteredSkills" :key="sk.name" class="rounded-2xl border p-4 space-y-2" :class="dark ? 'border-white/10 bg-white/5' : 'border-white bg-white/80'">
            <div class="flex justify-between text-xs font-bold">
              <span>{{ sk.name }}</span>
              <span class="text-teal-500">{{ sk.pct }}%</span>
            </div>
            <div class="h-2 rounded-full bg-teal-500/20 overflow-hidden"><div class="h-full bg-teal-500" :style="{ width: `${sk.pct}%` }" /></div>
          </div>
        </div>
      </div>

      <div v-else class="rounded-3xl border p-6 space-y-4 text-center" :class="dark ? 'border-white/10 bg-white/5' : 'border-white bg-white/80'">
        <div class="flex flex-wrap justify-center gap-2">
          <button v-for="(pr, i) in copy.hrPresets" :key="pr" type="button" @click="hrPreset = i; messageSent = false" class="rounded-full border px-3.5 py-1.5 text-xs font-semibold cursor-pointer" :class="hrPreset === i ? 'border-teal-500 bg-teal-500/15 text-teal-500' : dark ? 'border-slate-700' : 'border-slate-200'">
            {{ pr }}
          </button>
        </div>
        <button type="button" @click="messageSent = true" class="rounded-full px-6 py-3 text-xs font-bold text-white cursor-pointer" :class="messageSent ? 'bg-emerald-500' : 'bg-gradient-to-r from-teal-500 to-indigo-500'">
          {{ copy.hrBtn }}
        </button>
      </div>
    </div>
  </div>
</template>
