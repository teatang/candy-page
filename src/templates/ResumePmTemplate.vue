<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 50：资深 AI 产品经理求职档案 (PM_PLAYBOOK // CV)
 * 风格流派：结构化卡片叙事求职风、业务增长战绩与产品方法论
 * 包含 4 个可浏览网页：个人简介 (intro)、产品战绩 (impact)、方法论 (playbook)、约聊沟通 (chat)
 */
const props = defineProps<{ dark: boolean; locale: SupportedLocale; activePage?: string }>()
const emit = defineEmits<{ (e: 'update:activePage', page: string): void }>()
const page = ref(props.activePage || 'intro')
watch(() => props.activePage, (v) => { if (v) page.value = v })
const goPage = (id: string) => { page.value = id; emit('update:activePage', id) }

const chatSent = ref(false)

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        brand: 'PM_PLAYBOOK · 苏婉清',
        nav: [
          { id: 'intro', label: '个人简介' },
          { id: 'impact', label: '产品战绩' },
          { id: 'playbook', label: '方法论' },
          { id: 'chat', label: '约聊沟通' },
        ],
        title: '5 年 AI SaaS 与商业化产品经理 · 擅长 0→1 增长闭环',
        desc: '曾主导智能客服与 Copilot 工作台从 0 到百万级 ARR 落地，熟悉 LLM 评测体系、定价分层与跨团队协同。',
        impacts: [
          { metric: '+140% ARR', title: '企业版 AI Copilot 定价改版与PLG增长' },
          { metric: '-38% 客诉率', title: 'RAG 知识库精准召回重构' },
        ],
        principles: ['从真实工作流痛点切入，而非堆砌 AI 概念', '用端到端北极星指标驱动版本迭代'],
        chatBtn: chatSent.value ? '已收到面试/约聊邀请，期待沟通 ✓' : '发送 Coffee Chat 邀约',
      }
    : {
        brand: 'PM_PLAYBOOK · CLAIRE SU',
        nav: [
          { id: 'intro', label: 'Profile' },
          { id: 'impact', label: 'Impact' },
          { id: 'playbook', label: 'Playbook' },
          { id: 'chat', label: 'Coffee Chat' },
        ],
        title: 'Senior AI Product Manager · 5 Yrs SaaS & PLG Growth',
        desc: 'Led AI Copilot and enterprise workflow suites from 0 to $2M+ ARR. Deep expertise in LLM evals, pricing tiers, and GTM.',
        impacts: [
          { metric: '+140% ARR', title: 'Enterprise AI Copilot PLG & Tiered Pricing Launch' },
          { metric: '-38% Tickets', title: 'RAG Knowledge Retrieval Precision Overhaul' },
        ],
        principles: ['Solve workflow bottlenecks before adding AI chrome', 'Anchor every sprint to a single North-Star metric'],
        chatBtn: chatSent.value ? 'Coffee Chat Request Confirmed ✓' : 'Request 20-Min Intro Call',
      },
)
</script>

<template>
  <div :class="['@container min-h-[580px] w-full p-4 @xl:p-6 @3xl:p-8 transition-colors duration-300', dark ? 'bg-[#11131C] text-indigo-50' : 'bg-[#F6F7FB] text-slate-900']">
    <div class="mx-auto max-w-5xl space-y-6">
      <header class="flex flex-wrap items-center justify-between gap-2 rounded-2xl border p-3" :class="dark ? 'border-indigo-500/30 bg-[#1A1D2B]' : 'border-indigo-100 bg-white'">
        <button type="button" @click="goPage('intro')" class="text-sm font-black text-indigo-500 cursor-pointer">🧭 {{ copy.brand }}</button>
        <nav class="flex flex-wrap gap-1 text-xs font-semibold">
          <button v-for="item in copy.nav" :key="item.id" type="button" @click="goPage(item.id)" class="rounded-xl px-3 py-1 cursor-pointer" :class="page === item.id ? 'bg-indigo-600 text-white' : 'opacity-70 hover:opacity-100'">
            {{ item.label }}
          </button>
        </nav>
      </header>

      <div v-if="page === 'intro'" class="rounded-3xl border p-6 @3xl:p-8 space-y-4" :class="dark ? 'border-indigo-500/30 bg-[#1A1D2B]' : 'border-indigo-100 bg-white shadow-sm'">
        <span class="rounded-full bg-indigo-500/15 px-3 py-1 text-xs font-bold text-indigo-500">OPEN TO SENIOR PM / AI LEAD</span>
        <h1 class="text-2xl @3xl:text-4xl font-extrabold leading-tight">{{ copy.title }}</h1>
        <p class="text-xs @3xl:text-sm opacity-80 leading-relaxed max-w-2xl">{{ copy.desc }}</p>
      </div>

      <div v-else-if="page === 'impact'" class="grid grid-cols-1 @2xl:grid-cols-2 gap-4">
        <div v-for="im in copy.impacts" :key="im.title" class="rounded-2xl border p-6 space-y-2" :class="dark ? 'border-indigo-500/30 bg-[#1A1D2B]' : 'border-indigo-100 bg-white'">
          <div class="text-2xl font-black text-emerald-500 font-mono">{{ im.metric }}</div>
          <div class="text-base font-bold">{{ im.title }}</div>
        </div>
      </div>

      <div v-else-if="page === 'playbook'" class="space-y-3">
        <div v-for="(pr, i) in copy.principles" :key="pr" class="rounded-2xl border p-5 text-sm font-bold" :class="dark ? 'border-indigo-500/30 bg-[#1A1D2B]' : 'border-indigo-100 bg-white'">
          0{{ i + 1 }} · {{ pr }}
        </div>
      </div>

      <div v-else class="rounded-2xl border p-8 text-center" :class="dark ? 'border-indigo-500/30 bg-[#1A1D2B]' : 'border-indigo-100 bg-white'">
        <button type="button" @click="chatSent = true" class="rounded-full px-6 py-3 text-xs font-bold text-white cursor-pointer" :class="chatSent ? 'bg-emerald-500' : 'bg-indigo-600'">
          {{ copy.chatBtn }}
        </button>
      </div>
    </div>
  </div>
</template>
