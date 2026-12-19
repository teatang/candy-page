<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 60：API 文档规范极客全栈简历 (CANDIDATE_API // v3.1)
 * 风格流派：OpenAPI 3.1 / Scalar / Swagger 交互式 API 文档风求职名片
 * 包含 4 个 API 端点页面：GET /candidate (profile)、GET /experience (work)、GET /skills (stack)、POST /invite (hire)
 */
const props = defineProps<{ dark: boolean; locale: SupportedLocale; activePage?: string }>()
const emit = defineEmits<{ (e: 'update:activePage', page: string): void }>()
const page = ref(props.activePage || 'profile')
watch(() => props.activePage, (v) => { if (v) page.value = v })
const goPage = (id: string) => { page.value = id; emit('update:activePage', id) }

const executed = ref(true)
const selectedCompany = ref(0)
const layerFilter = ref<'ALL' | 'FE' | 'BE' | 'INFRA'>('ALL')
const inviteRole = ref('Staff Full-Stack')
const postStatus = ref<number | null>(null)

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        apiTitle: 'CANDIDATE_API v3.1',
        baseUrl: 'https://api.tang-dev.io/v1',
        nav: [
          { id: 'profile', method: 'GET', label: '/candidate' },
          { id: 'work', method: 'GET', label: '/experience' },
          { id: 'stack', method: 'GET', label: '/skills' },
          { id: 'hire', method: 'POST', label: '/invite' },
        ],
        name: '唐云川 (Yunchuan Tang)',
        summary: '6 年全栈工程师 · OpenAPI / TypeScript / Go / K8s · 专注打造优雅开发者体验与稳定高并发接口',
        executeBtn: '▶ Try it out (执行请求)',
        profileJson: `{
  "status": "OPEN_TO_WORK",
  "name": "唐云川 (Yunchuan Tang)",
  "experienceYears": 6,
  "specialty": ["Vue 3", "TypeScript", "Go", "PostgreSQL"],
  "noticePeriod": "14 days",
  "english": "CET-6 · Bilingual Docs & Standups"
}`,
        jobs: [
          { company: 'HorizonPay 跨境支付', period: '2023—2026', payload: `{ "role": "资深全栈工程师", "throughput": "320K req/min", "achievement": "重构商户结算台与 OpenAPI SDK，接入耗时从 3 天缩短至 2 小时" }` },
          { company: 'CloudMesh 云网', period: '2020—2023', payload: `{ "role": "全栈软件工程师", "stack": ["Vue 3", "NestJS", "Redis"], "achievement": "负责 API 网关控制台与自动化契约测试平台研发" }` },
        ],
        skills: [
          { name: 'Vue 3 / TypeScript / Pinia / Vitest', layer: 'FE', score: '96%' },
          { name: 'Go (Gin / gRPC) & Node.js (NestJS)', layer: 'BE', score: '92%' },
          { name: 'PostgreSQL / Redis / Docker / K8s', layer: 'INFRA', score: '88%' },
        ],
        sendPostBtn: postStatus.value === 201 ? '201 Created · 面试邀请已投递 ✓' : 'POST /v1/invite (发送面试请求)',
      }
    : {
        apiTitle: 'CANDIDATE_API v3.1',
        baseUrl: 'https://api.tang-dev.io/v1',
        nav: [
          { id: 'profile', method: 'GET', label: '/candidate' },
          { id: 'work', method: 'GET', label: '/experience' },
          { id: 'stack', method: 'GET', label: '/skills' },
          { id: 'hire', method: 'POST', label: '/invite' },
        ],
        name: 'Yunchuan Tang',
        summary: '6-Yr Full-Stack Engineer · OpenAPI / TypeScript / Go / K8s · Crafting clean APIs & reactive UIs',
        executeBtn: '▶ Try it out',
        profileJson: `{
  "status": "OPEN_TO_WORK",
  "name": "Yunchuan Tang",
  "experienceYears": 6,
  "specialty": ["Vue 3", "TypeScript", "Go", "PostgreSQL"],
  "noticePeriod": "14 days",
  "english": "Fluent Bilingual Collaboration"
}`,
        jobs: [
          { company: 'HorizonPay', period: '2023—2026', payload: `{ "role": "Senior Full-Stack", "throughput": "320K req/min", "impact": "Cut merchant SDK onboarding from 3 days to 2 hours" }` },
          { company: 'CloudMesh', period: '2020—2023', payload: `{ "role": "Full-Stack SWE", "stack": ["Vue 3", "NestJS", "Redis"], "impact": "Shipped API gateway dashboard & contract testing suite" }` },
        ],
        skills: [
          { name: 'Vue 3 / TypeScript / Pinia / Vitest', layer: 'FE', score: '96%' },
          { name: 'Go (Gin / gRPC) & Node.js (NestJS)', layer: 'BE', score: '92%' },
          { name: 'PostgreSQL / Redis / Docker / K8s', layer: 'INFRA', score: '88%' },
        ],
        sendPostBtn: postStatus.value === 201 ? '201 Created · Invite Dispatched ✓' : 'POST /v1/invite',
      },
)

const filteredSkills = computed(() =>
  layerFilter.value === 'ALL' ? copy.value.skills : copy.value.skills.filter((s) => s.layer === layerFilter.value),
)
</script>

<template>
  <div :class="['@container min-h-[580px] w-full p-4 @xl:p-6 @3xl:p-8 font-mono transition-colors duration-300', dark ? 'bg-[#0B0E14] text-slate-100' : 'bg-[#F8FAFC] text-slate-900']">
    <div class="mx-auto max-w-5xl rounded-2xl border overflow-hidden shadow-xl" :class="dark ? 'border-slate-800 bg-[#111622]' : 'border-slate-200 bg-white'">
      <!-- OpenAPI 顶部栏 -->
      <header class="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3 text-xs" :class="dark ? 'border-slate-800 bg-[#0B0E14]' : 'border-slate-200 bg-slate-50'">
        <button type="button" @click="goPage('profile')" class="font-black text-sky-500 cursor-pointer">
          ⚡ {{ copy.apiTitle }}
        </button>
        <nav class="flex flex-wrap gap-1.5">
          <button
            v-for="item in copy.nav"
            :key="item.id"
            type="button"
            @click="goPage(item.id)"
            class="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-bold transition-colors cursor-pointer"
            :class="page === item.id ? 'border-sky-500 bg-sky-500/15 text-sky-500' : dark ? 'border-slate-800 opacity-75 hover:opacity-100' : 'border-slate-200 opacity-75 hover:opacity-100'"
          >
            <span class="rounded px-1 py-0.5 text-[9px]" :class="item.method === 'POST' ? 'bg-amber-500/20 text-amber-500' : 'bg-emerald-500/20 text-emerald-500'">
              {{ item.method }}
            </span>
            <span>{{ item.label }}</span>
          </button>
        </nav>
      </header>

      <div class="p-5 @3xl:p-8 space-y-5">
        <!-- 顶部 Base URL 栏 -->
        <div class="rounded-xl border px-3.5 py-2 text-[11px] flex flex-wrap justify-between items-center gap-2" :class="dark ? 'border-slate-800 bg-[#0B0E14]' : 'border-slate-200 bg-slate-50'">
          <span>SERVER: <strong class="text-sky-500">{{ copy.baseUrl }}</strong></span>
          <span class="rounded bg-emerald-500/15 px-2 py-0.5 text-emerald-500 font-bold">OAS 3.1.0</span>
        </div>

        <!-- 端点 1：GET /candidate -->
        <div v-if="page === 'profile'" class="space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 class="text-2xl @3xl:text-3xl font-black font-sans">{{ copy.name }}</h1>
              <p class="text-xs @3xl:text-sm font-sans opacity-75 mt-1">{{ copy.summary }}</p>
            </div>
            <button type="button" @click="executed = !executed" class="rounded-lg bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950 cursor-pointer">
              {{ copy.executeBtn }}
            </button>
          </div>
          <div v-if="executed" class="rounded-xl border overflow-hidden" :class="dark ? 'border-emerald-500/30 bg-[#0B0E14]' : 'border-slate-200 bg-slate-900 text-slate-100'">
            <div class="border-b border-emerald-500/20 px-4 py-1.5 text-[10px] font-bold text-emerald-400">
              200 OK · application/json
            </div>
            <pre class="p-4 text-[11px] @3xl:text-xs text-sky-300 overflow-x-auto"><code>{{ copy.profileJson }}</code></pre>
          </div>
        </div>

        <!-- 端点 2：GET /experience -->
        <div v-else-if="page === 'work'" class="space-y-4">
          <div class="flex flex-wrap gap-2">
            <button v-for="(j, i) in copy.jobs" :key="j.company" type="button" @click="selectedCompany = i" class="rounded-lg border px-3 py-1.5 text-xs font-bold cursor-pointer" :class="selectedCompany === i ? 'border-sky-500 bg-sky-500/15 text-sky-500' : dark ? 'border-slate-800' : 'border-slate-200'">
              {{ j.company }} ({{ j.period }})
            </button>
          </div>
          <pre class="rounded-xl border p-4 text-xs overflow-x-auto" :class="dark ? 'border-slate-800 bg-[#0B0E14] text-emerald-300' : 'border-slate-200 bg-slate-900 text-emerald-300'"><code>{{ copy.jobs[selectedCompany].payload }}</code></pre>
        </div>

        <!-- 端点 3：GET /skills -->
        <div v-else-if="page === 'stack'" class="space-y-4">
          <div class="flex gap-1.5 text-xs">
            <button v-for="l in (['ALL', 'FE', 'BE', 'INFRA'] as const)" :key="l" type="button" @click="layerFilter = l" class="rounded px-2.5 py-1 font-bold cursor-pointer" :class="layerFilter === l ? 'bg-sky-500 text-white' : dark ? 'bg-slate-800' : 'bg-slate-100'">
              {{ l }}
            </button>
          </div>
          <div class="space-y-3">
            <div v-for="sk in filteredSkills" :key="sk.name" class="rounded-xl border p-4 flex justify-between items-center gap-3" :class="dark ? 'border-slate-800 bg-[#0B0E14]' : 'border-slate-200 bg-slate-50'">
              <span class="text-xs font-bold">{{ sk.name }}</span>
              <span class="rounded bg-emerald-500/15 px-2.5 py-0.5 text-xs font-bold text-emerald-500">{{ sk.score }}</span>
            </div>
          </div>
        </div>

        <!-- 端点 4：POST /invite -->
        <div v-else class="space-y-4 max-w-lg">
          <div class="text-xs font-bold opacity-70">REQUEST BODY · application/json</div>
          <div class="flex flex-wrap gap-2">
            <button v-for="r in ['Staff Full-Stack', 'Senior Backend', 'Founding Eng']" :key="r" type="button" @click="inviteRole = r; postStatus = null" class="rounded-lg border px-3 py-1.5 text-xs font-bold cursor-pointer" :class="inviteRole === r ? 'border-amber-500 bg-amber-500/15 text-amber-500' : dark ? 'border-slate-800' : 'border-slate-200'">
              {{ r }}
            </button>
          </div>
          <button type="button" @click="postStatus = 201" class="rounded-xl px-5 py-2.5 text-xs font-bold cursor-pointer" :class="postStatus === 201 ? 'bg-emerald-500 text-slate-950' : 'bg-amber-500 text-slate-950'">
            {{ copy.sendPostBtn }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
